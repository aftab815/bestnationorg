import React from 'react';
import ActionButton from '../../components/common/ActionButton';
import HeroSection from '../../components/HeroSection/HeroSection';
import CTA from '../../components/CTA/CTA';
import Newsletter from '../../components/Newsletter/Newsletter';
import { buildCrmJoinUrl } from '../../config/api';
import { membershipTiers } from '../../data/siteData';
import './Membership.css';

// HIDDEN: BNWC grassroots (community) disabled for now - re-enable later
const SHOW_WORLD_GRASSROOTS = false;
const WORLD_GRASSROOTS = SHOW_WORLD_GRASSROOTS
  ? {
      title: 'World Grassroots Councils',
      subtitle:
        'Community leadership and participation through youth, women and men councils',
    }
  : { title: '', subtitle: '' };

const FULL_COUNCIL_NAMES = {
  BNNC: 'Best Nation National Council',
  BNWC: 'Best Nation World Council',
};

const formatCardText = (text) =>
  String(text ?? '').replace(
    /\b(BNNC|BNWC)\b/g,
    (code) => FULL_COUNCIL_NAMES[code] ?? code,
  );

const membershipSections = [
  {
    key: 'world',
    council: 'bnwc',
    level: 'international',
    title: 'Best Nation International Councils',
    subtitle: 'Global leadership through world, country and city councils',
    grassrootsTitle: WORLD_GRASSROOTS.title,
    grassrootsSubtitle: WORLD_GRASSROOTS.subtitle,
    alt: false,
  },
  {
    key: 'national',
    council: 'bnnc',
    level: 'national',
    title: 'Best Nation National Councils',
    subtitle:
      'National oversight and local service through division, district and tehsil councils',
    grassrootsTitle: 'National Grassroots Councils',
    grassrootsSubtitle:
      'Local community participation through youth, women and men councils',
    alt: true,
  },
];

const TierCard = ({ tier }) => {
  const requiresType = tier.crmLevel === 'uc' || tier.crmLevel === 'community';
  const mappingComplete = Boolean(
    tier.crmCouncil && tier.crmLevel && (!requiresType || tier.crmType),
  );
  const joinUrl = mappingComplete
    ? buildCrmJoinUrl({
        council: tier.crmCouncil,
        level: tier.crmLevel,
        type: tier.crmType,
      })
    : null;
  const joinLinkProps = joinUrl ? { href: joinUrl } : { to: '/membership' };

  return (
    <div className={`mem-card${tier.featured ? ' mem-card--featured' : ''}`}>
      {tier.featured && <div className="mem-featured-badge">Most Impactful</div>}
      <div className="mem-card-header">
        <h3>{tier.tier}</h3>
        <span className="mem-role">{tier.role}</span>
      </div>
      <div className="mem-price">
        <span className="mem-price-amount">{tier.fee}</span>
        <span className="mem-price-period">Monthly Fee</span>
      </div>
      <p className="mem-contribution">{formatCardText(tier.contribution)}</p>
      <ActionButton
        {...joinLinkProps}
        variant="primary"
        size="md"
        fullWidth
        icon="fas fa-arrow-right"
      >
        Join Now
      </ActionButton>
    </div>
  );
};

const Membership = () => {
  return (
    <div className="membership-page">
      <HeroSection
        title="Membership & Fee Structure"
        accent="Structure"
        backgroundImage="/images/membership-structure-hero.jpg"
        imagePosition="center 20%"
      />

      {membershipSections.map((section) => {
        const mainTiers = membershipTiers.filter(
          (tier) =>
            tier.level === section.level && tier.crmCouncil === section.council,
        );
        const grassrootsTiers = membershipTiers.filter(
          (tier) =>
            tier.level === 'grassroots' && tier.crmCouncil === section.council,
        );
        const showGrassroots =
          section.key !== 'world' || SHOW_WORLD_GRASSROOTS;

        return (
          <section
            key={section.key}
            className={`mem-section${section.alt ? ' mem-section--alt' : ''}`}
          >
            <div className="container">
              <div className="section-title">
                <h2>{section.title}</h2>
                <div className="underline"></div>
                <p>{section.subtitle}</p>
              </div>
              <div className="mem-grid mem-grid--intl">
                {mainTiers.map((tier) => (
                  <TierCard key={tier.id} tier={tier} />
                ))}
              </div>

              {showGrassroots ? (
                <>
                  <div className="section-title mem-subheading">
                    <h3>{section.grassrootsTitle}</h3>
                    <div className="underline"></div>
                    <p>{section.grassrootsSubtitle}</p>
                  </div>
                  <div className="mem-grid mem-grid--intl">
                    {grassrootsTiers.map((tier) => (
                      <TierCard key={tier.id} tier={tier} />
                    ))}
                  </div>
                </>
              ) : null}
            </div>
          </section>
        );
      })}

      {/* ── Notes ──────────────────────── */}
      <section className="mem-notes">
        <div className="container">
          <div className="section-title">
            <h2>Important Notes</h2>
            <div className="underline"></div>
          </div>
          <div className="notes-grid">
            <div className="note-card">
              <i className="fas fa-info-circle"></i>
              <p><strong>World level-tier fees</strong> are strategic buy-in reflecting members' role in fundraising, partnerships, and governance.</p>
            </div>
            <div className="note-card">
              <i className="fas fa-hand-holding-heart"></i>
              <p><strong>National level-tier fees</strong> are kept modest since these members primarily contribute oversight time.</p>
            </div>
            <div className="note-card">
              <i className="fas fa-user-md"></i>
              <p><strong>Committee fees</strong> may be waived for verified professional volunteers (doctors, lawyers, Ulema) whose in-kind contribution outweighs a cash subscription.</p>
            </div>
            <div className="note-card">
              <i className="fas fa-chart-pie"></i>
              <p><strong>All collected fees</strong> are recorded by the Finance Secretary and reported transparently through quarterly reporting cycles.</p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
      <Newsletter />
    </div>
  );
};

export default Membership;
