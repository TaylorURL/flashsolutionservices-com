import { services } from '../../constants/services/ServiceConstants.js';

export const servicePath = (slug) => `/services/${slug}`;

export const findService = (slug) => services.find((service) => service.slug === slug);
