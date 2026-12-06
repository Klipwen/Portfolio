import { useRef, useState } from 'react';
import Icon from '../common/Icon';
import NeuButton from '../common/NeuButton';
import NeuCard from '../common/NeuCard';
import useCopyToClipboard from '../../hooks/useCopyToClipboard';
import { profile } from '../../data/siteData';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const nextErrors = {};

  if (!values.name.trim()) {
    nextErrors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    nextErrors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    nextErrors.email = 'Please enter a valid email address.';
  }

  if (!values.message.trim()) {
    nextErrors.message = 'Please write a short message.';
  }

  return nextErrors;
}

export default function Contact() {
  const [emailCopied, copyEmail] = useCopyToClipboard();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [successAlert, setSuccessAlert] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSuccessAlert(null);

      if (validationErrors.name) nameRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    const senderName = formData.name.trim();
    setErrors({});
    setFormData(INITIAL_FORM);
    setSuccessAlert({
      name: senderName,
    });
  };

  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <NeuCard float className="contact">
          <div className="contact__info">
            <div className="contact__message">
              <p className="eyebrow">Get in touch</p>
              <h2 className="contact__title" id="contact-title">
                Have a project in mind, or looking for an engineer to join your team?
              </h2>
              <p className="contact__text">
                I&apos;m always happy to talk about new ideas, internships and opportunities. Send a
                message using the form or reach out directly.
              </p>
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

            <div className="contact__actions">
              <NeuButton
                variant="well"
                size="small"
                icon={emailCopied ? 'check' : 'copy'}
                iconPosition="left"
                pressed={emailCopied}
                onClick={() => copyEmail(profile.email)}
                aria-live="polite"
              >
                {emailCopied ? 'Copied to clipboard!' : 'Copy email'}
              </NeuButton>
              <NeuButton
                variant="default"
                size="small"
                href={`mailto:${profile.email}`}
                icon="arrow-up-right"
              >
                Email directly
              </NeuButton>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            {successAlert && (
              <div className="contact__alert" role="alert" aria-live="polite">
                <span className="contact__alert-icon" aria-hidden="true">
                  <Icon name="check" size={16} strokeWidth={2.5} />
                </span>
                <div className="contact__alert-body">
                  <p className="contact__alert-title">Message sent successfully!</p>
                  <p className="contact__alert-text">
                    Thanks for reaching out, {successAlert.name}. I&apos;ve received your message
                    and will get back to you soon.
                  </p>
                </div>
                <button
                  type="button"
                  className="contact__alert-close"
                  onClick={() => setSuccessAlert(null)}
                  aria-label="Dismiss success alert"
                >
                  <Icon name="x" size={16} />
                </button>
              </div>
            )}

            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-name">
                Name
              </label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={`contact__input${errors.name ? ' is-invalid' : ''}`}
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name && (
                <p className="contact__error" id="contact-name-error">
                  <Icon name="alert" size={14} />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-email">
                Email
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={`contact__input${errors.email ? ' is-invalid' : ''}`}
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email && (
                <p className="contact__error" id="contact-email-error">
                  <Icon name="alert" size={14} />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>

            <div className="contact__field">
              <label className="contact__label" htmlFor="contact-message">
                Message
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Tell me about the internship, role, or project you have in mind..."
                className={`contact__input contact__textarea${errors.message ? ' is-invalid' : ''}`}
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message && (
                <p className="contact__error" id="contact-message-error">
                  <Icon name="alert" size={14} />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <div className="contact__form-footer">
              <NeuButton
                type="submit"
                variant="primary"
                icon="send"
                className="contact__submit"
              >
                Send Message
              </NeuButton>
            </div>
          </form>
        </NeuCard>
      </div>
    </section>
  );
}
