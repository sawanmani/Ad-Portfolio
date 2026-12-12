// Place the scroll transform on the section wrapper so nested tilt and flip
// interactions keep their own coordinate system.
export default function Reveal({ as: Tag = 'div', children, className = '', delay = 0, style, ...rest }) {
  return (
    <Tag className={`depth-frame ${className}`.trim()}
      style={{ ...style, '--frame-offset': `${Math.min(delay, 0.24) * 12}%` }}
      {...rest}>
      {children}
    </Tag>
  );
}
