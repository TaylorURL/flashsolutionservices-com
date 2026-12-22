/** A clock over two shelves, with the things a house collects. */
export default function WallShelf({ className }) {
  return (
    <div className={className}>
      <svg className="house-art !h-auto" viewBox="0 0 400 430" aria-hidden="true">
        <circle className="shade bare" cx="92" cy="70" r="56" />
        <circle className="f-rust" cx="86" cy="62" r="56" />
        <circle className="f-trim" cx="86" cy="62" r="44" />
        <path className="thin" d="M86 24v8M86 92v8M48 62h8M116 62h8" />
        <path d="M86 62V36M86 62L104 74" />
        <circle className="f-ink bare" cx="86" cy="62" r="4" />

        <path className="shade bare" d="M8 236H400V246H8ZM8 420H400V430H8Z" />
        <path className="f-oak-dark" d="M44 236H56V262L44 270ZM344 236H356V262L344 270Z" />
        <path className="f-oak" d="M0 222H392V238H0Z" />
        <path className="f-rust" d="M20 134H42V222H20Z" />
        <path className="f-sky" d="M42 146H60V222H42Z" />
        <path className="f-butter" d="M60 128H86V222H60Z" />
        <path className="f-slate" d="M88 220L112 136L132 142L108 222H88Z" />
        <path className="thin" d="M20 150H42M20 206H42M60 144H86M60 152H86M47 160V190" />
        <path
          className="f-leaf"
          d="M214 178Q176 176 172 136Q206 140 214 172Q202 118 224 96Q246 120 222 172Q236 134 268 134Q264 172 222 180Z"
        />
        <path
          className="leaf-line"
          d="M214 174Q200 154 186 146M221 170Q226 136 224 114M224 174Q240 154 256 144"
        />
        <path className="f-trim" d="M190 178H246L238 222H198Z" />
        <path className="f-mint thin" d="M192 188H244L242 200H194Z" />
        <path className="f-oak" d="M288 130H372V222H288Z" />
        <path className="f-trim thin" d="M297 139H363V213H297Z" />
        <path className="f-sky thin" d="M306 148H354V204H306Z" />
        <path className="f-sage thin" d="M306 204V184Q322 168 334 180T354 176V204Z" />

        <path className="f-oak-dark" d="M44 418V404H56V430L44 430ZM344 418V404H356V430H344Z" />
        <path className="f-oak" d="M0 404H392V420H0Z" />
        <path className="f-steel" d="M24 328H88V404H24Z" />
        <path className="f-steel" d="M20 318H92V332H20Z" />
        <path className="f-trim thin" d="M32 346H80V386H32Z" />
        <path className="thin" d="M40 358h32M40 366h32M40 374h20" />
        <path className="f-lamp" d="M118 340H166V404H118Z" />
        <path className="f-lamp" d="M114 328H170V342H114Z" />
        <path className="f-trim thin" d="M126 354H158V386H126Z" />
        <path className="thin" d="M133 366h18M133 374h12" />
        <path className="f-sage" d="M196 404V376Q196 350 224 350T252 376V404Z" />
        <path d="M252 366Q272 366 270 382T252 394" />
        <path className="f-card" d="M286 318H378V404H286Z" />
        <path className="f-card-tape thin" d="M326 318H338V346H326Z" />
        <path className="thin" d="M298 388h22M298 380h14" />
      </svg>
    </div>
  );
}
