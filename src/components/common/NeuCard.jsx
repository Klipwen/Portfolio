// Raised neumorphic surface. Use `as` to change the element, `float` for the highest elevation,
// and `interactive` for a lift effect on hover.
export default function NeuCard({
  as: Tag = 'div',
  float = false,
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const classes = [
    'neu-card',
    float && 'neu-card--float',
    interactive && 'neu-card--interactive',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
