import { useParams } from 'react-router-dom';
import RequestLink from '../../components/layout/RequestLink';
import { company } from '../../constants/companies/CompanyConstants';
import { findService, servicePath, services } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import NotFoundView from '../errors/NotFoundView';
import ServiceSection from './parts/ServiceSection';

const metadata = Object.fromEntries(
  services.map(({ slug, name, summary, jobs }) => [
    slug,
    {
      title: `${name} | ${company.name}`,
      description: `${summary} ${jobs.join(', ')}.`,
      path: servicePath(slug),
    },
  ])
);

function ServicePage({ service }) {
  useSEO(metadata[service.slug]);
  return (
    <div className="page section">
      <ServiceSection service={service} />
      <RequestLink />
    </div>
  );
}

export default function ServiceView() {
  const service = findService(useParams().slug);
  return service ? <ServicePage service={service} /> : <NotFoundView />;
}
