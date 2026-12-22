const WIDTH = 430;
// Neighboring rooms sit 418 apart, so this spacing carries on from one room into the next.
const JOISTS = Array.from({ length: 12 }, (_, index) => 13 + (index * 418) / 12);

function wall(x, width) {
  return (
    <g key={x}>
      <path className="f-trim" d={`M${x} -4h${width}V220h${-width}Z`} />
      <path className="f-lumber thin" d={`M${x + 3} -4h${width - 6}V220h${6 - width}Z`} />
      <path className="thin" d={`M${x + 3} 7h${width - 6}M${x + 3} 213h${width - 6}`} />
    </g>
  );
}

/**
 * The sawn edge of the house around a room: studs in the walls, joist ends in the floor.
 * `joined` rooms continue the floor of the room on their left, so that end is drawn only when they stand alone.
 */
export default function CutFrame({ partition, foundation = false, joined = false }) {
  const bottom = foundation ? 260 : 244;
  return (
    <g>
      {foundation && <path className="f-stone bare" d={`M0 244H${WIDTH}V260H0Z`} />}
      {wall(0, 12)}
      {wall(WIDTH - 12, 12)}
      {partition && wall(partition, 10)}
      <path className="f-cavity bare" d={`M0 220H${WIDTH}V244H0Z`} />
      {JOISTS.map((x) => (
        <path
          key={x}
          className="f-lumber thin"
          d={`M${x} 225h11v14h-11ZM${x} 225l11 14M${x + 11} 225l-11 14`}
        />
      ))}
      <path className="f-oak bare" d={`M0 220H${WIDTH}V225H0Z`} />
      <path className="f-trim bare" d={`M0 239H${WIDTH}V244H0Z`} />
      <path d={`M0 220H${WIDTH}M0 225H${WIDTH}M0 239H${WIDTH}M0 244H${WIDTH}`} />
      {foundation && <path d={`M0 260H${WIDTH}`} />}
      <path className={joined ? 'house-join' : undefined} d={`M0 220V${bottom}`} />
      <path d={`M${WIDTH} 220V${bottom}`} />
    </g>
  );
}
