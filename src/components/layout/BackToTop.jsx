import { useEffect, useState } from 'react';
import NeuButton from '../common/NeuButton';
import Icon from '../common/Icon';
import { smoothScrollTo } from '../../hooks/useSmoothScroll';
import './BackToTop.css';

// Floating circular button that appears after scrolling down a little.
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <NeuButton
      iconOnly
      className={`back-to-top ${visible ? 'is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      onClick={() => smoothScrollTo(0, 0)}
    >
      <Icon name="arrow-up" size={20} />
    </NeuButton>
  );
}
