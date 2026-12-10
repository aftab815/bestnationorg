import React, { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import ProjectCard from '../../components/ProjectCard/ProjectCard';
import { getProgramById, getPrograms } from '../../config/programs';
import { getProgramDetails } from '../../config/projectDetails';
import CTA from '../../components/CTA/CTA';
import Newsletter from '../../components/Newsletter/Newsletter';

const ProgramDetail = () => {
  const { programId } = useParams();
  const { hash } = useLocation();
  const [highlightedProjectId, setHighlightedProjectId] = useState('');

  const program = getProgramById(programId);
  const allPrograms = getPrograms();
  const programIndex = allPrograms.findIndex((p) => p.id === programId);

  // Hash-scroll effect: ensure scroll lands smoothly below the sticky navbar
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      setHighlightedProjectId('');
      return;
    }
    const targetId = hash.slice(1);
    setHighlightedProjectId(targetId);
    const scrollTimer = setTimeout(() => {
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
    const highlightTimer = setTimeout(() => setHighlightedProjectId(''), 1500);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(highlightTimer);
    };
  }, [hash, programId]);

  if (!program) {
    return (
      <div className="program-page program-page--not-found">
        <div className="container">
          <nav className="program-page__breadcrumb" aria-label="Breadcrumb">
            <Link to="/programs">&larr; Back to all programs</Link>
          </nav>
          <div className="program-page__not-found-card">
            <h1>Program Not Found</h1>
            <p>We could not find the welfare program you were looking for.</p>
            <Link to="/programs" className="btn btn-primary">
              View All 12 Programs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const prevProgram = programIndex > 0 ? allPrograms[programIndex - 1] : null;
  const nextProgram = programIndex < allPrograms.length - 1 ? allPrograms[programIndex + 1] : null;
  const programNumber = String(programIndex + 1).padStart(2, '0');

  const progDetails = getProgramDetails(program.id);
  const programSummary = progDetails.summary || program.summary || '';

  return (
    <div className="program-page">
      {/* ── Breadcrumb & Header ───────────────────────── */}
      <header className="program-page__header">
        <div className="container">
          <nav className="program-page__breadcrumb" aria-label="Breadcrumb">
            <ol className="breadcrumb-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden="true">&rsaquo;</li>
              <li>
                <Link to="/programs">Programs</Link>
              </li>
              <li aria-hidden="true">&rsaquo;</li>
              <li aria-current="page">
                <span>{program.name}</span>
              </li>
            </ol>
          </nav>

          <div className="program-page__hero-content">
            <span className="program-page__badge">Program {programNumber}</span>
            <h1 className="program-page__title">{program.name}</h1>
            {programSummary ? (
              <p className="program-page__summary">{programSummary}</p>
            ) : null}

            {/* Quick jump links */}
            {program.projects && program.projects.length > 0 && (
              <div className="program-page__jump-nav" aria-label="Jump to project">
                <span className="program-page__jump-label">Jump to project:</span>
                <div className="program-page__jump-links">
                  {program.projects.map((proj, idx) => (
                    <a
                      key={proj.id}
                      href={`#${proj.id}`}
                      className="program-page__jump-pill"
                    >
                      Project {idx + 1}: {proj.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Project Sections ─────────────────────────── */}
      <main className="program-page__body">
        <div className="container">
          <div className="program-projects-stack">
            {program.projects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                program={program}
                project={project}
                index={idx}
                highlighted={highlightedProjectId === project.id}
              />
            ))}
          </div>

          {/* ── Previous / Next Navigation ─────────────── */}
          <nav className="program-page__pagination" aria-label="Program navigation">
            <div className="program-page__pagination-prev">
              {prevProgram && (
                <Link
                  to={`/programs/${prevProgram.id}`}
                  className="program-page__pagination-link program-page__pagination-link--prev"
                >
                  <span className="pagination-label">&larr; Previous Program</span>
                  <span className="pagination-title">{prevProgram.name}</span>
                </Link>
              )}
            </div>

            <div className="program-page__pagination-all">
              <Link to="/programs" className="btn btn-outline btn-sm">
                All Programs
              </Link>
            </div>

            <div className="program-page__pagination-next">
              {nextProgram && (
                <Link
                  to={`/programs/${nextProgram.id}`}
                  className="program-page__pagination-link program-page__pagination-link--next"
                >
                  <span className="pagination-label">Next Program &rarr;</span>
                  <span className="pagination-title">{nextProgram.name}</span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </main>

      <CTA />
      <Newsletter />
    </div>
  );
};

export default ProgramDetail;
