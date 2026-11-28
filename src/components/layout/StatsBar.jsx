import Icon from '../common/Icon';
import { metrics } from '../../data/siteData';
import './StatsBar.css';

export default function StatsBar() {
  return (
    <ul className="stats__bar neu-card" aria-label="Highlights">
      {metrics.map((metric) => (
        <li className="stats__item" key={metric.value}>
          <span className="stats__icon" aria-hidden="true">
            <Icon name={metric.icon} size={20} />
          </span>
          <div className="stats__text">
            <p className="stats__value">{metric.value}</p>
            <p className="stats__label">{metric.label}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
