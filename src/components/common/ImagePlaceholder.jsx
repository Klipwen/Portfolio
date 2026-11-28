import Icon from './Icon';
import NeuWell from './NeuWell';
import './ImagePlaceholder.css';

// Shown wherever a real image has not been added yet.
export default function ImagePlaceholder({ label = 'Preview coming soon', icon = 'image', className = '' }) {
  return (
    <NeuWell className={`image-placeholder ${className}`.trim()}>
      <Icon name={icon} size={28} />
      <span>{label}</span>
    </NeuWell>
  );
}
