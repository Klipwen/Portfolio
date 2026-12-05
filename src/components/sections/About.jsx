import Icon from '../common/Icon';
import SectionHeading from '../common/SectionHeading';
import { aboutFacts } from '../../data/siteData';
import './About.css';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container">
        <div className="about__grid">
          {/* Left Column: Concise Human Background */}
          <div className="about__story">
            <SectionHeading id="about-title" eyebrow="About me" title="A bit about me" />

            <div className="about__copy">
              <p>
                I&apos;m a BS Information Technology student at Cebu Institute of Technology –
                University who enjoys taking ideas from early Figma wireframes all the way to live
                deployments. Whether it&apos;s shipping a retail POS app to Google Play or building
                full-stack web tools with React, Spring Boot and SQL, I care about clean code and
                interfaces that feel natural to use.
              </p>
              <p>
                Beyond coding, I&apos;ve stepped into project management, business analysis and QA
                testing on team builds—helping turn messy requirements into clear specs, reliable
                test cases and smooth sprint handoffs.
              </p>
            </div>
          </div>

          {/* Right Column: Clean Flat Editorial Details */}
          <ul className="about__facts" aria-label="Quick details">
            {aboutFacts.map((fact) => (
              <li key={fact.label} className="about__fact">
                <p className="about__fact-label">
                  <Icon name={fact.icon} size={14} />
                  <span>{fact.label}</span>
                </p>
                <p className="about__fact-value">{fact.value}</p>
                <p className="about__fact-detail">{fact.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
