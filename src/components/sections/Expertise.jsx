import Icon from '../common/Icon';
import SectionHeading from '../common/SectionHeading';
import { expertise } from '../../data/siteData';
import { getExpertiseImage } from '../../utils/assetLoader';
import './Expertise.css';

export default function Expertise({ onExplore }) {
  return (
    <section className="section" id="expertise" aria-labelledby="expertise-title">
      <div className="container">
        <div className="expertise__head">
          <SectionHeading
            id="expertise-title"
            eyebrow="My expertise"
            title="What I do"
            subtitle="Core domains across web, mobile, UI/UX and backend — select any to jump to related work."
          />
        </div>

        <ul className="expertise__grid">
          {expertise.map((item, index) => {
            const image = getExpertiseImage(item.id);
            const Tag = onExplore ? 'button' : 'div';
            const interactiveProps = onExplore
              ? {
                  type: 'button',
                  onClick: () => onExplore(item.filter),
                  'aria-label': `Explore ${item.title} projects`,
                }
              : {};

            return (
              <li key={item.id} className="expertise__cell">
                <Tag className="expertise__item" {...interactiveProps}>
                  <span className="expertise__icon" aria-hidden="true">
                    {image ? (
                      <img src={image} alt="" loading="lazy" />
                    ) : (
                      <Icon name={item.icon || 'layers'} size={18} />
                    )}
                  </span>

                  <span className="expertise__body">
                    <span className="expertise__top-row">
                      <span className="expertise__title">{item.title}</span>
                      <span className="expertise__index">0{index + 1}</span>
                    </span>
                    <span className="expertise__text">{item.description}</span>
                    <span className="expertise__stack">{item.stack.join(' · ')}</span>
                  </span>

                  {onExplore && (
                    <span className="expertise__arrow" aria-hidden="true">
                      <Icon name="arrow-up-right" size={16} />
                    </span>
                  )}
                </Tag>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
