import Icon from './Icon';

// Raised button that sinks in when pressed.
// Renders an <a> when `href` is given, otherwise a <button>.
// variant: 'default' | 'primary' | 'well'      size: 'default' | 'small'
export default function NeuButton({
  children,
  variant = 'default',
  size = 'default',
  icon,
  iconPosition = 'right',
  iconOnly = false,
  active = false,
  pressed = false,
  href,
  className = '',
  ...rest
}) {
  const classes = [
    'neu-button',
    variant !== 'default' && `neu-button--${variant}`,
    size === 'small' && 'neu-button--small',
    iconOnly && 'neu-button--icon',
    active && 'is-active',
    pressed && 'is-pressed',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' && <Icon name={icon} size={18} />}
      {children}
      {icon && iconPosition === 'right' && <Icon name={icon} size={18} />}
    </>
  );

  if (href) {
    return (
      <a className={classes} href={href} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
