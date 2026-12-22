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

- `npm run build` renders every path in `src/constants/routes/RouteConstants.js` to its own HTML file. A new page needs a route in `src/App.jsx` and its path in that file, or it answers 404 on the live site.
- Render the same markup on the server and in the browser. Never read `window`, storage or the time while rendering.
- Call `useSEO` once per view, with module-level constants.
- Keep `/services#<slug>` working: the home page and the phone menu link to it.
- Update `src/views/legal/PrivacyView.jsx` in the same change as any new tracker, form backend or stored value.

## Look

- Blue tape marks something that needs fixing, or something picked. Use `TapeStrip` for it, and use the `tape` color for nothing else but the logo and the marker under the current page. Blue text and links are `tape-deep`.
- Keep lettering on tape in `ink`. White on it fails contrast.
- The yellow `btn-flash` is for the request button only. Every other button is `btn-line`.
- Change colors in `src/styles/index.css`; `tailwind.config.js` only names them. Put `on-dark` on a dark section, so headings, links and focus rings turn light.
- Set the side margin with `.page` or `px-gutter` and the vertical space with `.section`. `.text-link` is a link on its own line, `.inline-link` one inside a sentence.
- `public/brand/og.jpg` (1200 by 630) is the picture shown when a link is shared.

## The visitor's list

- Read and change picked services through `useJobList`. The list is empty on the server and the first paint, then comes from session storage.
- Use `RequestLink` for every link to the contact page that asks for a visit: it counts the picks.
- There is no backend. Never say a request was sent or received.

## Preview and live

- Until `VITE_SITE_INDEXABLE` is `true`, every page says noindex, `robots.txt` blocks crawlers and the preview note shows.
- To go live on the client's own domain, set `VITE_SITE_INDEXABLE` and `VITE_SITE_URL` on Vercel, then redeploy.

## Commands

- Node 22.
- `npm run dev` serves on port 5173.
- `npm run lint`, `npm run format:check` and `npm run build` must pass before landing.
- `vite preview` does not resolve the page files. Check a build with `npx serve dist`.
