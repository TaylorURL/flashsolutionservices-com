/** Two clouds and a few birds, for the open sky over the roofs. */
export function StreetSky() {
  return (
    <svg className="house-art !h-auto" viewBox="0 0 560 130" aria-hidden="true">
      <path
        className="f-trim"
        d="M24 116Q8 114 12 98Q16 84 34 88Q40 58 74 62Q92 32 126 50Q158 42 164 72Q194 70 192 96Q192 116 172 116Z"
      />
      <path
        className="f-trim"
        d="M352 72Q340 70 342 58Q346 46 360 50Q366 26 392 30Q408 6 434 20Q462 14 466 40Q490 38 488 58Q488 72 472 72Z"
      />
      <path d="M244 40Q254 30 262 42Q270 30 280 38M290 66Q298 58 304 67Q310 58 318 64M222 82Q230 74 236 83Q242 74 250 80" />
    </svg>
  );
}

/** One house front on the street. Every front is the same width and stands on the same line, so they join. */
function Front({ paint, roof, children }) {
  return (
    <svg className="house-art !h-auto" viewBox="0 0 360 460" aria-hidden="true">
      {roof}
      <path className={paint} d="M0 96H360V462H0Z" />
      {children}
    </svg>
  );
}

function Siding({ from = 96 }) {
  const lines = [];
  for (let y = from + 20; y < 440; y += 20) lines.push(`M0 ${y}H360`);
  return <path className="seam" d={lines.join('')} />;
}

function Bricks() {
  const bricks = [
    [18, 132],
    [54, 146],
    [318, 160],
    [22, 402],
    [326, 398],
    [300, 128],
    [170, 122],
    [14, 288],
    [330, 296],
    [166, 420],
    [40, 416],
  ];
  return (
    <path
      className="seam"
      d={bricks.map(([x, y]) => `M${x} ${y}h26v10h-26ZM${x + 13} ${y + 10}v10h26v-10`).join('')}
    />
  );
}

function Pitched({ fill = 'f-slate', top = 14 }) {
  return (
    <>
      <path className={fill} d={`M36 ${top}H324L360 94H0Z`} />
      <path
        className="seam-light"
        d={`M28 ${top + 24}H332M20 ${top + 48}H340M100 ${top + 2}V${top + 24}M180 ${top + 2}V${top + 24}M260 ${top + 2}V${top + 24}M70 ${top + 24}V${top + 48}M140 ${top + 24}V${top + 48}M220 ${top + 24}V${top + 48}M296 ${top + 24}V${top + 48}`}
      />
      <path className="f-trim" d="M0 92H360V106H0Z" />
    </>
  );
}

function Flat() {
  return (
    <>
      <path className="f-brick" d="M0 34H360V100H0Z" />
      <path className="f-stone" d="M0 24H360V40H0Z" />
      <path className="f-stone" d="M0 88H360V102H0Z" />
      <path className="seam" d="M30 56H330V74H30Z" />
    </>
  );
}

function Steps({ x }) {
  return (
    <>
      <path className="f-stone" d={`M${x - 14} 432H${x + 126}V446H${x - 14}Z`} />
      <path className="f-stone" d={`M${x - 28} 446H${x + 140}V462H${x - 28}Z`} />
    </>
  );
}

function Doorway({ x }) {
  return (
    <path className="f-trim" d={`M${x} 432V206H${x + 112}V432H${x + 98}V220H${x + 14}V432Z`} />
  );
}

function PanelDoor({ x, fill, bare = false }) {
  return (
    <>
      <path className={fill} d={`M${x + 14} 220H${x + 98}V432H${x + 14}Z`} />
      {!bare && (
        <path
          className="thin"
          d={`M${x + 26} 234H${x + 51}V312H${x + 26}ZM${x + 61} 234H${x + 86}V312H${x + 61}ZM${x + 26} 336H${x + 51}V416H${x + 26}ZM${x + 61} 336H${x + 86}V416H${x + 61}Z`}
        />
      )}
      <circle className="f-lamp" cx={x + 89} cy="326" r="5" />
    </>
  );
}

