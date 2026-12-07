import React from 'react';
import ActionButton from '../../components/common/ActionButton';
import HeroSection from '../../components/HeroSection/HeroSection';
import Stats from '../../components/Stats/Stats';
import CTA from '../../components/CTA/CTA';
import Newsletter from '../../components/Newsletter/Newsletter';
import { corePrograms, focusAreas, accountabilityChain } from '../../data/siteData';
import './WhatWeDo.css';

const allProjects = [
  ...corePrograms.trainingEducation,
  ...corePrograms.healthFacilities,
  ...corePrograms.humanRights,
];

const WhatWeDo = () => {
  return (
    <div className="whatwedo-page">
      <HeroSection
        title="Our Work & National Impact"
        accent="Impact"
        backgroundImage="/images/hero-what-we-do.jpg"
      />

      {/* ── Focus Areas ────────────────── */}
      <section className="wwd-intro">
        <div className="container">
          <div className="section-title">
            <h2>Core Focus Areas</h2>
            <div className="underline"></div>
            <p>BNWO work is anchored in three pillars of community transformation</p>
          </div>
          <div className="wwd-focus-grid">
            {focusAreas.map((area) => (
              <article key={area.id} className="wwd-focus-card">
                <div className="wwd-focus-icon"><i className={area.icon}></i></div>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── All 12 Programs ────────────── */}
      <section className="wwd-projects">
        <div className="container">
          <div className="section-title section-title-light">
            <h2>12 Core Welfare Programs</h2>
            <div className="underline"></div>
            <p>These programs are actively running and delivering measurable impact</p>
          </div>
          <div className="wwd-project-grid">
            {allProjects.map((project) => (
              <article key={project.id} className="wwd-project-card">
                <div className="wwd-project-icon"><i className={project.icon}></i></div>
                <div className="wwd-project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <ActionButton to="/programs" variant="dark" size="md" icon="fas fa-arrow-right">
              View Detailed Programs
            </ActionButton>
          </div>
        </div>
      </section>

      {/* ── Delivery Approach ──────────── */}
      <section className="wwd-approach">
        <div className="container">
          <div className="section-title">
            <h2>BNWO Delivery Approach</h2>
            <div className="underline"></div>
            <p>Program delivery through the Council–Committee accountability chain</p>
          </div>
          <div className="approach-grid">
            {accountabilityChain.map((item) => (
              <div key={item.step} className="approach-card">
                <div className="approach-step">{item.step}</div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <CTA />
      <Newsletter />
    </div>
  );
};

export default WhatWeDo;