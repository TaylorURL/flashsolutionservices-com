import { company } from '../../constants/companies/CompanyConstants.js';
import { services } from '../../constants/services/ServiceConstants.js';
import { servicePath } from '../services/ServiceUtility.js';

/** The business as search engines read it. Every field repeats a fact the pages show. */
export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  '@id': `${company.url}/#business`,
  name: company.name,
  url: company.url,
  ...(company.phone && { telephone: company.phone }),
  ...(company.email && { email: company.email }),
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      name: service.name,
      description: service.summary,
      url: `${company.url}${servicePath(service.slug)}`,
    },
  })),
};

/** One service, offered by the business above. */
export const serviceSchema = ({ slug, name, summary, jobs }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: name,
  description: summary,
  url: `${company.url}${servicePath(slug)}`,
  provider: {
    '@type': 'HomeAndConstructionBusiness',
    '@id': `${company.url}/#business`,
    name: company.name,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name,
    itemListElement: jobs.map((job) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: job },
    })),
  },
});

/** The way to a page from the home page. `trail` is `[{ name, path }]`, the page itself last. */
export const breadcrumbSchema = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...trail].map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${company.url}${path}`,
  })),
});
