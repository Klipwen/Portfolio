import Icon from '../common/Icon';

/**
 * ExpertiseMockup
 * Renders an authentic, sleek, tactile UI preview for each domain.
 * Acts as a stunning architectural placeholder that looks finished and high-end,
 * until the user places custom screenshots into src/assets/expertise/.
 */
export default function ExpertiseMockup({ domainId }) {
  switch (domainId) {
    case 'web':
      return (
        <div className="mockup mockup--web" aria-hidden="true">
          <div className="mockup__bar">
            <div className="mockup__dots">
              <span className="mockup__dot" />
              <span className="mockup__dot" />
              <span className="mockup__dot" />
            </div>
            <div className="mockup__pill">gee.dev / full-stack</div>
          </div>
          <div className="mockup__canvas">
            <div className="mockup__wire-row">
              <span className="mockup__chip neu-pill">React + Vite</span>
              <span className="mockup__chip neu-pill">Spring Boot</span>
            </div>
            <div className="mockup__wire-card neu-card">
              <div className="mockup__wire-title" />
              <div className="mockup__wire-line" />
              <div className="mockup__wire-line mockup__wire-line--short" />
            </div>
          </div>
        </div>
      );

    case 'mobile':
      return (
        <div className="mockup mockup--mobile" aria-hidden="true">
          <div className="mockup__phone-notch">
            <span className="mockup__speaker" />
          </div>
          <div className="mockup__canvas mockup__canvas--mobile">
            <div className="mockup__phone-header">
              <Icon name="smartphone" size={16} />
              <span>Presyohan POS</span>
            </div>
            <div className="mockup__scan-well neu-well">
              <Icon name="tag" size={18} />
              <span>Tap to Scan Barcode</span>
            </div>
            <div className="mockup__wire-row">
              <span className="mockup__chip neu-pill">Kotlin Compose</span>
              <span className="mockup__chip neu-pill">Play Store</span>
            </div>
          </div>
        </div>
      );

    case 'uiux':
      return (
        <div className="mockup mockup--uiux" aria-hidden="true">
          <div className="mockup__bar">
            <span className="mockup__pill">Design System Lab</span>
            <div className="mockup__swatches">
              <span className="mockup__swatch mockup__swatch--cream" />
              <span className="mockup__swatch mockup__swatch--sand" />
              <span className="mockup__swatch mockup__swatch--sage" />
              <span className="mockup__swatch mockup__swatch--slate" />
            </div>
          </div>
          <div className="mockup__canvas mockup__canvas--uiux">
            <div className="mockup__tactile-btn neu-card">
              <Icon name="palette" size={16} />
              <span>Tactile Neumorphism</span>
            </div>
            <div className="mockup__ruler-guides">
              <span className="mockup__guide-h" />
              <span className="mockup__guide-v" />
            </div>
          </div>
        </div>
      );

    case 'backend':
    default:
      return (
        <div className="mockup mockup--backend" aria-hidden="true">
          <div className="mockup__bar">
            <div className="mockup__status-badge">
              <span className="mockup__pulse-dot" />
              <span>Pipeline Active</span>
            </div>
            <span className="mockup__latency">24ms</span>
          </div>
          <div className="mockup__canvas mockup__canvas--backend">
            <div className="mockup__node-row">
              <div className="mockup__node neu-card">Client</div>
              <span className="mockup__node-connector">───►</span>
              <div className="mockup__node neu-card">REST API</div>
              <span className="mockup__node-connector">───►</span>
              <div className="mockup__node neu-card">DB</div>
            </div>
            <div className="mockup__ai-pill neu-well">
              <Icon name="cpu" size={14} />
              <span>Gemini 2.5 API & Supabase</span>
            </div>
          </div>
        </div>
      );
  }
}
