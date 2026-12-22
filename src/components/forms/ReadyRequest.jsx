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
  const heading = useRef(null);

  useEffect(() => {
    heading.current.focus();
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
    <section className="mt-12 border-t-2 border-ink pt-8">
      <h2
        ref={heading}
        tabIndex={-1}
        className="scroll-mt-[calc(var(--header-height)+2rem)] text-3xl outline-none sm:text-4xl"
      >
        Your request is ready
      </h2>
      <p className="mt-3 max-w-[52ch] text-lg">
        <NextStep />
      </p>
      <pre className="mt-6 whitespace-pre-wrap break-words bg-panel p-5 font-sans text-ink sm:p-7">
        {text}
      </pre>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={copyText} className="btn-line">
          Copy request
        </button>
        <p role="status" className="font-semibold text-ink">
          {copyMessages[copy]}
        </p>
      </div>
    </section>
  );
}
