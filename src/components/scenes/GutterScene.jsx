const SIDING = Array.from({ length: 13 }, (_, index) => `M112 ${206 + index * 28}H800`).join('');

const SHINGLES = [18, 46, 74, 102]
  .map(
    (y, row) =>
      `M0 ${y}H800` +
      Array.from({ length: 15 }, (_, index) => `M${index * 56 + (row % 2) * 28} ${y}v28`).join('')
  )
  .join('');

function Gutter({ from, to }) {
  return (
    <g>
      <path
        className="f-trim"
        d={`M${from} 142H${to}V166Q${to} 186 ${to - 16} 186H${from + 16}Q${from} 186 ${from} 166Z`}
      />
      <path className="thin" d={`M${from} 153H${to}`} />
      <path
        className="shade bare"
        d={`M${from + 4} 174H${to - 3}Q${to - 6} 185 ${to - 16} 185H${from + 16}Q${from + 6} 185 ${from + 4} 174Z`}
      />
    </g>
  );
}

function Shrub({ x, scale = 1 }) {
  return (
    <g transform={`translate(${x} 566) scale(${scale})`}>
      <path className="shade bare" d="M-84 0H104L84 12H-80Z" />
      <path
        className="f-leaf"
        d="M-78 2Q-108 -30 -70 -52Q-72 -92 -30 -90Q0 -118 30 -90Q72 -94 70 -54Q108 -34 78 2Z"
      />
      <path
        className="leaf-line"
        d="M-52 -30Q-40 -44 -26 -34M-20 -66Q-6 -80 8 -68M26 -40Q40 -54 54 -42M-10 -18Q4 -30 18 -20"
      />
    </g>
  );
}

function Wall() {
  return (
    <g>
      <path className="f-sky bare" d="M0 0H800V600H0Z" />
      <path
        className="f-trim bare"
        opacity="0.8"
        d="M-10 262Q-6 240 16 244Q30 220 54 236Q78 236 76 262Z"
      />
      <path
        className="f-leaf thin"
        d="M-10 566V430Q8 392 40 408Q66 380 88 420Q108 440 100 480V566Z"
      />
      <path className="f-linen" d="M96 130H806V566H96Z" />
      <path className="seam" d={SIDING} />
      <path className="shade bare" d="M96 178H800V214H96Z" />
      <path className="f-trim" d="M84 170H114V566H84Z" />
      <path className="f-stone" d="M84 540H806V566H84Z" />
      <path className="f-lawn bare" d="M0 562H800V600H0Z" />
      <path d="M0 562H800" />
      <path className="f-slate bare" d="M52 0H800V130H18Z" />
      <path className="seam-light" d={SHINGLES} />
      <path d="M56 -6L18 130" />
      <path className="bare f-sky" d="M0 0H54L17 130H0Z" />
      <path className="f-trim" d="M18 126H806V172H18Z" />
      <path className="seam" d="M22 162H800" />
    </g>
  );
}

function Window() {
  return (
    <g>
      <path className="shade bare" d="M334 286H654V506H334Z" />
      <path className="f-sage" d="M326 276H380V490H326ZM584 276H638V490H584Z" />
      <path
        className="thin"
        d="M334 286H372V376H334ZM334 390H372V480H334ZM592 286H630V376H592ZM592 390H630V480H592Z"
      />
      <path
        className="seam"
        d="M334 300H372M334 314H372M334 328H372M334 342H372M334 356H372M334 404H372M334 418H372M334 432H372M334 446H372M334 460H372M592 300H630M592 314H630M592 328H630M592 342H630M592 356H630M592 404H630M592 418H630M592 432H630M592 446H630M592 460H630"
      />
      <path className="f-trim" d="M384 270H580V490H384Z" />
      <path className="f-screen thin" d="M400 286H564V476H400Z" />
      <path
        className="f-butter bare"
        d="M401 287H446Q444 350 420 390Q410 430 408 475H401ZM563 287H518Q520 350 544 390Q554 430 556 475H563Z"
      />
      <path className="sheen bare" d="M470 287H510L440 475H401V470Z" />
      <path className="f-trim thin" d="M400 376H564V386H400ZM478 286H486V476H478Z" />
      <path className="f-trim" d="M374 486H590V504H374Z" />
    </g>
  );
}