function SashWindow({ x, y, width = 96, height = 116, glass = 'f-sky', children }) {
  return (
    <>
      <path
        className="f-trim"
        d={`M${x - 9} ${y - 9}H${x + width + 9}V${y + height + 6}H${x - 9}Z`}
      />
      <rect className={glass} x={x} y={y} width={width} height={height} />
      {children}
      <path className="thin" d={`M${x} ${y + height / 2}H${x + width}`} />
      <path
        className="f-trim"
        d={`M${x - 16} ${y + height + 6}H${x + width + 16}V${y + height + 16}H${x - 16}Z`}
      />
    </>
  );
}

function PorchLight({ x }) {
  return (
    <>
      <path className="f-ink" d={`M${x - 3} 222H${x + 13}L${x + 9} 232H${x + 1}Z`} />
      <path className="f-lamp" d={`M${x - 1} 232H${x + 11}V250H${x - 1}Z`} />
    </>
  );
}

function Shrub({ x, size = 1 }) {
  return (
    <g transform={`translate(${x} 462) scale(${size})`}>
      <path
        className="f-leaf"
        d="M0 0Q-12 -18 6 -28Q6 -52 28 -50Q42 -68 60 -52Q82 -56 84 -32Q102 -20 92 0Z"
      />
      <path
        className="leaf-line"
        d="M16 -22Q22 -30 30 -24M44 -38Q52 -46 60 -38M62 -16Q70 -24 78 -16"
      />
    </g>
  );
}

function Carton({ x, y, width, height }) {
  const middle = x + width / 2;
  return (
    <>
      <rect className="f-card" x={x} y={y} width={width} height={height} />
      <path
        className="f-card-tape thin"
        d={`M${middle - 6} ${y}H${middle + 6}V${y + 18}H${middle - 6}Z`}
      />
      <path className="thin" d={`M${x + 8} ${y + height - 10}h16M${x + 8} ${y + height - 16}h10`} />
    </>
  );
}

export function MovingHouse() {
  return (
    <Front paint="f-butter" roof={<Pitched />}>
      <Siding />
      <SashWindow x={36} y={150}>
        <path className="f-oak-dark thin" d="M46 266V206H92V266ZM54 214H84V230H54Z" />
        <path className="f-lamp thin" d="M104 208H124L130 230H98Z" />
        <path d="M114 230V266" />
      </SashWindow>
      <Doorway x={196} />
      <path className="f-cavity bare" d="M210 220H294V432H210Z" />
      <path className="f-clay bare" d="M211 221H293V392H211Z" />
      <path className="f-oak bare" d="M211 392H293V431H211Z" />
      <path className="thin" d="M210 392H294" />
      <path className="f-trim thin" d="M226 256H262V300H226Z" />
      <path className="f-leaf bare" d="M227 299V286Q236 274 245 282T261 280V299Z" />
      <Carton x={222} y={362} width={60} height={50} />
      <path className="f-rust" d="M294 220L338 210V446L294 432Z" />
      <path className="thin" d="M304 236L328 232V318L304 316ZM304 336L328 338V424L304 414Z" />
      <circle className="f-lamp" cx="330" cy="328" r="4.5" />
      <PorchLight x={172} />
      <Steps x={196} />
      <Carton x={22} y={390} width={88} height={72} />
      <Carton x={36} y={334} width={66} height={56} />
      <Carton x={114} y={410} width={62} height={52} />
      <path
        className="f-leaf thin"
        d="M68 320Q46 318 48 296Q64 300 68 316Q66 286 78 278Q88 294 76 318Q84 296 100 300Q98 318 76 322Z"
      />
      <path className="f-trim" d="M56 314H86L82 334H60Z" />
      <path className="f-rust" d="M136 410L146 322H160L154 410Z" />
      <path className="thin" d="M146 322Q153 316 160 322Q153 330 146 322Z" />
    </Front>
  );
}

