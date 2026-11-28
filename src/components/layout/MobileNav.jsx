import Icon from '../common/Icon';
import { navLinks } from '../../data/siteData';
import './MobileNav.css';

export default function MobileNav({ activeId, onSelect }) {
  const activeIndex = Math.max(
    0,
    navLinks.findIndex((link) => link.id === activeId),
  );

  const handleTabClick = (e, linkId) => {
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
    <nav className="mobile-nav" aria-label="Mobile Bottom Navigation">
      <div className="mobile-nav__bar neu-card">
        {/* Extracted Elevated Indicator Pill that glides smoothly across the active tab */}
        <div
          className="mobile-nav__indicator-track"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
          aria-hidden="true"
        >
          <div className="mobile-nav__pill neu-card" />
        </div>

        {/* 5 Tab Slots */}
        <ul className="mobile-nav__items">
          {navLinks.map((link) => {
            const isActive = link.id === activeId;
            return (
              <li key={link.id} className="mobile-nav__item">
                <a
                  href={`#${link.id}`}
                  className={`mobile-nav__link ${isActive ? 'is-active' : ''}`}
                  onClick={(e) => handleTabClick(e, link.id)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <div className="mobile-nav__icon-wrap">
                    <Icon name={link.icon} size={19} strokeWidth={isActive ? 2.2 : 1.8} />
                  </div>
                  <span className="mobile-nav__label">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
