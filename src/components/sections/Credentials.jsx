import Icon from '../common/Icon';
import ImagePlaceholder from '../common/ImagePlaceholder';
import SectionHeading from '../common/SectionHeading';
import {
  featuredCredentials,
  otherCredentials,
  credentialsTotal,
  otherCredentialsCount,
} from '../../data/credentialsData';
import { getCredentialImage } from '../../utils/assetLoader';
import './Credentials.css';

export default function Credentials() {
  return (
    <section className="section" id="credentials" aria-labelledby="credentials-title">
      <div className="container">
        <div className="credentials__top">
          <SectionHeading
            id="credentials-title"
            eyebrow="Credentials"
            title="Certificates I've earned"
            subtitle="Cloud, security, AI, data and networking."
          />
          <p className="credentials__count">
            <Icon name="badge" size={16} />
            <span>{credentialsTotal} earned</span>
          </p>
        </div>

        {/* Split layout: 5 priority cards on the left, grouped list on the right */}
        <div className="credentials__layout">
          <ul className="credentials__featured" aria-label="Featured certificates">
            {featuredCredentials.map((item, index) => {
              const image = getCredentialImage(item.imageKey);
              const isLead = index === 0;

              return (
                <li
                  key={item.id}
                  className={`credentials__featured-item${isLead ? ' credentials__featured-item--lead' : ''}`}
                >
                  <article className={`cred-card${isLead ? ' cred-card--lead' : ''}`}>
                    <div className="cred-card__media">
                      {image ? (
                        <img
                          className="cred-card__img"
                          src={image}
                          alt={`${item.title} certificate`}
                          loading="lazy"
                        />
                      ) : (
                        <ImagePlaceholder
                          className="cred-card__placeholder"
                          icon="badge"
                          label="Certificate"
                        />
                      )}
                    </div>

                    <div className="cred-card__body">
                      {isLead && (
                        <p className="cred-card__eyebrow">Featured · {item.category}</p>
                      )}

                      <h3 className="cred-card__title">
                        {image ? (
                          <a
                            className="cred-card__link"
                            href={image}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`View ${item.title} certificate`}
                          >
                            {item.title}
                          </a>
                        ) : (
                          item.title
                        )}
                      </h3>

                      <p className="cred-card__meta">
                        <span className="cred-card__issuer">{item.issuer}</span>
                        <span className="cred-card__date">{item.date}</span>
                      </p>

                      {isLead && image && (
                        <span className="cred-card__cue" aria-hidden="true">
                          View certificate
                          <Icon name="arrow-up-right" size={14} />
                        </span>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>

          <aside className="credentials__more" aria-labelledby="more-credentials-title">
            <div className="credentials__more-head">
              <h3 id="more-credentials-title" className="credentials__more-title">
                More credentials
              </h3>
              <span className="credentials__more-count">{otherCredentialsCount} more</span>
            </div>

            <div className="credentials__groups">
              {otherCredentials.map((group) => (
                <section key={group.category} className="cred-group" aria-label={group.category}>
                  <h4 className="cred-group__title">{group.category}</h4>
                  <ul className="cred-group__list">
                    {group.items.map((item) => (
                      <li key={item.title} className="cred-row">
                        <span className="cred-row__icon" aria-hidden="true">
                          <Icon name="badge" size={15} />
                        </span>
                        <div className="cred-row__text">
                          <p className="cred-row__title">{item.title}</p>
                          <p className="cred-row__issuer">{item.issuer}</p>
                        </div>
                        <span className="cred-row__date">{item.date}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
