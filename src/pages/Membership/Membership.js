import React from 'react';
import ActionButton from '../../components/common/ActionButton';
import HeroSection from '../../components/HeroSection/HeroSection';
import CTA from '../../components/CTA/CTA';
import Newsletter from '../../components/Newsletter/Newsletter';
import { membershipTiers } from '../../data/siteData';
import './Membership.css';

const tierSections = [
  {
    level: 'international',
    title: 'World Tiers',
    subtitle: 'Strategic leadership, policy direction, and flagship fundraising',
    alt: false,
  },
  {
    level: 'national',
    title: 'National Tiers',
    subtitle: 'Execution oversight, project delivery, and grassroots community outreach',
    alt: true,
  },
  {
    level: 'grassroots',
    title: 'Grassroots Tiers',
    subtitle: 'Community participation, local needs identification and volunteer mobilisation',
    alt: false,
  },
];

const Membership = () => {
  return (
    <div className="membership-page">
      <HeroSection
        title="Membership & Fee Structure"
        accent="Structure"
        backgroundImage="/images/membership-structure-hero.jpg"
        imagePosition="center 20%"
      />

      {tierSections.map((section) => {
        const tiers = membershipTiers.filter((tier) => tier.level === section.level);
        return (
          <section
            key={section.level}
            className={`mem-section${section.alt ? ' mem-section--alt' : ''}`}
          >
            <div className="container">
              <div className="section-title">
                <h2>{section.title}</h2>
                <div className="underline"></div>
                <p>{section.subtitle}</p>
              </div>
              <div className="mem-grid mem-grid--intl">
                {tiers.map((tier) => (
                  <div
                    key={tier.id}
                    className={`mem-card${tier.featured ? ' mem-card--featured' : ''}`}
                  >
                    {tier.featured && <div className="mem-featured-badge">Most Impactful</div>}
                    <div className="mem-card-header">
                      <h3>{tier.tier}</h3>
                      <span className="mem-role">{tier.role}</span>
                    </div>
                    <div className="mem-price">
                      <span className="mem-price-amount">{tier.fee}</span>
                      <span className="mem-price-period">Registration Fee</span>
                    </div>
                    <p className="mem-contribution">{tier.contribution}</p>
                    <ActionButton
                      to="/join"
                      variant={tier.featured ? 'primary' : 'ghost'}
                      size="md"
                      fullWidth
                      icon="fas fa-arrow-right"
                    >
                      Apply Now
                    </ActionButton>
                  </div>
                ))}
              </div>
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
