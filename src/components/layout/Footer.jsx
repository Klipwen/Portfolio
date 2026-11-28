import Icon from '../common/Icon';
import { profile } from '../../data/siteData';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__text">
          &copy; {year} {profile.name}. Built with React and a lot of soft shadows.
        </p>
        <ul className="footer__links">
          <li>
            <a className="neu-button neu-button--icon neu-button--small" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Icon name="github" size={18} />
            </a>
          </li>
          <li>
            <a className="neu-button neu-button--icon neu-button--small" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" size={18} />
            </a>
          </li>
          <li>
            <a className="neu-button neu-button--icon neu-button--small" href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" size={18} />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
