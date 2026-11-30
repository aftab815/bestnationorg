import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProgramById } from '../../config/programs';
import {
  createPayProOrder,
  getPayProStatus,
  PAYPRO_FALLBACK_URL,
} from '../../services/paypro';
import './DonationCard.css';

const PURPOSES = [
  {
    id: 'zakat',
    label: 'Zakat',
    hint: '100% Shariah compliant',
    icon: 'fas fa-mosque',
    cause: 'Zakat Fund (100% Shariah Compliant)',
  },
  {
    id: 'sadaqah',
    label: 'Sadaqah',
    hint: 'General charity',
    icon: 'fas fa-hand-holding-heart',
    cause: 'General Welfare / Sadaqah',
  },
  {
    id: 'gift',
    label: 'Gift',
    hint: 'Give as a gift',
    icon: 'fas fa-gift',
    cause: 'Gift Donation',
  },
  {
    id: 'food',
    label: 'Food / Rashan Distribution',
    hint: 'Food relief',
    icon: 'fas fa-box-open',
    cause: 'Rashan & Food Distribution',
  },
  {
    id: 'programs',
    label: 'BNWO Programs',
    hint: 'Browse programs',
    icon: 'fas fa-layer-group',
    cause: null,
  },
];

const AMOUNTS = [
  { value: 1000, label: 'PKR 1,000' },
  { value: 2500, label: 'PKR 2,500' },
  { value: 5000, label: 'PKR 5,000' },
  { value: 10000, label: 'PKR 10,000' },
  { value: 25000, label: 'PKR 25,000' },
];

const EMPTY_DONOR = {
  name: '',
  email: '',
  mobile: '',
  city: '',
  isAnonymous: false,
};

const validateMobile = (phone) => {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  if (!cleanPhone || cleanPhone.length < 10) return false;
  if (/^(03\d{9}|923\d{9}|00923\d{9})$/.test(cleanPhone)) return true;
  return cleanPhone.length >= 10;
};

