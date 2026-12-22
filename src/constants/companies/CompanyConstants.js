/* global process */
// Every business fact the site states, so a change is one edit.
// Leave an unknown fact empty; never fill in a plausible value, because it will be published as fact.

const buildEnv = (typeof import.meta === 'object' && import.meta.env) || {};
const nodeEnv = (typeof process === 'object' && process.env) || {};

// Must match the served domain: canonicals that name another domain drop this site from search.
const siteUrl = (
  buildEnv.VITE_SITE_URL ||
  nodeEnv.VITE_SITE_URL ||
  'https://flash.taylorurl.com'
).replace(/\/$/, '');

// The one switch from preview to live site: off, every page says noindex, robots.txt is closed
// and the preview note shows. Set VITE_SITE_INDEXABLE=true once the company's own domain serves it.
const indexFlag = buildEnv.VITE_SITE_INDEXABLE ?? nodeEnv.VITE_SITE_INDEXABLE;
export const indexable = String(indexFlag ?? 'false') === 'true';

export const company = {
  name: 'Flash Solution Services',
  url: siteUrl,
  phone: '',
  email: '',
};

/** Empty while there is no number, so a link can be left out by testing it. */
export const phoneHref = company.phone && `tel:+1${company.phone.replace(/\D/g, '')}`;
