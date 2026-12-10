import React from 'react';
import { Link } from 'react-router-dom';
import { getPrograms } from '../../config/programs';
import './ProgramCards.css';

const ProgramCards = ({ gridId, titleLevel = 'h2', programs, showMedia = false }) => {
  const items = programs || getPrograms();
  const TitleTag = titleLevel === 'h3' ? 'h3' : 'h2';

  return (
    <div className="programs-grid" id={gridId}>
      {items.map((program, index) => (
        <article
          key={program.id}
          id={program.id}
          className={`program-card${showMedia ? ' program-card--media' : ''}`}
        >
          {showMedia ? (
            <div className={`program-card__media${program.image ? '' : ' program-card__media--placeholder'}`}>
              {program.image ? (
                <img
                  src={program.image}
                  alt={program.imageAlt || `${program.name} program image`}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: program.imagePosition || 'center 30%' }}
                />
              ) : (
                <span className="program-card__media-placeholder" aria-hidden="true">
                  <i className="fas fa-image"></i>
                </span>
              )}
            </div>
          ) : null}
          <span className="program-card__number">{String(index + 1).padStart(2, '0')}</span>
          <div className="program-card__heading">
            <TitleTag className="program-card__title">
              <Link
                to={`/programs/${program.id}`}
                className="program-card__title-link"
              >
                {program.name}
              </Link>
            </TitleTag>
            {program.summary ? <p className="program-card__summary">{program.summary}</p> : null}
          </div>
          <div className="program-card__projects-wrap">
            <ul className="program-card__projects">
              {program.projects.map((project) => (
                <li key={project.id} className="program-card__project">
                  <Link
                    to={`/programs/${program.id}#${project.id}`}
                    className="program-card__project-link"
                    aria-label={`${project.name}, project of ${program.name}`}
                  >
                    <span className="program-card__project-name">{project.name}</span>
                    <span className="program-card__project-arrow" aria-hidden="true">&rarr;</span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="program-card__footer">
              <Link
                to={`/programs/${program.id}`}
                className="program-card__view-button"
                aria-label={`View ${program.name}`}
              >
                View Program<span className="program-card__view-arrow" aria-hidden="true">&rarr;</span>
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
  );
};

export default ProgramCards;
