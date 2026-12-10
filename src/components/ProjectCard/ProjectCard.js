import React from 'react';
import ActionButton from '../common/ActionButton';
import { useFormModal } from '../getInvolved/FormModalProvider';
import { getProjectDetails } from '../../config/projectDetails';

const ProjectCard = ({
  program,
  project,
  index,
  highlighted = false,
}) => {
  const { openForm } = useFormModal();
  const details = getProjectDetails(project.id);

  const hasObjectives = Array.isArray(details.objectives) && details.objectives.length > 0;
  const hasActivities = Array.isArray(details.activities) && details.activities.length > 0;
  const hasSummary = Boolean(details.summary && details.summary.trim());
  const hasBeneficiaries = Boolean(details.beneficiaries && details.beneficiaries.trim());
  const hasAnyDetails = hasSummary || hasObjectives || hasActivities || hasBeneficiaries;

  return (
    <section
      id={project.id}
      className={`program-project-card${highlighted ? ' program-project-card--highlighted' : ''}`}
      aria-labelledby={`heading-${project.id}`}
    >
      <div className="program-project__header">
        <span className="program-project__badge">
          Project {index + 1} of {program.projects.length}
        </span>
        <h2 id={`heading-${project.id}`} className="program-project__title">
          {project.name}
        </h2>
      </div>

      <div className="program-project__details">
          {hasSummary && (
            <div className="program-project__detail-block">
              <p className="program-project__summary">{details.summary}</p>
            </div>
          )}

          {hasObjectives && (
            <div className="program-project__detail-block">
              <h3 className="program-project__subheading">Objectives</h3>
              <ul className="program-project__list">
                {details.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
          )}

          {hasActivities && (
            <div className="program-project__detail-block">
              <h3 className="program-project__subheading">What We Do</h3>
              <ul className="program-project__list">
                {details.activities.map((act, i) => (
                  <li key={i}>{act}</li>
                ))}
              </ul>
            </div>
          )}

          {hasBeneficiaries && (
            <div className="program-project__detail-block">
              <h3 className="program-project__subheading">Who Benefits</h3>
              <p className="program-project__beneficiaries">{details.beneficiaries}</p>
            </div>
          )}

          {!hasAnyDetails && (
            <p className="program-project__empty-notice">
              Detailed information about this project will be published soon.
            </p>
          )}
      </div>

      <div className="program-project__actions">
        <h3 className="program-project__actions-title">Be part of this project</h3>
        <div className="program-project__buttons">
          <ActionButton
            to={`/?donate=1&program=${program.id}`}
            variant="primary"
            size="md"
            icon="fas fa-heart"
            aria-label={`Donate to ${project.name}`}
          >
            Donate
          </ActionButton>
          <ActionButton
            variant="primary"
            size="md"
            icon="fas fa-user-plus"
            onClick={() =>
              openForm('volunteer', {
                source: 'program-page-volunteer',
                initialValues: { programId: program.id, projectId: project.id },
              })
            }
            aria-label={`Volunteer for ${project.name}`}
          >
            Volunteer
          </ActionButton>
          <ActionButton
            variant="primary"
            size="md"
            icon="fas fa-handshake"
            onClick={() =>
              openForm('beneficiary', {
                source: 'program-page-beneficiary',
                initialValues: { programId: program.id, projectId: project.id },
              })
            }
            aria-label={`Beneficiary application for ${project.name}`}
          >
            Beneficiary
          </ActionButton>
        </div>
      </div>
    </section>
  );
};

export default ProjectCard;
