import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ActionButton from '../common/ActionButton';
import DonationCard from '../DonationCard/DonationCard';

const heroImage = `${process.env.PUBLIC_URL}/images/hero-home.jpg`;

const HERO_CONTENT = {
  titleBefore: 'Education, Health & ',
  titleAccent: 'Livelihood',
  titleAfter: ' for a Better World',
  subtitle: {
    lead: 'Best Nation Welfare Organisation helps people build better lives and stronger communities through ',
    focus: 'education, health awareness and professional skills',
    tail: '.',
  },
  primaryCta: { label: 'Donate Now', to: '/?donate=1' },
  secondaryCta: { label: 'View Programs', to: '/programs' },
  trustStrip: '9-Tier Governance \u00b7 24 Committees \u00b7 Transparent Impact',
};

const HomeHero = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isDonationOpen, setIsDonationOpen] = useState(false);
  const [donationPurpose, setDonationPurpose] = useState(null);
  const [donationProgram, setDonationProgram] = useState(null);

  useEffect(() => {
    if (searchParams.get('donate') !== '1') return;
    setDonationPurpose(searchParams.get('purpose'));
    setDonationProgram(searchParams.get('program'));
    setIsDonationOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const nextParams = new URLSearchParams(searchParams);
    nextParams.delete('donate');
    nextParams.delete('purpose');
    nextParams.delete('program');
    setSearchParams(nextParams, { replace: true });
  }, [searchParams, setSearchParams]);

  return (
    <>
      <section className="home-hero" aria-labelledby="home-hero-title">
        <div className="home-hero__inner">
          <div className="home-hero__copy">
            <h1 id="home-hero-title" className="home-hero__title">
              {HERO_CONTENT.titleBefore}
              <span className="home-hero__title-accent">{HERO_CONTENT.titleAccent}</span>
              {HERO_CONTENT.titleAfter}
            </h1>
            <p className="home-hero__sub">
              {HERO_CONTENT.subtitle.lead}
              <strong>{HERO_CONTENT.subtitle.focus}</strong>
              {HERO_CONTENT.subtitle.tail}
            </p>
            <div className="home-hero__actions">
              <ActionButton
                to={HERO_CONTENT.primaryCta.to}
                variant="primary"
                size="md"
                icon="fas fa-heart"
                className="hero-btn"
              >
                {HERO_CONTENT.primaryCta.label}
              </ActionButton>
              <ActionButton
                to={HERO_CONTENT.secondaryCta.to}
                variant="secondary"
                size="md"
                icon="fas fa-arrow-right"
                className="hero-btn"
              >
                {HERO_CONTENT.secondaryCta.label}
              </ActionButton>
            </div>
          </div>

          <div className="home-hero__media">
            <img
              className="home-hero__img"
              src={heroImage}
              width="1648"
              height="640"
              alt="Children studying and a woman helping a girl drink clean water at a village hand pump in Pakistan"
              fetchpriority="high"
              decoding="async"
              loading="eager"
            />
          </div>
        </div>

        <div className="home-hero__shade" aria-hidden="true"></div>

        <DonationCard
          open={isDonationOpen}
          onClose={() => setIsDonationOpen(false)}
          initialPurpose={donationPurpose}
          initialProgram={donationProgram}
        />
      </section>

      <div className="home-hero-trust" role="note">
        {HERO_CONTENT.trustStrip}
      </div>
    </>
  );
};

export default HomeHero;
