import { useState } from 'react';
import Icon from '../common/Icon';
import ImagePlaceholder from '../common/ImagePlaceholder';
import SectionHeading from '../common/SectionHeading';
import ProjectModal from '../modals/ProjectModal';
import { projects } from '../../data/projectsData';
import { getProjectImage } from '../../utils/assetLoader';
import './Projects.css';

function ProjectCard({ project, featured, onOpen }) {
  const image = getProjectImage(project.imageKey);

  return (
    <article className={`work-card${featured ? ' work-card--featured' : ''}`}>
      <div className="work-card__media">
        {image ? (
          <img src={image} alt={`${project.title} preview`} loading="lazy" />
        ) : (
          <ImagePlaceholder className="work-card__placeholder" label="Screenshot coming soon" />
        )}
      </div>

      <div className="work-card__body">
        <p className="work-card__meta">
          <span>{featured ? 'Featured' : project.categories[0]}</span>
          <span className="work-card__year">{project.year}</span>
        </p>

        <h3 className="work-card__title">{project.title}</h3>
        <p className="work-card__type">{project.type}</p>
        <p className="work-card__summary">{project.summary}</p>
        <p className="work-card__stack">{project.stack.join(' · ')}</p>

        <button
          type="button"
          className="work-card__open"
          onClick={() => onOpen(project)}
          aria-label={`Quick view of ${project.title}`}
        >
          <span>{featured ? 'View case study' : 'View details'}</span>
          <span className="work-card__arrow">
            <Icon name="arrow-up-right" size={16} />
          </span>
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [featured, ...rest] = projects;

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <div className="container">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title="Things I've built"
          subtitle="Apps I've shipped, school projects and design work. Open a project for the full story."
        />

        <div className="work">
          {featured && <ProjectCard project={featured} featured onOpen={setSelectedProject} />}

          {rest.length > 0 && (
            <ul className="work__grid">
              {rest.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} onOpen={setSelectedProject} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
