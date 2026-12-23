# Flash Solution Services site

## Facts

- Keep every business fact in `src/constants/companies/CompanyConstants.js` and every service in `src/constants/services/ServiceConstants.js`. Never write one into a view.
- Leave a fact out until the client gives it: anything on the page is read as the company's word. No place, price, hours, review, license, insurance or response time is known.
- `phone` and `email` are empty until the client gives them. Test for them before rendering a link.
  - Setting `phone` adds it to the phone menu, the footer, the contact page and the structured data.
  - Setting `email` adds it to the footer and the structured data, and makes the request form open the visitor's mail app instead of showing the text to copy.
- The service area is not stored. When it is known, add `area` to `company`, show it in the footer and the services page, and add `areaServed` in `src/utils/seo/StructuredDataUtility.js`.
- List no electrical, gas or plumbing job in `ServiceConstants.js`: that work can need a license.

## Pages

- `npm run build` renders every path in `src/constants/routes/RouteConstants.js` to its own HTML file. A new page needs a line in `src/services/pages/PageService.js` and its path in that file, or it answers 404 on the live site.
- Render the same markup on the server and in the browser. Never read `window`, storage or the time while rendering.
- Call `useSEO` once per view, with module-level constants.
- Link to a service with `servicePath(slug)`. Each has its own page, and the header, the phone menu and the footer list all of them.
- Update `src/views/legal/PrivacyView.jsx` in the same change as any new tracker, form backend or stored value.

## Look

- Blue tape marks something that needs fixing, or something picked. Use `TapeStrip` for it, and use the `tape` color for nothing else but the bolt in the logo and the marker under the current page. Blue text and links on white or `wall` are `tape-deep`.
- The hero's strips are masking tape until picked, then blue.
- Keep lettering on tape in `ink`. White on it fails contrast.
- The yellow `btn-flash` is for the request button only. Every other button is `btn-line`.
- Change colors in `src/styles/index.css`; `tailwind.config.js` only names them. Put `on-dark` on a dark section, so headings and focus rings turn light.
- Set the side margin with `.page` or `px-gutter` and the vertical space with `.section`. `.inline-link` is a link inside a sentence.
- The mark is `LionFace` with no `line`: a lion's face with a tape bolt down it. `Wordmark` and `Van` draw it. Redraw the icons in `public/` when it changes, on the `ink` color. `.on-dark .lion-mark` lightens the mane on a dark section.
- `public/brand/og.jpg` (1200 by 630) is the picture shown when a link is shared: the hero without its header and button. Take it again when the hero changes.
- Paint a whole section with `bg-paint-clay`, `-mint`, `-butter`, `-sage`, `-sky` or `-grass`. Lettering on them is `ink`; `tape-deep` is too pale there. End a painted wall in a baseboard and floor, and an outdoor one in a fence and grass.
- Give no two neighboring sections the same layout or the same paint.

## Drawings

- Every drawing is inline SVG inside an svg with the class `house-art`, which holds the ink line. Fill with the `f-` classes in `src/styles/House.css`; never write a color into a drawing. `thin` is a lighter line, `seam` a faint one, `bare` none.
- `ManeHero.jsx` is the hero: the lion's mane is the list. From 1024 pixels up the strips hang around the face, each at the angle set beside its service, and `--reach` sizes the face and the strips together. Below that they stand in two columns under the face.
- `src/components/houses/` holds the street drawings: the skyline, the fence, the road and the two streets made from them.
- `src/components/figures/` holds what appears on more than one page. Each takes `x`, `y` (the ground under it), `scale` and `flip`:
  - `Lion`: `pose` is sleep, sit, walk or loaf. Put it in a page once; the footer shows it only where the page has none, set in `Footer.jsx`.
  - `Worker`: a lion in a cap; `pose` is carry, kneel or wave. Never name the worker or call them the owner.
  - `Van`: `ladder` straps one to the roof. Its lettering stays readable when flipped. Never put a phone number or a plate on it.
- `src/components/scenes/` holds one close-up per service, before and after, 800 by 600. Show one with `ServiceScene`, or `RevealScene` to wipe between the two. `wide` keeps the full height and carries the room out to the sides, for a frame wider than 4 to 3. Keep each under 12 KB gzipped.
- `DuskStreet` closes every page. It is the day street with darker paints, set on `.dusk-street`; recolor it there, not in the drawing.
- `MenuStreet` closes the phone menu. It shares `Skyline`, `FenceRun` and `Street` with the hero and the footer.
- Use the shared parts before drawing another: `CheckBox`, `Clipboard`, `Pegboard`, `QuestionList`, and `Ground` with `Standing` for a floor and what stands on it. `components/tools/Tools.jsx` has the hand tools. Their styles are in `src/styles/Parts.css`.
- Give every SVG pattern an id no other drawing on the page uses. Chrome draws nothing from a pattern in a hidden svg, so a shared id can empty a drawing elsewhere. `name` sets it on the shared ones.
- Nothing moves unless it is tapped or dragged, and with reduced motion it changes without moving.

## Add a service

1. Add it to `ServiceConstants.js` with every field the others have. Its page, the menus and the sitemap follow from that.
2. Draw its scene in `src/components/scenes/` and list it in `ServiceScene.jsx`, with a true label for before and after.
3. Add its strip to `LEFT` or `RIGHT` in `ManeHero.jsx`, and set the angles again so no two strips touch.

## The visitor's list

- Read and change picked services through `useJobList`. The list is empty on the server and the first paint, then comes from session storage.
- Use `RequestLink` for every link to the contact page that asks for a visit: it counts the picks.
- There is no backend. Never say a request was sent or received, and label a button for the visit asked for, not for sending.

## Preview and live

- Until `VITE_SITE_INDEXABLE` is `true`, every page says noindex, `robots.txt` blocks crawlers and the preview note shows.
- To go live on the client's own domain, set `VITE_SITE_INDEXABLE` and `VITE_SITE_URL` on Vercel, then redeploy.

## Commands

- Node 22.
- `npm run dev` serves on port 5173.
- `npm run lint`, `npm run format:check` and `npm run build` must pass before landing.
- `vite preview` does not resolve the page files. Check a build with `npx serve dist`.
