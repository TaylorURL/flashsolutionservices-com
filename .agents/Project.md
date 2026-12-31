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

- Charcoal, ivory and brass, with plain rules and straight edges. Nothing is tilted, and no drawing has a cartoon animal or a toy in it.
- Change colors in `src/styles/index.css`; `tailwind.config.js` only names them. Put `on-dark` with `bg-ink` on a dark section, so headings, buttons, rules and focus rings turn light. `bg-panel` is the tinted section between plain ones.
- `accent` marks what is picked. Lettering on it is `ink`. Blue text and links on a light section are `accent-deep`.
- The gold `btn-flash` is for the request button only. Every other button is `btn-line`.
- Use `.headline` for the name of a page and `.title` for the name of a section. Set the side margin with `.page` or `px-gutter` and the vertical space with `.section`. `.inline-link` is a link inside a sentence, `.text-link` one on its own line.
- The mark is `LionFace`: a lion's face cut in facets, with a bolt on its brow. It appears in `Wordmark`, the hero and the page for a wrong address, and nowhere else. Redraw the icons in `public/` when it changes, on the `ink` color.
- `public/brand/og.jpg` (1200 by 630) is the picture shown when a link is shared: the hero without its header and button. Take it again when the hero changes.
- Use the shared parts before making another: `CheckBox`, `Sheet`, `QuestionList`, `PickButton`, and the class `picture` around a drawing. Their styles are in `src/styles/Parts.css`.

## Drawings

- Every drawing is inline SVG inside an svg with the class `house-art`, which holds the line. Fill with the `f-` classes in `src/styles/House.css`; never write a color into a drawing. `thin` is a lighter line, `seam` a faint one, `bare` none.
- `ManeHero.jsx` is the hero: the lion's mane is the list. From 1200 pixels up the labels stand on both sides of the face, each with a line to the mane, and `--reach` sizes the face and the rows together. Below that they stand in two columns under the face.
- `src/components/scenes/` holds one close-up per service, before and after, 800 by 600. Show one with `ServiceScene`, or `RevealScene` to wipe between the two. `wide` keeps the full height and carries the room out to the sides, for a frame wider than 4 to 3. Keep each under 12 KB gzipped.
- `src/components/tools/Tools.jsx` has the hand tools. Never name the people in `ListStep` and `LookStep` or call them the owner.
- Nothing moves unless it is tapped or dragged, and with reduced motion it changes without moving.

## Add a service

1. Add it to `ServiceConstants.js` with every field the others have. Its page, the menus and the sitemap follow from that.
2. Draw its scene in `src/components/scenes/` and list it in `ServiceScene.jsx`, with a true label for before and after.
3. Add its slug to a side in `ManeHero.jsx`, and the number of rows in `Home.css`.
4. Give it an icon in `ServiceIndex.jsx`, its sign in `SignSnapshot.jsx`, and set its layout in `ServicePageConstants.js`.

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
