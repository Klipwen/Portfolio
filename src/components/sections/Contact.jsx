import Icon from '../common/Icon';
import NeuButton from '../common/NeuButton';
import NeuCard from '../common/NeuCard';
import useCopyToClipboard from '../../hooks/useCopyToClipboard';
import { profile } from '../../data/siteData';
import './Contact.css';

export default function Contact() {
  const [emailCopied, copyEmail] = useCopyToClipboard();

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <NeuCard float className="contact">
          <div className="contact__message">
            <p className="eyebrow">Get in touch</p>
            <h2 className="contact__title" id="contact-title">
              Have a project in mind, or looking for an engineer to join your team?
            </h2>
            <p className="contact__text">
              I&apos;m always happy to talk about new ideas, internships and opportunities. Say hello
              and I&apos;ll get back to you.
            </p>

            <div className="contact__actions">
              <NeuButton variant="primary" href={`mailto:${profile.email}`} icon="arrow-right">
                Say Hello
              </NeuButton>
              <NeuButton
                variant="well"
                icon={emailCopied ? 'check' : 'copy'}
                iconPosition="left"
                pressed={emailCopied}
                onClick={() => copyEmail(profile.email)}
                aria-live="polite"
              >
                {emailCopied ? 'Copied to clipboard!' : 'Copy email'}
              </NeuButton>
            </div>
          </div>

          <ul className="contact__details">
            <li>
              <a className="contact__row" href={`mailto:${profile.email}`}>
                <span className="contact__icon neu-well">
                  <Icon name="mail" size={18} />
                </span>
                <span>{profile.email}</span>
              </a>
            </li>
            <li>
              <a className="contact__row" href={profile.github} target="_blank" rel="noreferrer">
                <span className="contact__icon neu-well">
                  <Icon name="github" size={18} />
                </span>
                <span>github.com/klipwen</span>
              </a>
            </li>
            <li>
              <a className="contact__row" href={profile.linkedin} target="_blank" rel="noreferrer">
                <span className="contact__icon neu-well">
                  <Icon name="linkedin" size={18} />
                </span>
                <span>linkedin.com/in/caliph-juen</span>
              </a>
            </li>
            <li>
              <p className="contact__row">
                <span className="contact__icon neu-well">
                  <Icon name="pin" size={18} />
                </span>
                <span>{profile.location}</span>
              </p>
            </li>
          </ul>
        </NeuCard>
      </div>
    </section>
  );
}
