import { services } from '../services/ServiceConstants';
import { servicePath } from '../../utils/services/ServiceUtility';

/** Every page the site serves, in sitemap order. */
export const pagePaths = [
  '/',
  '/services',
  ...services.map((service) => servicePath(service.slug)),
  '/walkthrough',
  '/contact',
  '/privacy',
];

/** The menu, in the header and the footer. */
export const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/walkthrough', label: 'Walkthrough' },
  { to: '/contact', label: 'Contact' },
];
