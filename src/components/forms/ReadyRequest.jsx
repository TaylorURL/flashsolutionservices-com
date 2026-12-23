import { useEffect, useRef, useState } from 'react';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';

const EmailLink = () => (
  <a href={`mailto:${company.email}`} className="inline-link">
    {company.email}
  </a>
);

const PhoneLink = () => (
  <a href={phoneHref} className="inline-link whitespace-nowrap tabular-nums">
    {company.phone}
  </a>
);

function NextStep() {
  if (company.email) {
    return (
      <>
        Press send in your email app. If it did not open, copy this and email it to <EmailLink />
        {company.phone && (
          <>
            , or call <PhoneLink />
          </>
        )}
        .
      </>
    );
  }
  if (company.phone) {
    return (
      <>
        It has not been sent. Copy it to keep it, and call <PhoneLink /> to go over it.
      </>
    );
  }
  return 'It has not been sent. Copy it to keep it.';
}

const copyMessages = {
  copied: 'Copied.',
  failed: 'Copying did not work. Select the text and copy it.',
};

/** The written request, for the visitor to copy. */
export default function ReadyRequest({ text }) {
  const [copy, setCopy] = useState(null);
  const section = useRef(null);
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus({ preventScroll: true });
    // On a phone the sheet is below the form. Beside it, it is mostly in view already and must not jump.
    const underHeader = parseFloat(getComputedStyle(section.current).scrollMarginTop);
    const { top, bottom } = section.current.getBoundingClientRect();
    if (top < underHeader || bottom > window.innerHeight) {
      section.current.scrollIntoView({ block: 'start' });
    }
  }, []);

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopy('copied');
    } catch {
      setCopy('failed');
    }
  };

  return (
    <section ref={section} className="request-ready">
      <h2 ref={heading} tabIndex={-1} className="text-2xl leading-tight outline-none">
        Your request is ready
      </h2>
      <p className="mt-2">
        <NextStep />
      </p>
      <pre className="sheet-text mt-4 whitespace-pre-wrap break-words border-y border-ink-line py-4 font-sans font-medium text-ink">
        {text}
      </pre>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={copyText} className="btn-line">
          Copy Request
        </button>
        <p role="status" className="font-semibold text-ink">
          {copyMessages[copy]}
        </p>
      </div>
    </section>
  );
}
