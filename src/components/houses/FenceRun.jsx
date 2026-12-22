/** A picket fence past both edges of the page, 64 units high from `y`. `name` keeps its pattern apart from another fence. */
export default function FenceRun({ name, y }) {
  const pattern = `pickets-${name}`;
  return (
    <>
      <defs>
        <pattern id={pattern} width="22" height="70" patternUnits="userSpaceOnUse" y={y}>
          <path className="f-trim" d="M-1 16H23V23H-1ZM-1 46H23V53H-1Z" />
          <path className="f-trim" d="M4 64V12L11 4L18 12V64Z" />
        </pattern>
      </defs>
      <rect className="bare" fill={`url(#${pattern})`} x="-3960" y={y} width="8800" height="68" />
    </>
  );
}
