import React from 'react';
import ActionButton from '../../components/common/ActionButton';
import HomeHero from '../../components/HomeHero/HomeHero';
import ProgramCards from '../../components/ProgramCards/ProgramCards';
import FounderCaption from '../../components/FounderCaption/FounderCaption';
import PhotoShowcase from '../../components/PhotoShowcase/PhotoShowcase';
import Stats from '../../components/Stats/Stats';
import CTA from '../../components/CTA/CTA';
import Newsletter from '../../components/Newsletter/Newsletter';
import Partners from '../../components/Partners/Partners';
import { useFormModal } from '../../components/getInvolved/FormModalProvider';
import {
  accountabilityChain,
  eventsData,
} from '../../data/siteData';
import bnwoParlimentImage from '../../assets/parliaments.png';
import './Home.css';

const chamberEvent =
  eventsData.find((e) => e.title.toLowerCase().includes('chamber')) || eventsData[0];

const Home = () => {
  const { openForm } = useFormModal();

  return (
    <div className="home-page">
      <HomeHero />

      {/* ── Impact Stats Bar ──────────────── */}
      <Stats homepage />

      {/* ── Motto Banner ──────────────────── */}
      <section className="home-motto">
        <div className="container">
          <div className="motto-inner">
            <i className="fas fa-quote-left"></i>
            <p>Training and Education, Health Awareness/Facilities, Skills &amp; Opportunities for All</p>
            <i className="fas fa-quote-right"></i>
          </div>
        </div>
      </section>

      {/* ── About Section ─────────────────── */}
      <section className="about-who" aria-labelledby="about-who-title">
        <div className="container">
          <div className="about-who-grid">
            <div className="about-who-text">
              <h2 id="about-who-title">Who We Are</h2>
              <p className="about-who-lead">
                BNWO is a registered NPO with the SECP, headquartered in Lahore. It channels the goodwill
                of professionals, philanthropists, scholars, and volunteers into organized social
                transformation &mdash; operating through a nationwide governance structure of Best Nation
                Councils, twelve core welfare programs, and twenty-four thematic project committees.
              </p>
              <h3>BNWO Main Areas of Work</h3>
              <div className="about-who-cards">
                <div className="about-who-card">
                  <span className="about-who-card-num">1</span>
                  <h4>Training and Education</h4>
                  <p>Capacity-building for parents, teachers, and community leaders</p>
                </div>
                <div className="about-who-card">
                  <span className="about-who-card-num">2</span>
                  <h4>Health Awareness</h4>
                  <p>Preventive care, emergency services, and treatment access</p>
                </div>
                <div className="about-who-card">
                  <span className="about-who-card-num">3</span>
                  <h4>Human Rights &amp; Social Welfare</h4>
                  <p>Livelihoods, empowerment, and legal protection for all</p>
                </div>
              </div>
            </div>
            <figure className="about-who-media">
              <img
                src="/images/who-we-are.jpeg"
                alt="Dr. Abdul Qadeer Khan (Ideologue) with Alfat Rasool (Nation Builder)"
                loading="lazy"
                decoding="async"
              />
              <FounderCaption
                people={[
                  { name: 'Dr. Abdul Qadeer Khan', role: 'Chief Patron' },
                  { name: 'Mian Ulfat Rasool Joiya', role: 'Chairman' },
                ]}
              />
            </figure>
          </div>
        </div>
      </section>

      {/* ── 12 Core Programs Marquee Preview ───────────── */}
      <section className="home-programs-cards">
        <div className="container">
          <div className="section-title">
            <h2>BNWO 12 Programs and 24 Projects</h2>
          </div>
          <ProgramCards titleLevel="h3" showMedia />
          <div className="home-programs-cards__cta">
            <ActionButton to="/programs" variant="secondary" size="md" icon="fas fa-arrow-right">
              View All Programs
            </ActionButton>
          </div>
        </div>
      </section>

      <PhotoShowcase
        kicker="BNWO Work in Action"
        title=" BNWO IT Skills Training & Community Support in Action"
        subtitle="Digital skills training and community support, as it happens on the ground."
        layout="feature"
        items={[
          {
            src: '/images/modern-computer-lab.jpg',
            alt: 'Women learning computer skills in a BNWO training lab',
            caption: 'Digital Skills Training for Women',
          },
          {
            src: '/images/women-training-class.jpg',
            alt: "Trainer teaching a women's computer class",
            caption: 'Hands-on Training Sessions',
          },
          {
            src: '/images/youth-computer-lab.jpg',
            alt: 'Young men practising on computers in a training lab',
            caption: 'Computer Training for Youth',
          },
        ]}
      />

      {/* ── 9-Tier Governance System ────────────── */}
      <section className="home-parliament">
        <div className="container">
          <div className="parliament-grid">
            <div className="parliament-image">
              <img src={bnwoParlimentImage} alt="Best Nation Councils" />
            </div>
            <div className="parliament-content">
              <span className="section-kicker">Structured Governance</span>
              <h2>9-Tier Council Framework</h2>
              <div className="underline-left"></div>
              <p className="parliament-tagline">Grassroots Leadership & Accountability</p>
              <p className="parliament-description">
                BNWO operates through a 9-tiered leadership structure — the "Best Nation Councils" — ensuring
                transparent governance from International levels down to local Grassroots Councils, aligned with 24 project committees.
              </p>
              <div className="parliament-chain">
                {accountabilityChain.map((item) => (
                  <div key={item.step} className="chain-step">
                    <div className="chain-icon-wrap">
                      {item.logos && item.logos.length === 1 ? (
                        <img src={item.logos[0]} alt={item.title} className="chain-logo-single" />
                      ) : item.logos && item.logos.length > 1 ? (
                        <div className="chain-logo-cluster">
                          {item.logos.map((logo, lIdx) => (
                            <img key={lIdx} src={logo} alt={item.title} className="chain-logo-multi" />
                          ))}
                        </div>
                      ) : (
                        <div className="chain-icon">
                          <i className={item.icon}></i>
                        </div>
                      )}
                    </div>
                    <div className="chain-info-col">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="parliament-actions">
                <ActionButton to="/parliament" variant="primary" size="md" icon="fas fa-arrow-right">
                  Explore Governance
                </ActionButton>
                <ActionButton to="/membership" variant="secondary" size="md" icon="fas fa-user-plus">
                  Join Membership
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Transparency Section ────────────── */}
      <section className="home-transparency">
        <div className="container">
          <div className="transparency-card">
            <div className="transparency-content">
              <span className="section-kicker" style={{ background: '#F0FDF4', color: '#15803D', borderColor: 'rgba(34,197,94,0.3)' }}>
                <i className="fas fa-shield-alt"></i> Financial Integrity
              </span>
              <h2>Where Your Donations Go</h2>
              <p>We take full accountability for every rupee donated. Here is how your support creates direct impact in Pakistan.</p>

              <div className="allocation-bars">
                <div className="alloc-item">
                  <div className="alloc-head">
                    <span><i className="fas fa-[#0EA5E9] fa-hand-holding-heart"></i> Direct Field Welfare Programs</span>
                    <strong>85%</strong>
                  </div>
                  <div className="alloc-bar-track">
                    <div className="alloc-bar-fill alloc-blue" style={{ width: '85%' }}></div>
                  </div>
                </div>

                <div className="alloc-item">
                  <div className="alloc-head">
                    <span><i className="fas fa-[#F97316] fa-users"></i> Community Empowerment &amp; Support</span>
                    <strong>10%</strong>
                  </div>
                  <div className="alloc-bar-track">
                    <div className="alloc-bar-fill alloc-orange" style={{ width: '10%' }}></div>
                  </div>
                </div>

                <div className="alloc-item">
                  <div className="alloc-head">
                    <span><i className="fas fa-[#22C55E] fa-chart-line"></i> Audit, Operations &amp; Transparency</span>
                    <strong>5%</strong>
                  </div>
                  <div className="alloc-bar-track">
                    <div className="alloc-bar-fill alloc-green" style={{ width: '5%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="transparency-badge-box">
              <div className="t-badge-circle">
                <i className="fas fa-check-circle"></i>
              </div>
              <h3>100% Verifiable</h3>
              <p>Audit reports and field receipts are logged transparently for all council members.</p>
              <ActionButton
                to="/?donate=1"
                variant="primary"
                size="md"
                icon="fas fa-heart"
                style={{ marginTop: '16px' }}
              >
                Support A Cause
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      {/* ── Success Stories Showcase ─────────── */}
      <section className="home-stories">
        <div className="container">
          <div className="section-title">
            <span className="section-kicker" style={{ background: '#F0FDF4', color: '#166534', borderColor: 'rgba(34, 197, 94, 0.3)' }}>
              Real Impact
            </span>
            <h2>BNWO  Events</h2>
            <div className="underline"></div>
            <p>Ground-level transformation brought to life through community unity and active welfare projects.</p>
          </div>

          <article className="home-event-feature">
            <div className="home-event-feature-image">
              <img src={chamberEvent.image} alt={chamberEvent.title} />
            </div>
            <div className="home-event-feature-body">
              <span className="event-badge">Featured Event</span>
              <h3>{chamberEvent.title}</h3>
              <div className="home-event-feature-meta">
                <span><i className="fas fa-calendar-alt"></i> {chamberEvent.date}</span>
                <span><i className="fas fa-clock"></i> {chamberEvent.time}</span>
                <span><i className="fas fa-map-marker-alt"></i> {chamberEvent.location}</span>
              </div>
              <p>{chamberEvent.description}</p>
              <ActionButton to="/events" variant="primary" size="md" icon="fas fa-arrow-right">
                View All Events
              </ActionButton>
            </div>
          </article>
        </div>
      </section>

      <PhotoShowcase
        kicker="BNWO Certified"
        title="BNWO Certified, Our Pride"
        subtitle="Learners receiving their certificates after completing BNWO training."
        layout="pair"
        items={[
          {
            src: '/images/graduates-certificates.jpg',
            alt: 'Graduates holding their completion certificates with guests',
            caption: 'Certificate Distribution Ceremony',
          },
          {
            src: '/images/certificate-ceremony-night.jpg',
            alt: 'Graduates and guests at an evening certificate ceremony',
            caption: 'Certified Honoured at the Ceremony',
          },
        ]}
      />

      {/* ── 3 Get Involved CTA Cards ──────────── */}
      <section className="home-involved" id="get-involved">
        <div className="container">
          <div className="section-title">
            <span className="section-kicker">Get Involved</span>
            <h2>Three Ways You Can Make A Difference</h2>
            <div className="underline"></div>
          </div>

          <div className="involved-grid">
            <div className="involved-card card-donate">
              <div className="involved-icon">
                <i className="fas fa-hand-holding-usd"></i>
              </div>
              <h3>Donate Fund</h3>
              <p>Your contribution directly provides food, medical aid, clean water, and education to deserving families.</p>
              <ActionButton
                to="/?donate=1"
                variant="primary"
                size="md"
                icon="fas fa-heart"
                className="involved-btn"
              >
                Donate Now
              </ActionButton>
            </div>

            <div className="involved-card card-volunteer">
              <div className="involved-icon">
                <i className="fas fa-hands-helping"></i>
              </div>
              <h3>Become a Volunteer</h3>
              <p>Join our 24 project committees or local council tier to actively serve your community.</p>
              <ActionButton
                variant="primary"
                size="md"
                icon="fas fa-user-plus"
                className="involved-btn"
                onClick={() => openForm('volunteer', 'home-volunteer')}
              >
                Join Volunteers
              </ActionButton>
            </div>

            <div className="involved-card card-partner">
              <div className="involved-icon">
                <i className="fas fa-handshake"></i>
              </div>
              <h3>Beneficiary</h3>
              <p>If you or your family need food, medical, education, or emergency support, apply and our team will verify your case.</p>
              <ActionButton
                variant="primary"
                size="md"
                icon="fas fa-hands-helping"
                className="involved-btn"
                onClick={() => openForm('beneficiary', 'home-beneficiary')}
              >
                Beneficiary
              </ActionButton>
            </div>
          </div>
        </div>
      </section>

      <Partners />
      <CTA />
      <Newsletter />
    </div>
  );
};

export default Home;