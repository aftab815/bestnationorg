import React, { useEffect, useRef, useState } from 'react';
import { paymentAccounts } from '../../data/paymentAccounts';
import './Partners.css';

const CopyButton = ({ value, label }) => {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopy = async () => {
    let success = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        success = true;
      } catch (error) {
        success = false;
      }
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.top = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch (error) {
        success = false;
      }
    }

    if (success) {
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1600);
    } else {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`payment-copy-btn${copied ? ' is-copied' : ''}`}
      onClick={handleCopy}
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
    >
      <i className={`fas ${copied ? 'fa-check' : 'fa-copy'}`} aria-hidden="true"></i>
      <span className="payment-copy-status" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </button>
  );
};

const PaymentAccountCard = ({ account }) => {
  const qrImage = account.qrImage || account.qr;
  const qrAlt = account.qrAlt || `${account.bankName} QR code`;

  return (
    <article className="payment-account-card">
      <header className="payment-account-card__header">
        <h3>{account.bankName}</h3>
        <span className="payment-account-card__label">{account.label}</span>
        {account.subtitle && (
          <p className="payment-account-card__subtitle">{account.subtitle}</p>
        )}
      </header>

      <div className="payment-account-card__body">
        <div className="payment-account-card__qr">
          {qrImage ? (
            <img src={qrImage} alt={qrAlt} />
          ) : (
            <div className="payment-qr-placeholder">
              <i className="fas fa-qrcode" aria-hidden="true"></i>
              <span>QR code coming soon</span>
            </div>
          )}
        </div>

        <div className="payment-account-card__details">
          {account.details && account.details.map((block) => (
            <div key={block.heading} className="payment-detail-block">
              <h4 className="payment-detail-heading">
                <i className={block.icon} aria-hidden="true"></i>
                <span>{block.heading}</span>
              </h4>
              {block.caption && <p className="payment-detail-caption">{block.caption}</p>}
              {block.rows && (
                <dl className="payment-detail-rows">
                  {block.rows.map((row) => (
                    <div key={row.label} className="payment-detail-row">
                      <dt className="payment-detail-label">{row.label}</dt>
                      <dd className="payment-detail-value">
                        <span>{row.value}</span>
                        {row.copyable && (
                          <CopyButton value={row.copyValue || row.value} label={row.label} />
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};

const Partners = () => {
  return (
    <section className="partners-ticker-section">
      <div className="container">
        <div className="partners-header">
          <span className="section-kicker">100% Tax Exempt &bull; Shariah Compliant</span>
          <h2>Donate Now &mdash; Official Payment Gateways</h2>
          <div className="underline"></div>
          <p>Support our 12 welfare programs instantly via verified digital channels, bank transfers &amp; mobile wallets</p>
        </div>

        <div className="payment-accounts">
          {paymentAccounts.map((account) => (
            <PaymentAccountCard key={account.id} account={account} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
