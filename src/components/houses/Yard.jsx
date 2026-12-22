const PICKET = 'v-70l7 -9l7 9v70Z';

function Gate() {
  return (
    <>
      <path className="f-trim" d="M0 108H80V115H0ZM0 148H80V155H0Z" />
      <path className="f-trim" d="M2 148L72 115H80L10 155H2Z" />
      <path className="f-trim" d={[3, 23, 43, 63].map((x) => `M${x} 168${PICKET}`).join('')} />
      <path className="f-steel thin" d="M-3 109H16V113H-3ZM-3 149H16V153H-3Z" />
    </>
  );
}

export default function Yard({ fixed }) {
  return (
    <>
      <defs>
        <pattern id="pickets" width="22" height="90" patternUnits="userSpaceOnUse" x="8" y="86">
          <path className="f-trim" d="M-1 22H23V29H-1ZM-1 62H23V69H-1Z" />
          <path className="f-trim" d="M4 84V14L11 5L18 14V84Z" />
        </pattern>
      </defs>

      <path
        className="f-oak-dark"
        d="M104 172Q110 130 106 92L96 70L102 68L112 88L118 62L124 63L120 96Q118 136 126 172Z"
      />
      <path
        className="f-leaf"
        d="M58 78Q34 74 40 50Q36 28 60 24Q68 -4 98 2Q124 -14 142 8Q170 8 170 34Q190 50 172 70Q162 92 136 84Q118 98 100 86Q76 96 58 78Z"
      />
      <path
        className="leaf-line"
        d="M62 48Q70 38 80 44M92 24Q102 14 112 22M132 34Q142 28 150 36M84 68Q94 60 104 68M126 64Q138 58 146 64M112 46Q120 40 128 46"
      />

      <path
        className="f-leaf"
        d="M386 172Q376 152 392 144Q394 126 412 130Q424 116 438 128Q456 124 458 142Q474 152 464 172Z"
      />
      <path
        className="leaf-line"
        d="M400 152Q406 146 412 151M424 142Q432 136 438 142M438 158Q446 152 452 158"
      />

      <rect className="bare" fill="url(#pickets)" x="-1022" y="86" width="1280" height="88" />
      <rect className="bare" fill="url(#pickets)" x="360" y="86" width="132" height="88" />
      <rect
        className="house-far-fence bare"
        fill="url(#pickets)"
        x="492"
        y="86"
        width="1012"
        height="88"
      />

      <path className="f-stone" d="M284 176H328L336 184H278ZM274 188H342L352 200H264Z" />
      <path
        className="tuft"
        d="M40 186q2 -8 0 -12m4 12q1 -6 6 -9m-14 9q-1 -5 -5 -8M186 192q2 -8 0 -12m4 12q1 -6 6 -9m-14 9q-1 -5 -5 -8M432 190q2 -8 0 -12m4 12q1 -6 6 -9m-14 9q-1 -5 -5 -8"
      />

      {fixed ? (
        <g transform="translate(265 2)">
          <Gate />
          <path className="f-steel" d="M66 126H92V131H66Z" />
          <circle className="f-ink bare" cx="74" cy="128.5" r="2" />
        </g>
      ) : (
        <>
          <path className="scrape" d="M322 200Q338 194 344 180M314 196Q328 191 334 180" />
          <g transform="translate(265 2) skewY(19) scale(0.62 1)">
            <Gate />
            <path className="f-steel" d="M70 126H92V131H70Z" />
          </g>
          <path className="f-steel" d="M345 122h5v16h-5Z" />
          <path className="thin" d="M345 126h-6v8" />
        </>
      )}
      <path
        className="f-trim"
        d="M254 176V84H264V176ZM346 176V84H356V176ZM251 84L259 74L267 84ZM343 84L351 74L359 84Z"
      />
    </>
  );
}
