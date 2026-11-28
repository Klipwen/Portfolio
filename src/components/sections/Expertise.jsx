import Icon from '../common/Icon';
import ImagePlaceholder from '../common/ImagePlaceholder';
import SectionHeading from '../common/SectionHeading';
import { expertise } from '../../data/siteData';
import { getExpertiseImage } from '../../utils/assetLoader';
import './Expertise.css';

export default function Expertise({ onExplore }) {
  return (
    <section className="section" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <SectionHeading
          id="expertise-title"
          eyebrow="My expertise"
          title="What I do"
          subtitle="Core domains across web engineering, mobile development, and UI/UX design."
        />

        <ul className="expertise">
          {expertise.map((item, index) => {
            const image = getExpertiseImage(item.id);

            return (
              <li key={item.id} className="expertise__row">
                <div className="expertise__media">
                  {image ? (
                    <img src={image} alt={`${item.title} preview`} loading="lazy" />
                  ) : (
                    <ImagePlaceholder
                      className="expertise__placeholder"
                      icon={item.icon || 'image'}
                      label=""
                    />
                  )}
                </div>

                <div className="expertise__content">
                  <p className="expertise__meta">
                    <span className="expertise__index">0{index + 1}</span>
                    <span>{item.filter}</span>
                  </p>
                  <h3 className="expertise__title">{item.title}</h3>
                  <p className="expertise__text">{item.description}</p>
                  <p className="expertise__stack">{item.stack.join(' · ')}</p>
                </div>

                {onExplore && (
                  <button
                    type="button"
                    className="expertise__action"
                    onClick={() => onExplore(item.filter)}
                    aria-label={`View ${item.title} projects`}
                  >
                    <Icon name="arrow-up-right" size={18} />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
