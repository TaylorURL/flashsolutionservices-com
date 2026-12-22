/** A strip of blue tape with words on it. `tilt` is in degrees; other props go to the element. */
export default function TapeStrip({
  as = 'span',
  tilt = -2,
  className = '',
  style,
  children,
  ...rest
}) {
  const Tag = as;
  return (
    <Tag className={`tape ${className}`} style={{ '--tilt': `${tilt}deg`, ...style }} {...rest}>
      {children}
    </Tag>
  );
}