export function SaleHouse() {
  return (
    <Front paint="f-clay" roof={<Pitched fill="f-slate-dark" top={30} />}>
      <Siding />
      <Doorway x={40} />
      <PanelDoor x={40} fill="f-sage" />
      <path
        className="f-leaf"
        fillRule="evenodd"
        d="M96 246a26 26 0 1 0 0.1 0ZM96 258a14 14 0 1 1 -0.1 0Z"
      />
      <path className="f-rust thin" d="M96 294L84 286V302ZM96 294L108 286V302Z" />
      <PorchLight x={18} />
      <PorchLight x={166} />
      <Steps x={40} />
      <SashWindow x={222} y={150} width={104}>
        <path
          className="f-trim thin"
          d="M222 150H252Q250 212 222 240ZM326 150H296Q298 212 326 240Z"
        />
        <path className="f-rust thin" d="M266 266L262 246H286L282 266Z" />
        <path
          className="f-leaf thin"
          d="M274 246Q256 238 262 222Q274 226 274 242Q276 220 288 222Q292 238 274 246Z"
        />
      </SashWindow>
      <Shrub x={200} size={0.8} />
      <Shrub x={296} size={0.72} />
      <path className="f-trim" d="M234 312H242V462H234Z" />
      <path className="f-trim" d="M230 318H344V326H230Z" />
      <path d="M258 326V338M328 326V338" />
      <rect className="f-rust" x="248" y="338" width="92" height="58" />
      <text className="home-sign home-sign-light" x="294" y="374" textAnchor="middle">
        For sale
      </text>
      <path className="f-steel" d="M176 434H208L205 462H179Z" />
      <path
        className="f-trim bare"
        d="M177 435H207L206 441Q198 440 197 450Q192 452 191 441L177 440Z"
      />
      <path className="thin" d="M176 434Q192 414 208 434" />
    </Front>
  );
}

export function RentalHouse() {
  return (
    <Front paint="f-brick" roof={<Flat />}>
      <Bricks />
      <SashWindow x={34} y={150} width={104} glass="f-linen">
        <path className="f-oak thin" d="M60 266L82 172H90L70 266ZM112 266L92 172H84L104 266Z" />
        <path className="thin" d="M78 196H96M73 218H101M68 240H106" />
        <path className="light bare" d="M35 151H70L35 206Z" />
      </SashWindow>
      <path className="f-trim" d="M27 292H121V330H27Z" />
      <text className="home-sign" x="74" y="318" textAnchor="middle">
        For rent
      </text>
      <Doorway x={206} />
      <PanelDoor x={206} fill="f-slate" />
      <path className="f-lamp thin" d="M292 332H300V336H292Z" />
      <circle cx="298" cy="345" r="8" />
      <path
        className="f-lamp thin"
        d="M294 352L298 353L296 376L291 375ZM299 353L303 351L311 372L306 374Z"
      />
      <text className="home-sign" x="262" y="198" textAnchor="middle">
        2
      </text>
      <PorchLight x={182} />
      <Steps x={206} />
      <path className="f-steel" d="M52 416H98L92 462H58Z" />
      <path className="thin" d="M52 416Q75 392 98 416" />
      <path className="f-oak" d="M168 276L175 277L157 440H150Z" />
      <path className="f-linen" d="M140 438Q154 428 168 438L176 462H132Z" />
      <path className="thin" d="M144 462L148 442M154 462V440M164 462L160 442" />
    </Front>
  );
}

export function ListHouse() {
  const lines = [];
  for (let y = 250; y < 428; y += 13)
    lines.push(`M88 ${y}h${26 + ((y * 7) % 17)}M78 ${y - 5}h5v5h-5Z`);
  return (
    <Front paint="f-fern" roof={<Pitched fill="f-rust" top={6} />}>
      <Siding />
      <Doorway x={46} />
      <PanelDoor x={46} fill="f-lamp" bare />
      <PorchLight x={22} />
      <Steps x={46} />
      <path
        className="f-trim"
        d="M70 232H130V430L138 446V458Q180 452 214 458T262 456L268 470Q230 474 204 470T126 472L70 446Z"
      />
      <path className="thin" d={lines.join('')} />
      <path className="thin" d="M146 463h20M176 462h16M204 465h22M236 463h14" />
      <path className="f-tape" d="M64 224L136 220L137 234L65 238Z" />
      <SashWindow x={218} y={150} width={104}>
        <path className="f-butter bare" d="M219 151H321V176H219Z" />
        <path className="thin" d="M218 176H322M270 176V188" />
        <circle className="f-trim thin" cx="270" cy="191" r="3" />
        <path className="f-rust thin" d="M236 266V238H262V266Z" />
        <path d="M262 244Q272 244 272 252T262 260" />
        <path className="thin" d="M244 230Q240 224 245 218M253 230Q249 224 254 218" />
      </SashWindow>
      <Shrub x={262} size={0.95} />
    </Front>
  );
}
