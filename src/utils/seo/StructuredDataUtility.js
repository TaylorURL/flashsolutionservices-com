import { company } from '../../constants/companies/CompanyConstants.js';
import { services } from '../../constants/services/ServiceConstants.js';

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
    itemOffered: { '@type': 'Service', name: service.name, description: service.summary },
  })),
};
