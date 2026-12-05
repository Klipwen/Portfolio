import { useState } from 'react';
import Icon from '../common/Icon';
import NeuButton from '../common/NeuButton';
import ImagePlaceholder from '../common/ImagePlaceholder';
import SectionHeading from '../common/SectionHeading';
import ProjectModal from '../modals/ProjectModal';
import { projects } from '../../data/projectsData';
import { getProjectImage } from '../../utils/assetLoader';
import './Projects.css';

// Show 1 featured card + 4 priority cards initially (2x2), with the rest behind "See more".
const INITIAL_GRID_COUNT = 4;

const getProjectStatus = (project) => {
  const links = project.links || {};
  if (links.playStore) return 'Google Play';
  if (links.liveDemo) return 'Live';
  if (links.prototype) return 'Prototype';
  return null;
};

function ProjectCard({ project, featured, onOpen }) {
  const image = getProjectImage(project.imageKey);
  const status = getProjectStatus(project);

  return (
    <article className={`work-card${featured ? ' work-card--featured' : ''}`}>
      <div className="work-card__media">
        {image ? (
          <img
            src={image}
            alt={`${project.title} preview`}
            loading="lazy"
            style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
          />
        ) : (
          <ImagePlaceholder className="work-card__placeholder" label="Screenshot coming soon" />
        )}
      </div>

      <div className="work-card__body">
        {featured ? (
          <>
            <div className="work-card__meta">
              <span className="work-card__badge">
                <span className="work-card__dot work-card__dot--pulse" aria-hidden="true" />
                Featured · Live on {status || 'Mobile'}
              </span>
              <span className="work-card__year">{project.year}</span>
            </div>

            <h3 className="work-card__title">{project.title}</h3>
            <p className="work-card__type">{project.type}</p>
            <p className="work-card__summary">{project.summary}</p>
            <p className="work-card__stack">{project.stack.join(' · ')}</p>

            <div className="work-card__actions">
              <NeuButton
                size="small"
                variant="primary"
                icon="arrow-right"
                className="work-card__cta"
                onClick={() => onOpen(project)}
                aria-label={`View case study for ${project.title}`}
              >
                View case study
              </NeuButton>

              {project.links?.playStore && (
                <NeuButton
                  size="small"
                  variant="default"
                  icon="arrow-up-right"
                  href={project.links.playStore}
                  target="_blank"
                  rel="noreferrer"
                  className="work-card__external"
                  onClick={(e) => e.stopPropagation()}
                >
                  Google Play
                </NeuButton>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="work-card__head">
              <h3 className="work-card__title">{project.title}</h3>
              <span className="work-card__tag">
                {status && <span className="work-card__dot" aria-hidden="true" />}
                {status ? `${status} · ${project.year}` : project.year}
              </span>
            </div>

            <p className="work-card__summary">{project.summary}</p>

            <div className="work-card__footer">
              <p className="work-card__stack">{project.stack.join(' · ')}</p>
              <button
                type="button"
                className="work-card__open work-card__open--icon"
                onClick={() => onOpen(project)}
                aria-label={`View details for ${project.title}`}
              >
                <span className="work-card__arrow">
                  <Icon name="arrow-up-right" size={15} />
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const [featured, ...rest] = projects;
  const visibleRest = showAll ? rest : rest.slice(0, INITIAL_GRID_COUNT);
  const hiddenCount = Math.max(0, rest.length - INITIAL_GRID_COUNT);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <div className="work__top">
          <SectionHeading
            id="work-title"
            eyebrow="Selected work"
            title="Things I've built"
            subtitle="Shipped apps, full-stack systems and UI/UX work. Open any project for the full story."
          />
          <p className="work__count">
            <Icon name="briefcase" size={15} />
            <span>{projects.length} projects</span>
          </p>
        </div>

        <div className="work">
          {featured && <ProjectCard project={featured} featured onOpen={setSelectedProject} />}

          {visibleRest.length > 0 && (
            <ul className="work__grid" id="work-more-grid">
              {visibleRest.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} onOpen={setSelectedProject} />
                </li>
              ))}
            </ul>
          )}

          {hiddenCount > 0 && (
            <div className="work__more">
              <span className="work__more-line" aria-hidden="true" />
              <NeuButton
                size="small"
                icon={showAll ? 'chevron-up' : 'chevron-down'}
                aria-expanded={showAll}
                aria-controls="work-more-grid"
                onClick={() => setShowAll((prev) => !prev)}
              >
                {showAll ? 'Show fewer projects' : `See ${hiddenCount} more projects`}
              </NeuButton>
              <span className="work__more-line" aria-hidden="true" />
            </div>
          )}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
