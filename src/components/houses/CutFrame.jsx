const WIDTH = 430;
const JOISTS = Array.from({ length: 12 }, (_, index) => 10 + index * 36.4);

function wall(x, width) {
  return (
    <g key={x}>
      <path className="f-trim" d={`M${x} -4h${width}V220h${-width}Z`} />
      <path className="f-lumber thin" d={`M${x + 3} -4h${width - 6}V220h${6 - width}Z`} />
      <path className="thin" d={`M${x + 3} 7h${width - 6}M${x + 3} 213h${width - 6}`} />
    </g>
  );
}

/** The sawn edge of the house around a room: studs in the walls, joist ends in the floor. */
export default function CutFrame({ partition, foundation = false }) {
  return (
    <g>
      {foundation && <path className="f-stone" d={`M0 244H${WIDTH}V260H0Z`} />}
      {wall(0, 12)}
      {wall(WIDTH - 12, 12)}
      {partition && wall(partition, 10)}
      <path className="f-cavity" d={`M0 220H${WIDTH}V244H0Z`} />
      {JOISTS.map((x) => (
        <path
          key={x}
          className="f-lumber thin"
          d={`M${x} 225h11v14h-11ZM${x} 225l11 14M${x + 11} 225l-11 14`}
        />
      ))}
      <path className="f-oak" d={`M0 220H${WIDTH}V225H0Z`} />
      <path className="f-trim" d={`M0 239H${WIDTH}V244H0Z`} />
    </g>
  );
}
