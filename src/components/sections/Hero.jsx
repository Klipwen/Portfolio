import { useState } from 'react';
import Icon from '../common/Icon';
import NeuButton from '../common/NeuButton';
import StatsBar from '../layout/StatsBar';
import useCopyToClipboard from '../../hooks/useCopyToClipboard';
import { getPortrait } from '../../utils/assetLoader';
import { profile } from '../../data/siteData';
import presyohanScreen from '../../assets/projects/presyohan-screen.webp';
import chibiAvatar from '../../assets/personal/avatar-chibi.png';
import './Hero.css';

const portrait = getPortrait();
const PRESYOHAN_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.presyohan.app';

export default function Hero({ onPreviewResume }) {
  const [emailCopied, copyEmail] = useCopyToClipboard();
  const [isFlipped, setIsFlipped] = useState(false);

  const handleTouchFlip = (event) => {
    if (event.target.closest('a, button')) return;
    setIsFlipped((prev) => !prev);
  };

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

          {/* Right Column: Hanging Flippable ID Card (Front: Portrait | Back: Presyohan) */}
          <div className="hero__visual">
            <div className="hero__hanger">
              <div
                className={`hero__badge-wrap${isFlipped ? ' is-flipped' : ''}`}
                onClick={handleTouchFlip}
                onMouseLeave={() => setIsFlipped(false)}
              >
                {/* V-Shaped Lanyard Sling extending all the way up behind the navbar */}
                <svg
                  className="hero__sling"
                  viewBox="0 0 360 280"
                  preserveAspectRatio="xMidYMax meet"
                  fill="none"
                  aria-hidden="true"
                >
                  {/* Soft ambient shadow behind straps */}
                  <path
                    d="M28 0 L180 280 L332 0"
                    stroke="rgba(65, 90, 119, 0.14)"
                    strokeWidth="9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    transform="translate(3, 5)"
                  />
                  {/* Main slate lanyard straps */}
                  <path
                    d="M28 0 L180 280 L332 0"
                    stroke="#415a77"
                    strokeWidth="6.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Subtle stitched texture along strap center */}
                  <path
                    d="M30 4 L180 280 L330 4"
                    stroke="rgba(244, 241, 222, 0.28)"
                    strokeWidth="1.25"
                    strokeDasharray="4 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                {/* Fastener pin capping the strap apex right at the swing pivot */}
                <span className="hero__pin" aria-hidden="true" />

                {/* Pendulum layer: swings gently at rest, straightens & holds still on hover */}
                <div className="hero__pendulum">
                  {/* 3D Flipper layer: rotates 180deg on hover or tap */}
                  <div className="hero__flipper">
                    {/* FRONT: Portrait ID Card */}
                    <figure className="hero__card hero__face hero__face--front neu-card">
                      <span className="hero__eyelet" aria-hidden="true" />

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

                    {/* BACK: Presyohan App Showcase */}
                    <div className="hero__card hero__face hero__face--back neu-card">
                      <span className="hero__eyelet" aria-hidden="true" />

                      <div className="hero__back-content">
                        <div className="hero__back-bar">
                          <span className="hero__back-kicker">My Featured App</span>
                          <span className="hero__back-status">
                            <span className="hero__status-dot" aria-hidden="true" />
                            <span>Live</span>
                          </span>
                        </div>

                        <div className="hero__back-main">
                          <div className="hero__back-phone">
                            <img src={presyohanScreen} alt="Presyohan Android app screen" />
                          </div>

                          <div className="hero__back-brand">
                            <h2 className="hero__back-title">Presyohan</h2>
                            <p className="hero__back-sub">
                              Retail POS &amp; AI price tracker built and shipped on Android.
                            </p>
                            <div className="hero__back-creator">
                              <span className="hero__back-avatar">
                                <img src={chibiAvatar} alt="GCJ avatar" />
                              </span>
                              <span className="hero__back-by">
                                by <strong>Gee Caliph Juen</strong>
                              </span>
                            </div>
                          </div>
                        </div>

                        <ul className="hero__back-stats" aria-label="Presyohan app stats">
                          <li className="hero__back-stat">
                            <span className="hero__back-num">50+</span>
                            <span className="hero__back-label">Users</span>
                          </li>
                          <li className="hero__back-stat">
                            <span className="hero__back-num">34</span>
                            <span className="hero__back-label">Stores</span>
                          </li>
                          <li className="hero__back-stat">
                            <span className="hero__back-num hero__back-num--rating">
                              4.9
                              <Icon name="star" size={13} />
                            </span>
                            <span className="hero__back-label">Rating</span>
                          </li>
                        </ul>

                        <div className="hero__back-actions">
                          <NeuButton
                            size="small"
                            variant="primary"
                            href={PRESYOHAN_PLAY_URL}
                            target="_blank"
                            rel="noreferrer"
                            icon="arrow-up-right"
                            className="hero__back-btn"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Google Play Store
                          </NeuButton>

                          <NeuButton
                            size="small"
                            variant="default"
                            href="#work"
                            icon="arrow-right"
                            className="hero__back-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsFlipped(false);
                            }}
                          >
                            See other projects
                          </NeuButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
