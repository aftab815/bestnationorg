import React, { useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import CTA from '../../components/CTA/CTA';
import Newsletter from '../../components/Newsletter/Newsletter';
import { getPrograms } from '../../config/programs';
import './Programs.css';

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
      {/* ── Bespoke Modern Programs Hero ───────────── */}
      <section className="prog-hero-modern">
        <div className="prog-hero-bg">
          <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1600&q=80" alt="BNWO Programs" />
          <div className="prog-hero-overlay"></div>
        </div>
        <div className="container">
          <div className="prog-hero-content">
            <div className="prog-hero-badge">
              <span className="live-pulse-dot"></span>
              <span>Structured Welfare Delivery</span>
            </div>
            <h1>BNWO Core Welfare Programs</h1>
            <p>
              Delivering structured, sustainable social transformation through our programs and their projects.
            </p>
          </div>
        </div>
      </section>

      {/* ── Programs & Projects Grid ───────────────── */}
      <section className="programs-catalogue" aria-label="All programs and their projects">
        <div className="container" id="programs-grid">
          <p className="programs-intro">
            {programCount} Programs &middot; {projectCount} Projects
          </p>
          <div className="programs-grid">
            {programs.map((program, index) => (
              <article key={program.id} id={program.id} className="program-card">
                <span className="program-card__number">{String(index + 1).padStart(2, '0')}</span>
                <div className="program-card__heading">
                  <h2 className="program-card__title">
                    <Link
                      to={`/programs/${program.id}`}
                      className="program-card__title-link"
                    >
                      {program.name}
                    </Link>
                  </h2>
                  {program.summary ? <p className="program-card__summary">{program.summary}</p> : null}
                </div>
                <div className="program-card__projects-wrap">
                  <ul className="program-card__projects">
                    {program.projects.map((project) => (
                      <li key={project.id} className="program-card__project">
                        <span className="program-card__project-marker" aria-hidden="true"></span>
                        <Link
                          to={`/programs/${program.id}#${project.id}`}
                          className="program-card__project-link"
                          aria-label={`${project.name}, project of ${program.name}`}
                        >
                          {project.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="program-card__footer">
                    <Link
                      to={`/programs/${program.id}`}
                      className="program-card__cta-text"
                      aria-label={`View ${program.name}`}
                    >
                      View Program <span className="program-card__cta-arrow" aria-hidden="true">&rarr;</span>
                    </Link>
                    <Link
                      to={`/?donate=1&program=${program.id}`}
                      className="program-card__donate"
                      aria-label={`Donate to ${program.name}`}
                    >
                      <i className="fas fa-heart" aria-hidden="true"></i> Donate
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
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
              <p>Union Councils conduct on-ground surveys to identify genuine beneficiaries and priorities.</p>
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
