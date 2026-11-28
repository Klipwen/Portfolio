import Icon from '../common/Icon';
import NeuButton from '../common/NeuButton';
import StatsBar from '../layout/StatsBar';
import useCopyToClipboard from '../../hooks/useCopyToClipboard';
import { getPortrait } from '../../utils/assetLoader';
import { profile } from '../../data/siteData';
import './Hero.css';

const portrait = getPortrait();

export default function Hero({ onPreviewResume }) {
  const [emailCopied, copyEmail] = useCopyToClipboard();

  return (
    <section className="hero" id="home">
      <div className="container hero__container">
        <div className="hero__grid">
          {/* Left Column: Clean Editorial Typography & Actions */}
          <div className="hero__content">
            <p className="hero__status">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>Available for Developer Roles &amp; Internships</span>
            </p>

            <h1 className="hero__title">
              <span className="hero__title-primary">Full-Stack Developer</span>
              <span className="hero__title-secondary">&amp; UI/UX Designer.</span>
            </h1>

            <p className="hero__bio">
              I&apos;m an IT student and full-stack engineer based in Cebu. I build real,
              reliable products—from Android apps deployed on Google Play to scalable web
              platforms with thoughtful, tactile interfaces.
            </p>

            {/* Primary Actions */}
            <div className="hero__actions">
              <NeuButton variant="primary" href="#work" icon="arrow-right">
                Explore Work
              </NeuButton>
              <NeuButton
                variant="default"
                href={profile.resumeUrl}
                download
                icon="download"
                iconPosition="left"
              >
                Download CV
              </NeuButton>
            </div>

            {/* Quiet Inline Utility Row */}
            <div className="hero__utils">
              <button
                type="button"
                className={`hero__util-btn${emailCopied ? ' is-active' : ''}`}
                onClick={() => copyEmail(profile.email)}
                aria-label="Copy email address"
              >
                <Icon name={emailCopied ? 'check' : 'copy'} size={15} />
                <span>{emailCopied ? 'Email copied' : 'Copy email'}</span>
              </button>

              <span className="hero__util-sep" aria-hidden="true" />

              <button
                type="button"
                className="hero__util-btn"
                onClick={onPreviewResume}
                aria-label="Preview resume"
              >
                <Icon name="eye" size={15} />
                <span>Preview CV</span>
              </button>

              <span className="hero__util-sep" aria-hidden="true" />

              <div className="hero__socials">
                <a
                  className="hero__social"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                >
                  <Icon name="github" size={16} />
                </a>
                <a
                  className="hero__social"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <Icon name="linkedin" size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Editorial Portrait Card (No Floating Pills) */}
          <div className="hero__visual">
            <figure className="hero__card neu-card">
              <div className="hero__frame">
                {portrait ? (
                  <img src={portrait} alt={`Portrait of ${profile.name}`} />
                ) : (
                  <span className="hero__monogram" aria-hidden="true">
                    GCJ
                  </span>
                )}
              </div>

              <figcaption className="hero__caption">
                <span className="hero__caption-name">{profile.name}</span>
                <span className="hero__caption-loc">
                  <Icon name="pin" size={13} />
                  <span>Cebu City, PH</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Above-The-Fold Highlights Deck */}
        <div className="hero__stats">
          <StatsBar />
        </div>
      </div>
    </section>
  );
}
