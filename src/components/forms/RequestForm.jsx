import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { useRequestForm } from '../../hooks/forms/useRequestForm';
import FormField from './FormField';
import JobChoices from './JobChoices';
import RequestSheet from './RequestSheet';

/** The request form, and the sheet that writes it out. */
export default function RequestForm() {
  const { form, errors, draft, request, ready, change, submit } = useRequestForm();
  const field = (id) => ({ id, error: errors[id] });

  return (
    <div className="request">
      <form
        ref={form}
        noValidate
        onChange={change}
        onSubmit={submit}
        className="grid content-start gap-y-8"
      >
        <JobChoices />
        <FormField
          label="What needs fixing"
          as="textarea"
          rows={5}
          hint="Which room, what is wrong, and anything not in the list above."
          {...field('details')}
        />
        <FormField label="Name" autoComplete="name" required {...field('name')} />
        <div className="grid items-start gap-x-6 gap-y-8 sm:grid-cols-2">
          <FormField
            label="Phone"
            type="tel"
            autoComplete="tel"
            hint="Or leave just an email."
            {...field('phone')}
          />
          <FormField
            label="Email"
            type="email"
            autoComplete="email"
            hint="Or leave just a phone number."
            {...field('email')}
          />
          <FormField
            label="Address or city of the job"
            autoComplete="address-line1"
            required
            {...field('address')}
          />
          <FormField label="Best days (optional)" autoComplete="off" {...field('days')} />
        </div>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
          <button type="submit" disabled={!ready} className="btn-flash shrink-0">
            {company.email ? 'Email My List' : 'Write My Request'}
          </button>
          <p className="max-w-[40ch] [@media(scripting:none)]:hidden">
            {company.email
              ? 'This opens your email app with the message written. Press send there.'
              : 'This finishes your request on the page, ready to copy.'}
          </p>
          <noscript>
            <p className="max-w-[40ch]">
              This form needs JavaScript.
              {company.phone && (
                <>
                  {' '}
                  Or call <a href={phoneHref}>{company.phone}</a>.
                </>
              )}
              {company.email && (
                <>
                  {' '}
                  Or email <a href={`mailto:${company.email}`}>{company.email}</a>.
                </>
              )}
            </p>
          </noscript>
        </div>
      </form>
      <RequestSheet draft={draft} request={request} />
    </div>
  );
}
