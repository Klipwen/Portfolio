import Icon from '../common/Icon';
import Modal from '../common/Modal';
import NeuButton from '../common/NeuButton';
import NeuWell from '../common/NeuWell';
import ImagePlaceholder from '../common/ImagePlaceholder';
import { profile } from '../../data/siteData';
import { getProjectImage } from '../../utils/assetLoader';
import './ProjectModal.css';

const LINK_BUTTONS = [
  { key: 'playStore', label: 'Google Play Store', icon: 'smartphone' },
  { key: 'liveDemo', label: 'Live Web Demo', icon: 'globe' },
  { key: 'github', label: 'GitHub Repo', icon: 'github' },
];

// Case-study style quick view for a single project.
export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const image = getProjectImage(project.imageKey);
  const availableLinks = LINK_BUTTONS.filter((link) => project.links[link.key]);

  return (
    <Modal open onClose={onClose} title={`${project.title} case study`} wide>
      <div className="project-modal">
        <NeuWell className="project-modal__media">
          {image ? (
            <img src={image} alt={`${project.title} preview`} />
          ) : (
            <ImagePlaceholder label="Screenshot coming soon" />
          )}
        </NeuWell>

        <div className="project-modal__body">
          <p className="eyebrow">
            {project.type} - {project.year}
          </p>
          <h3 className="project-modal__title">{project.title}</h3>
          <p className="project-modal__summary">{project.summary}</p>

          <h4 className="project-modal__heading">The problem</h4>
          <p className="project-modal__text">{project.problem}</p>

          <h4 className="project-modal__heading">What I worked through</h4>
          <ul className="project-modal__challenges">
            {project.challenges.map((challenge) => (
              <li key={challenge.title}>
                <strong>{challenge.title}.</strong> {challenge.detail}
              </li>
            ))}
          </ul>

          <ul className="project-modal__stack">
            {project.stack.map((tech) => (
              <li className="neu-pill" key={tech}>
                {tech}
              </li>
            ))}
          </ul>

          <div className="project-modal__actions">
            {availableLinks.length > 0 ? (
              availableLinks.map((link) => (
                <NeuButton
                  key={link.key}
                  size="small"
                  variant={link.key === 'github' ? 'default' : 'primary'}
                  href={project.links[link.key]}
                  target="_blank"
                  rel="noreferrer"
                  icon="arrow-up-right"
                >
                  {link.label}
                </NeuButton>
              ))
            ) : (
              <NeuButton
                size="small"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                icon="arrow-up-right"
              >
                See more on GitHub
              </NeuButton>
            )}
          </div>
        </div>
      </div>
    </Modal>
  );
}
