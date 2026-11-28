import Modal from '../common/Modal';
import NeuButton from '../common/NeuButton';
import { profile } from '../../data/siteData';
import './ResumeModal.css';

// In-page PDF preview. Some phone browsers cannot show PDFs inline,
// so the download button is always available as a fallback.
export default function ResumeModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title="Resume preview" wide>
      <div className="resume-modal">
        <div className="resume-modal__header">
          <h3 className="resume-modal__title">Resume</h3>
          <NeuButton
            size="small"
            variant="primary"
            href={profile.resumeUrl}
            download
            icon="download"
            iconPosition="left"
          >
            Download PDF
          </NeuButton>
        </div>

        <div className="resume-modal__frame neu-well">
          <iframe src={`${profile.resumeUrl}#view=FitH`} title="Resume preview" />
        </div>

        <p className="resume-modal__hint">
          Can&apos;t see the preview? Your browser may not support inline PDFs. Use the download
          button above instead.
        </p>
      </div>
    </Modal>
  );
}
