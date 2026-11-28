import { useEffect, useRef, useState, useCallback } from 'react';
import NeuButton from '../common/NeuButton';
import { navLinks, profile } from '../../data/siteData';
import './Navbar.css';

export default function Navbar({ activeId, onSelect }) {
  const listRef = useRef(null);
  const linksRef = useRef({});
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, ready: false });

  // Accurately measure the active link's position and width relative to the links container
  const updateIndicator = useCallback(() => {
    const activeEl = linksRef.current[activeId];
    const container = listRef.current;
    if (!activeEl || !container) return;

    const elRect = activeEl.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const left = elRect.left - containerRect.left;
    const width = elRect.width;

    setIndicatorStyle({
      left,
      width,
      ready: true,
    });
  }, [activeId]);

  useEffect(() => {
    updateIndicator();
    const timer = setTimeout(updateIndicator, 60);
    window.addEventListener('resize', updateIndicator);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateIndicator);
    };
  }, [updateIndicator]);

  const handleNavClick = (e, linkId) => {
    e.preventDefault();
    if (onSelect) onSelect(linkId);

    const target = document.getElementById(linkId);
    if (target) {
      const navOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="navbar">
      <div className="container">
        <nav className="navbar__bar neu-card" aria-label="Main navigation">
          {/* Logo Monogram */}
          <a
            className="navbar__logo neu-well"
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label={`${profile.name} - Home`}
          >
            {profile.monogram}
          </a>

          {/* Desktop Navigation Links with Smooth Sliding Highlight */}
          <ul className="navbar__links" ref={listRef}>
            {/* Smooth gliding active indicator pill */}
            <li
              className={`navbar__indicator ${indicatorStyle.ready ? 'is-ready' : ''}`}
              style={{
                transform: `translateX(${indicatorStyle.left}px)`,
                width: `${indicatorStyle.width}px`,
              }}
              aria-hidden="true"
            />

            {navLinks.map((link) => {
              const isActive = link.id === activeId;
              return (
                <li
                  key={link.id}
                  className="navbar__item"
                  ref={(el) => (linksRef.current[link.id] = el)}
                >
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link ${isActive ? 'is-active' : ''}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Action CTA */}
          <div className="navbar__actions">
            <NeuButton
              className="navbar__cta"
              variant="primary"
              size="small"
              href="#contact"
              icon="arrow-up-right"
              onClick={(e) => handleNavClick(e, 'contact')}
            >
              Let&apos;s Talk
            </NeuButton>
          </div>
        </nav>
      </div>
    </header>
  );
}
