// Recessed (inset) surface, used for icon wells, tool keycaps and image previews.
export default function NeuWell({ as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`neu-well ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
