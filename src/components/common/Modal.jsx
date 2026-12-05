import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon';
import NeuButton from './NeuButton';
import { pauseSmoothScroll, resumeSmoothScroll } from '../../hooks/useSmoothScroll';
import './Modal.css';

// Generic neumorphic dialog. Closes with the X button, the Escape key or a click on the backdrop.
export default function Modal({ open, onClose, title, wide = false, children }) {
  useEffect(() => {
    if (!open) return undefined;

    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    pauseSmoothScroll();

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
      resumeSmoothScroll();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="modal-backdrop" data-lenis-prevent onClick={onClose}>
      <div
        className={`modal neu-card overlay-surface ${wide ? 'modal--wide' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
      >
        <NeuButton
          iconOnly
          size="small"
          className="modal__close"
          aria-label="Close"
          onClick={onClose}
        >
          <Icon name="x" size={18} />
        </NeuButton>
        {children}
      </div>
    </div>,
    document.body,
  );
}
