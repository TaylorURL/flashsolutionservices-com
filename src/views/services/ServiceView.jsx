import { useParams } from 'react-router-dom';
import { company } from '../../constants/companies/CompanyConstants';
import { services } from '../../constants/services/ServiceConstants';
import { findService, servicePath } from '../../utils/services/ServiceUtility';
import { pageLayouts } from '../../constants/services/ServicePageConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema, serviceSchema } from '../../utils/seo/StructuredDataUtility';
import NotFoundView from '../errors/NotFoundView';
import JobsSection from './parts/JobsSection';
import NextServices from './parts/NextServices';
import QuestionsSection from './parts/QuestionsSection';
import ServiceOpening from './parts/ServiceOpening';
import SignsSection from './parts/SignsSection';
import TellSection from './parts/TellSection';

const SECTIONS = { signs: SignsSection, jobs: JobsSection, tell: TellSection };

const heads = Object.fromEntries(
  services.map((service) => {
    const { slug, name, summary, jobs } = service;
    const path = servicePath(slug);
    const metadata = {
      title: `${name} | ${company.name}`,
      description: `${summary} ${jobs.slice(0, 4).join(', ')} and more. See the signs, the jobs and what to tell us.`,
      path,
    };
    const trail = [
      { name: 'Services', path: '/services' },
      { name, path },
    ];
    return [slug, { metadata, jsonLd: [serviceSchema(service), breadcrumbSchema(trail)] }];
  })
);

function ServicePage({ service }) {
  const { metadata, jsonLd } = heads[service.slug];
  const layout = pageLayouts[service.slug];
  useSEO(metadata, jsonLd);

  return (
    <>
      <ServiceOpening service={service} layout={layout} />
      {layout.order.map((section) => {
        const Section = SECTIONS[section];
        return <Section key={section} service={service} layout={layout} />;
      })}
      <QuestionsSection service={service} layout={layout} />
      <NextServices service={service} />
    </>
  );
}

export default function ServiceView() {
  const service = findService(useParams().slug);
  // The key starts each service's page afresh, so a slider or an open answer is not carried to the next.
  return service ? <ServicePage key={service.slug} service={service} /> : <NotFoundView />;
}
