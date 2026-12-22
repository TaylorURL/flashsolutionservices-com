import '../../styles/House.css';

/** Places a figure by the ground under it. Its svg needs the class `house-art`, which holds the ink line. */
export default function Figure({ x = 0, y = 0, scale = 1, flip = false, children }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>{children}</g>
  );
}
