import React, { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import CTA from '../../components/CTA/CTA';
import HeroSection from '../../components/HeroSection/HeroSection';
import Newsletter from '../../components/Newsletter/Newsletter';
import ProgramCards from '../../components/ProgramCards/ProgramCards';
import { getPrograms } from '../../config/programs';
import './Programs.css';

const programsHero = '/images/programs-hero.jpg';

const Programs = () => {
  const programs = getPrograms();
  const programCount = programs.length;
  const projectCount = programs.reduce((total, program) => total + program.projects.length, 0);
  const location = useLocation();

  useLayoutEffect(() => {
    if (location.hash !== '#programs-grid') return undefined;

    const scrollToGrid = () => {
      const target = document.getElementById('programs-grid');
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
    };

    scrollToGrid();
    const frameId = window.requestAnimationFrame(scrollToGrid);
    const timeoutId = window.setTimeout(scrollToGrid, 120);
    const lateTimeoutId = window.setTimeout(scrollToGrid, 400);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      window.clearTimeout(lateTimeoutId);
    };
  }, [location.hash, location.key]);

  return (
    <div className="programs-page">
      {/* ── Shared Page Hero ───────────────────────── */}
      <HeroSection
        title="BNWO 12 Welfare Programs & 24 Projects"
        accent="Welfare Programs"
        backgroundImage={programsHero}
        imagePosition="center"
      />

      {/* ── Programs & Projects Grid ───────────────── */}
      <section className="programs-catalogue" aria-label="All programs and their projects">
        <div className="container">
          <p className="programs-intro">
            {programCount} Programs &middot; {projectCount} Projects
          </p>
          <ProgramCards gridId="programs-grid" showMedia />
        </div>
      </section>

      {/* ── Delivery Framework Section ────────────────────── */}
      <section className="prog-framework">
        <div className="container">
          <div className="section-title">
            <span className="section-kicker">Transparent Delivery</span>
            <h2>Program Execution Framework</h2>
            <div className="underline"></div>
            <p>Ensuring every rupee and resource translates into monitored, locally accountable community impact</p>
          </div>
          <div className="framework-grid">
            <div className="framework-card">
              <div className="framework-icon">
                <i className="fas fa-search-location"></i>
              </div>
              <h3>1. Field Needs Survey</h3>
              <p>Grassroots Councils conduct on-ground surveys to identify genuine beneficiaries and priorities.</p>
            </div>
            <div className="framework-card">
              <div className="framework-icon">
                <i className="fas fa-user-check"></i>
              </div>
              <h3>2. Committee Execution</h3>
              <p>Specialized Project Committees led by domain experts handle technical execution and logistics.</p>
            </div>
            <div className="framework-card">
              <div className="framework-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>3. Audit & Reporting</h3>
              <p>Monthly progress reports and financial audits are submitted to Divisional Councils and published.</p>
            </div>
          </div>
        </div>
      </section>

      <CTA />
      <Newsletter />
    </div>
  );
};

export default Programs;