const DonationCard = ({ open, onClose, initialPurpose, initialProgram }) => {
  const navigate = useNavigate();
  const cardRef = useRef(null);
  const bannerRef = useRef(null);

  const [purpose, setPurpose] = useState('sadaqah');
  const [program, setProgram] = useState(null);
  const [bannerPulse, setBannerPulse] = useState(false);
  const [amount, setAmount] = useState(5000);
  const [customAmount, setCustomAmount] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [formData, setFormData] = useState(EMPTY_DONOR);
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState(PAYPRO_FALLBACK_URL);

  useEffect(() => {
    if (!open) return;
    const matchedProgram = initialProgram ? getProgramById(initialProgram) : null;
    setProgram(matchedProgram);
    if (matchedProgram) {
      setPurpose('program');
    } else if (PURPOSES.some((item) => item.id === initialPurpose)) {
      setPurpose(initialPurpose);
    } else {
      setPurpose('sadaqah');
    }
    setAmount(5000);
    setCustomAmount('');
    setIsCustom(false);
    setFormData(EMPTY_DONOR);
    setErrorMessage('');
    setResult(null);
    setIsSubmitting(false);
  }, [open, initialPurpose, initialProgram]);

  useEffect(() => {
    if (!open) return undefined;
    let isMounted = true;
    getPayProStatus().then((data) => {
      if (isMounted && data?.fallbackUrl) setFallbackUrl(data.fallbackUrl);
    });
    return () => {
      isMounted = false;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const handlePointerDown = (event) => {
      if (cardRef.current && !cardRef.current.contains(event.target)) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || purpose !== 'program' || !program) {
      setBannerPulse(false);
      return undefined;
    }

    const card = cardRef.current;
    const banner = bannerRef.current;
    if (card && banner) {
      const bannerTop = banner.offsetTop;
      const bannerBottom = bannerTop + banner.offsetHeight;
      const viewTop = card.scrollTop;
      const viewBottom = viewTop + card.clientHeight;
      if (bannerTop < viewTop + 8 || bannerBottom > viewBottom - 8) {
        card.scrollTo({ top: Math.max(0, bannerTop - 12), behavior: 'auto' });
      }
    }

    setBannerPulse(true);
    const timer = setTimeout(() => setBannerPulse(false), 600);
    return () => clearTimeout(timer);
  }, [open, purpose, program]);

  if (!open) return null;

  const activeAmount = isCustom ? Number(customAmount) || 0 : amount;
  const isPrograms = purpose === 'programs';
  const isProgramSelected = purpose === 'program' && Boolean(program);
  const selectedPurpose =
    purpose === 'program'
      ? {
          id: 'program',
          label: program ? `BNWO Program: ${program.name}` : 'BNWO Program',
          cause: program ? `BNWO Program: ${program.name} (${program.id})` : 'BNWO Program',
        }
      : PURPOSES.find((item) => item.id === purpose) || PURPOSES[1];

  const handlePurposeSelect = (id) => {
    setPurpose(id);
    if (id !== 'program') setProgram(null);
    setErrorMessage('');
    setResult(null);
  };

  const handlePresetSelect = (value) => {
    setAmount(value);
    setCustomAmount('');
    setIsCustom(false);
  };

  const handleCustomChange = (event) => {
    const value = event.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(value);
    setIsCustom(true);
  };

  const handleFieldChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleViewPrograms = () => {
    onClose();
    navigate('/programs#programs-grid');
  };

  const handleChangeProgram = () => {
    onClose();
    navigate('/programs#programs-grid');
  };

  const handleReset = () => {
    setResult(null);
    setErrorMessage('');
    setAmount(5000);
    setCustomAmount('');
    setIsCustom(false);
    setFormData(EMPTY_DONOR);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setResult(null);

    if (isPrograms) return;

    if (activeAmount < 50) {
      setErrorMessage('Please enter an amount of at least PKR 50.');
      return;
    }
    if (!formData.name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setErrorMessage('Please provide a valid email address for your payment receipt.');
      return;
    }
    if (!validateMobile(formData.mobile)) {
      setErrorMessage('Please provide a valid Pakistani mobile number (e.g. 03001234567).');
      return;
    }

    const cause = selectedPurpose.cause || selectedPurpose.label;
    const payload = {
      amount: activeAmount,
      donorName: formData.name,
      donorEmail: formData.email,
      donorMobile: formData.mobile,
      donorAddress: formData.city,
      cause,
      isAnonymous: formData.isAnonymous,
      notes: '',
    };

    setIsSubmitting(true);
    try {
      const { response, data } = await createPayProOrder(payload);

      if (!response.ok || !data.ok) {
        if (data.configured === false || data.missingCredentials) {
          setErrorMessage(
            data.message ||
              'PayPro direct credentials are being connected. You can donate directly through the official BNWO PayPro portal below.'
          );
          setResult({
            paymentUrl: data.fallbackUrl || fallbackUrl || PAYPRO_FALLBACK_URL,
            isFallback: true,
            amount: activeAmount,
            cause,
          });
        } else {
          setErrorMessage(data.message || 'Payment initiation failed. Please try again.');
          if (data.fallbackUrl) {
            setResult({
              paymentUrl: data.fallbackUrl,
              isFallback: true,
              amount: activeAmount,
              cause,
            });
          }
        }
        setIsSubmitting(false);
        return;
      }

      setResult({ ...data, isFallback: false });
      setIsSubmitting(false);
    } catch (err) {
      setErrorMessage(
        err.message || 'Network error while connecting to PayPro gateway. You can use the direct link below.'
      );
      setResult({
        paymentUrl: fallbackUrl || PAYPRO_FALLBACK_URL,
        isFallback: true,
        amount: activeAmount,
        cause,
      });
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="donation-card"
      role="dialog"
      aria-modal="true"
      aria-labelledby="donation-card-title"
      ref={cardRef}
    >
      <div className="donation-card__header">
        <div className="donation-card__header-main">
          <span className="donation-card__eyebrow">Choose your impact</span>
          <div className="donation-card__title-row">
            <h3 id="donation-card-title" className="donation-card__title">
              {isProgramSelected ? 'Donate to a Program' : 'Donate to BNWO'}
            </h3>
            {isProgramSelected && (
              <span className="donation-card__selected-badge">
                <i className="fas fa-check" aria-hidden="true"></i> Selected
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          className="donation-card__close"
          onClick={onClose}
          aria-label="Close donation card"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      </div>

      {result ? (
        <div className="donation-card__result">
          <div className="donation-card__result-icon">
            <i
              className={`fas ${result.isFallback ? 'fa-external-link-alt' : 'fa-check-circle'}`}
              aria-hidden="true"
            ></i>
          </div>
          <h4>{result.isFallback ? 'Official PayPro Portal Ready' : 'PayPro Payment Ready'}</h4>
          <p>
            {result.isFallback
              ? 'Complete your secure donation on the official BNWO PayPro portal.'
              : 'Your secure PayPro order has been created. Continue to checkout to finish your donation.'}
          </p>
          {errorMessage && (
            <div className="donation-card__alert">
              <i className="fas fa-info-circle" aria-hidden="true"></i>
              <span>{errorMessage}</span>
            </div>
          )}
          <div className="donation-card__summary">
            <div>
              <span>Amount</span>
              <strong>PKR {Number(result.amount || activeAmount).toLocaleString()}</strong>
            </div>
            <div>
              <span>Purpose</span>
              <strong>{result.cause || selectedPurpose.label}</strong>
            </div>
            {result.orderNumber && (
              <div>
                <span>Order</span>
                <strong>{result.orderNumber}</strong>
              </div>
            )}
          </div>
          <a
            className="donation-card__pay-btn"
            href={result.paymentUrl}
            target="_blank"
            rel="noreferrer"
          >
            {result.isFallback ? 'Open PayPro Portal' : 'Proceed to PayPro Checkout'}
            <i className="fas fa-external-link-alt" aria-hidden="true"></i>
          </a>
          <button type="button" className="donation-card__text-btn" onClick={handleReset}>
            Make another donation
          </button>
        </div>
      ) : (
        <form className="donation-card__form" onSubmit={handleSubmit}>
          {errorMessage && (
            <div className="donation-card__alert">
              <i className="fas fa-exclamation-circle" aria-hidden="true"></i>
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="donation-card__block">
            <span className="donation-card__label">1. Select Donation Purpose</span>
            <div className="donation-card__purposes">
              {PURPOSES.map((item) => {
                const isTileActive =
                  purpose === item.id || (item.id === 'programs' && purpose === 'program');
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`donation-purpose${isTileActive ? ' is-active' : ''}`}
                    onClick={() => handlePurposeSelect(item.id)}
                  >
                    <i className={item.icon} aria-hidden="true"></i>
                    <span>{item.label}</span>
                    {item.hint && <small>{item.hint}</small>}
                    {isTileActive && (
                      <span className="donation-purpose__check" aria-hidden="true">
                        <i className="fas fa-check"></i>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {isProgramSelected && (
              <div
                ref={bannerRef}
                className={`donation-card__program-banner${bannerPulse ? ' is-pulsing' : ''}`}
              >
                <i className="fas fa-check-circle" aria-hidden="true"></i>
                <div className="donation-card__program-banner-text">
                  <span>Donating to:</span>
                  <strong>{program.name}</strong>
                </div>
                <button type="button" className="donation-card__change" onClick={handleChangeProgram}>
                  Change
                </button>
              </div>
            )}
          </div>

          {isPrograms ? (
            <div className="donation-card__programs-cta">
              <p>Choose a program to continue.</p>
              <button type="button" className="donation-card__pay-btn" onClick={handleViewPrograms}>
                View BNWO Programs
                <i className="fas fa-arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          ) : (
            <>
              <div className="donation-card__block">
                <span className="donation-card__label">2. Choose Amount (PKR)</span>
                <div className="donation-card__amounts">
                  {AMOUNTS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      className={`donation-amount${
                        !isCustom && amount === item.value ? ' is-active' : ''
                      }`}
                      onClick={() => handlePresetSelect(item.value)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <div className="donation-card__custom">
                  <span>PKR</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="Other amount"
                    value={customAmount}
                    onChange={handleCustomChange}
                    aria-label="Other donation amount in PKR"
                  />
                </div>
              </div>

              <div className="donation-card__block">
                <span className="donation-card__label">3. Donor Details</span>
                <div className="donation-card__fields">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full name *"
                    value={formData.name}
                    onChange={handleFieldChange}
                  />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleFieldChange}
                  />
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile (03001234567) *"
                    value={formData.mobile}
                    onChange={handleFieldChange}
                  />
                  <input
                    type="text"
                    name="city"
                    placeholder="City (optional)"
                    value={formData.city}
                    onChange={handleFieldChange}
                  />
                </div>
                <label className="donation-card__anon">
                  <input
                    type="checkbox"
                    name="isAnonymous"
                    checked={formData.isAnonymous}
                    onChange={handleFieldChange}
                  />
                  <span>Keep my donation anonymous</span>
                </label>
              </div>

              <div className="donation-card__payment">
                <div className="donation-card__ssl">
                  <i className="fas fa-lock" aria-hidden="true"></i> 256-bit SSL Secure
                </div>
                <div className="donation-card__methods">
                  <span>1Bill</span>
                  <span>JazzCash</span>
                  <span>EasyPaisa</span>
                  <span>Debit / Credit Card</span>
                  <span>Raast</span>
                </div>
                <button
                  type="submit"
                  className="donation-card__pay-btn"
                  disabled={isSubmitting || activeAmount < 50}
                >
                  {isSubmitting ? (
                    'Connecting PayPro...'
                  ) : (
                    <span className="donation-card__pay-label">
                      {isProgramSelected
                        ? `Donate PKR ${
                            activeAmount > 0 ? activeAmount.toLocaleString() : '0'
                          } to ${program.name}`
                        : 'Donate with Card / PayPro'}
                    </span>
                  )}
                  {!isSubmitting && <i className="fas fa-arrow-right" aria-hidden="true"></i>}
                </button>
                <p className="donation-card__total">
                  Total: <strong>PKR {activeAmount > 0 ? activeAmount.toLocaleString() : '0'}</strong>
                  {selectedPurpose.cause ? ` · ${selectedPurpose.cause}` : ''}
                </p>
              </div>
            </>
          )}
        </form>
      )}
    </div>
  );
};

export default DonationCard;
