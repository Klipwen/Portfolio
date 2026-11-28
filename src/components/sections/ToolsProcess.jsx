import NeuCard from '../common/NeuCard';
import NeuWell from '../common/NeuWell';
import SectionHeading from '../common/SectionHeading';
import { tools } from '../../data/toolsData';
import { getToolLogo } from '../../utils/assetLoader';
import './ToolsProcess.css';

export default function ToolsProcess() {
  return (
    <section className="section" id="tools" aria-labelledby="tools-title">
      <div className="container">
        <div className="tech-stack__header">
          <SectionHeading
            id="tools-title"
            eyebrow="Stack & Technologies"
            title="My Tech Stack"
            subtitle="The languages, frameworks, and developer tools I use to bring ideas to life."
          />
        </div>

        {/* Modern, Symmetric Responsive Tech Stack Grid */}
        <ul className="tech-stack__grid" role="list">
          {tools.map((tool) => {
            const logo = getToolLogo(tool.logoKey);
            return (
              <li key={tool.logoKey} className="tech-stack__item">
                <NeuCard as="div" interactive className="tech-card">
                  {/* Tactile Icon Cradle */}
                  <NeuWell className="tech-card__icon-cradle">
                    {logo ? (
                      <img
                        src={logo}
                        alt={`${tool.label} logo`}
                        loading="lazy"
                        className="tech-card__logo"
                      />
                    ) : (
                      <span className="tech-card__fallback" aria-hidden="true">
                        {tool.label.charAt(0)}
                      </span>
                    )}
                  </NeuWell>

                  {/* Tool Label */}
                  <span className="tech-card__name">{tool.label}</span>
                </NeuCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
