import Modal from '../common/Modal';
import NeuButton from '../common/NeuButton';
import NeuWell from '../common/NeuWell';
import ImagePlaceholder from '../common/ImagePlaceholder';
import { getProjectImage } from '../../utils/assetLoader';
import './ProjectModal.css';

const LINK_BUTTONS = [
  { key: 'playStore', label: 'Google Play Store' },
  { key: 'liveDemo', label: 'Live Demo' },
  { key: 'prototype', label: 'View Prototype' },
];

// Case-study style quick view for a single project.
export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const image = getProjectImage(project.imageKey);
  const links = project.links || {};
  const availableLinks = LINK_BUTTONS.filter((link) => links[link.key]);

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

          {availableLinks.length > 0 && (
            <div className="project-modal__actions">
              {availableLinks.map((link, index) => (
                <NeuButton
                  key={link.key}
                  size="small"
                  variant={index === 0 ? 'primary' : 'default'}
                  href={links[link.key]}
                  target="_blank"
                  rel="noreferrer"
                  icon="arrow-up-right"
                >
                  {link.label}
                </NeuButton>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