function StraightGutter() {
  return (
    <g>
      <path className="shade bare" d="M160 230H176V540H160Z" />
      <path className="f-trim" d="M66 184H94V204L160 240V540L124 566L108 552L132 530V256L66 222Z" />
      <path className="thin" d="M140 262V528M66 200H94" />
      <path className="f-steel" d="M120 300H172V312H120ZM120 446H172V458H120Z" />
      <circle className="f-ink bare" cx="126" cy="306" r="2.6" />
      <circle className="f-ink bare" cx="166" cy="306" r="2.6" />
      <circle className="f-ink bare" cx="126" cy="452" r="2.6" />
      <circle className="f-ink bare" cx="166" cy="452" r="2.6" />
      <Gutter from={12} to={812} />
      <path
        className="f-steel thin"
        d="M200 138H212V158H200ZM400 138H412V158H400ZM600 138H612V158H600Z"
      />
    </g>
  );
}

function Ladder() {
  const rungs = Array.from({ length: 9 }, (_, index) => {
    const y = 176 + index * 44;
    const lean = (y - 120) * 0.05;
    return `M${(686 - lean).toFixed(0)} ${y}h72v11h-72Z`;
  }).join('');
  return (
    <g>
      <path className="shade bare" d="M650 578H770L784 568H664Z" />
      <path className="f-lamp thin" d={rungs} />
      <path className="f-lamp" d="M680 112H694L672 578H658ZM750 112H764L742 578H728Z" />
    </g>
  );
}

function LooseGutter() {
  return (
    <g>
      <path
        className="f-steel thin"
        d="M150 146H162V178Q162 184 156 184H150ZM330 146H342V170L334 176H330Z"
      />
      <circle className="f-ink bare" cx="240" cy="154" r="3.4" />
      <circle className="f-ink bare" cx="420" cy="154" r="3.4" />

      <path
        className="shade bare"
        d="M116 262H138L132 420L126 540H116ZM144 262H156L151 360ZM222 236H236L230 318Z"
      />
      <path
        className="f-basin"
        d="M34 286Q58 300 74 292Q84 380 78 470T92 562H36Q50 470 44 400T34 286Z"
      />
      <path className="glow bare" d="M50 306Q60 400 56 552H64Q68 420 62 306Z" />
      <path
        className="f-basin"
        d="M-8 580Q10 558 60 562Q130 552 176 570Q212 580 180 590Q90 604 -8 594Z"
      />
      <path className="thin" d="M30 578Q66 568 104 578M24 556L14 540M104 556L118 540M64 554V536" />
      <path
        className="f-basin thin"
        d="M116 512Q108 526 116 530T116 512ZM20 508Q12 522 20 526T20 508Z"
      />

      <g transform="rotate(8 180 566)">
        <path className="shade bare" d="M196 268H210V548H196Z" />
        <path className="f-trim" d="M168 262L180 268L196 258V540L160 568L144 554L168 530Z" />
        <path className="thin" d="M177 274V528" />
        <path className="f-steel" d="M156 440H206V452H156Z" />
      </g>
      <path className="f-steel thin" d="M118 306L142 300L146 311L122 318Z" />

      <Gutter from={560} to={812} />
      <g transform="rotate(-14 562 146)">
        <path
          className="f-leaf thin"
          d="M60 142Q50 116 78 108Q92 126 78 142ZM92 142Q96 118 124 118Q124 140 108 142ZM146 142Q142 122 168 114Q176 134 162 142ZM216 142Q222 122 246 126Q242 142 232 142Z"
        />
        <path
          className="f-oak thin"
          d="M118 142Q122 126 144 126Q142 142 134 142ZM190 142Q186 126 206 122Q214 136 206 142Z"
        />
        <path d="M250 142L292 118M268 132L270 118" />
        <Gutter from={22} to={562} />
      </g>
      <path
        className="f-leaf thin"
        d="M92 322Q108 312 116 326Q102 336 92 322ZM214 566Q228 548 244 558Q236 574 214 566Z"
      />
      <path
        className="f-oak thin"
        d="M20 420Q8 408 18 398Q32 404 20 420ZM260 582Q274 570 286 580Q274 592 260 582Z"
      />
    </g>
  );
}

export default function GutterScene({ fixed }) {
  return (
    <>
      <Wall />
      <Window />
      <Shrub x={470} scale={0.9} />
      {fixed ? (
        <>
          <StraightGutter />
          <Shrub x={290} scale={0.8} />
          <Ladder />
        </>
      ) : (
        <>
          <Shrub x={640} />
          <LooseGutter />
        </>
      )}
    </>
  );
}
