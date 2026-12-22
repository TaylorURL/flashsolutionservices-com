// The policy must match what the code does. Describe any new tracker, form backend, map or widget here in the same change.
import { company } from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Privacy | Flash Solution Services',
  description:
    'What this website keeps in your browser, what it reports when something fails, and who hosts it. The request form is not sent to a server.',
  path: '/privacy',
};

const sections = [
  {
    title: 'The request form',
    body: company.email
      ? 'The form writes an email and opens it in your own email app. Nothing you type is sent until you press send there, and this website keeps no copy.'
      : 'What you type stays in your browser. The form writes your request out on the page for you to copy, and this website neither sends it nor keeps it.',
  },
  {
    title: 'The list you make',
    body: 'The jobs you pick and the lines you tick on the walkthrough are saved in session storage in this browser, so they follow you from page to page. They are cleared when you close the tab.',
  },
  {
    title: 'When something on a page fails',
    body: 'An error report goes to TaylorURL, the company that looks after this website. It holds the error message and where in the code it happened, the page address, and which browser and operating system you use. It does not include what you typed in the form.',
  },
  {
    title: 'Hosting',
    body: 'Vercel hosts this website. Like any web host, it receives your IP address and browser details when you open a page.',
  },
  {
    title: 'Tracking',
    body: 'There are no analytics, advertising scripts or tracking cookies.',
  },
];

export default function PrivacyView() {
  useSEO(metadata);

  return (
    <article className="page section lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16">
      <h1 className="text-[clamp(3.25rem,8vw,7rem)] leading-[0.95] lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
        Privacy
      </h1>
      <div className="mt-10 lg:mt-2">
        {sections.map((section) => (
          <section key={section.title} className="border-t border-ink-line py-8">
            <h2 className="text-2xl leading-tight sm:text-3xl">{section.title}</h2>
            <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{section.body}</p>
          </section>
        ))}
        {company.email && (
          <section className="border-t border-ink-line py-8">
            <h2 className="text-2xl leading-tight sm:text-3xl">Questions</h2>
            <p className="mt-3 text-lg leading-relaxed">
              Send them to{' '}
              <a href={`mailto:${company.email}`} className="inline-link">
                {company.email}
              </a>
              .
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
