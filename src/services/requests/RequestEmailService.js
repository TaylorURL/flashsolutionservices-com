import { company } from '../../constants/companies/CompanyConstants';
import { services } from '../../constants/services/ServiceConstants';

const line = (label, value) => value.trim() && `${label}: ${value.trim()}`;

/**
 * Writes a visitor's request as plain text. The site has no backend, so the text is shown on the page.
 * `mailto` opens the same text in the visitor's mail app, and is '' while the company has no email.
 *
 * @param {{ jobs: string[], details: string, name: string, phone: string, email: string, address: string, days: string }} request
 */
export function buildRequest({ jobs, details, name, phone, email, address, days }) {
  const picked = services.filter((service) => jobs.includes(service.slug));
  const body = [
    line('Name', name),
    line('Phone', phone),
    line('Email', email),
    line('Job address', address),
    line('Best days', days),
    picked.length > 0 && `\nJobs:\n${picked.map((service) => `- ${service.name}`).join('\n')}`,
    details.trim() && `\nWhat needs fixing:\n${details.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
  const subject = `Repair request from ${name.trim()}`;
  return {
    body,
    mailto:
      company.email &&
      `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`,
  };
}
