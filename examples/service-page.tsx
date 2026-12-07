/**
 * Example: a service page built with the Nigerian Design System React kit.
 *
 * The organisation is fictional and NOT a government body, so this page uses
 * the logo-only Lockup ("government-service" type) with the site's own logo
 * and no coat of arms, Official banner or ReportGov.
 *
 * Setup:
 *   npm install @nigerian-design-system/react @nigerian-design-system/styles
 *   import '@nigerian-design-system/styles'; // once, in your entry file
 */
import { useRef, useState, type FormEvent } from 'react';
import {
  Alert,
  Breadcrumb,
  Button,
  ErrorSummary,
  Footer,
  Header,
  Radio,
  RadioGroup,
  TextInput,
  type ErrorSummaryItem,
} from '@nigerian-design-system/react';

const LOGO = '/logo.svg';
const SITE_NAME = 'Lagos Community Library';

type Errors = Partial<Record<'fullName' | 'email' | 'collection', string>>;

function validate(form: FormData): Errors {
  const errors: Errors = {};
  if (!String(form.get('fullName') ?? '').trim()) {
    errors.fullName = 'Enter your full name';
  }
  const email = String(form.get('email') ?? '').trim();
  if (!email) {
    errors.email = 'Enter your email address';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter an email address in the right format, like name@example.com';
  }
  if (!form.get('collection')) {
    errors.collection = 'Select how you want to get your card';
  }
  return errors;
}

export function ServicePage({ device = 'desktop' }: { device?: 'desktop' | 'mobile' }) {
  const [errors, setErrors] = useState<Errors>({});
  const summaryRef = useRef<HTMLDivElement>(null);

  // Same order as the fields, same words as each field's message.
  const fieldIds = { fullName: '#full-name', email: '#email', collection: '#collection-branch' } as const;
  const summary: ErrorSummaryItem[] = (Object.keys(fieldIds) as (keyof Errors)[])
    .filter((key) => errors[key])
    .map((key) => ({ href: fieldIds[key], text: errors[key] }));

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(new FormData(event.currentTarget));
    setErrors(next);
    if (Object.keys(next).length > 0) {
      // Move focus to the summary after it renders.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // Send the form here.
  }

  return (
    <>
      {/* The header has no side padding of its own: put it in the page container. */}
      <div className="nds-container">
        <Header
          device={device}
          organisation={{
            type: 'government-service',
            name: SITE_NAME,
            href: '/',
            homeLabel: `${SITE_NAME} home`,
            logoSrc: LOGO,
            logoAlt: SITE_NAME,
          }}
          navigationItems={[
            { label: 'Home', href: '/' },
            { label: 'Membership', href: '/membership', current: true },
            { label: 'Events', href: '/events' },
            { label: 'Contact us', href: '/contact' },
          ]}
          showSearch
        />
      </div>

      <main className="nds-container page">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Membership', href: '/membership', parent: true },
          ]}
          current="Get a library card"
        />

        <h1>Get a library card</h1>
        <p className="lead">
          A library card lets you borrow up to 6 books at a time from any of our branches. It&apos;s free.
        </p>

        <Alert
          status="info"
          message="Have proof of your address ready. You'll need it to get your card."
        />

        <form className="form" noValidate onSubmit={handleSubmit}>
          <TextInput
            id="full-name"
            name="fullName"
            label="Full name"
            autoComplete="name"
            required
            errorMessage={errors.fullName}
          />
          <TextInput
            id="email"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            hint="We'll email you when your card is ready."
            required
            errorMessage={errors.email}
          />
          <TextInput
            id="phone"
            name="phone"
            label="Phone number"
            fieldType="phone"
            autoComplete="tel-national"
            optional
          />
          <RadioGroup legend="How do you want to get your card?" errorMessage={errors.collection}>
            <Radio
              id="collection-branch"
              name="collection"
              value="branch"
              label="Collect it from a branch"
              invalid={Boolean(errors.collection)}
            />
            <Radio
              id="collection-post"
              name="collection"
              value="post"
              label="Get it by post"
              invalid={Boolean(errors.collection)}
            />
          </RadioGroup>

          {summary.length > 0 && <ErrorSummary ref={summaryRef} errors={summary} />}

          <Button type="submit" variant="primary">
            Apply for a library card
          </Button>
        </form>
      </main>

      <Footer
        layout="compact"
        size="xl"
        data={{
          organisation: { name: SITE_NAME, href: '/', logoSrc: LOGO, logoWidth: 64, logoHeight: 40 },
          legal: [
            { type: 'link', label: 'Privacy policy', href: '/privacy' },
            { type: 'cookie-settings', label: 'Cookie settings' },
            { type: 'link', label: 'Accessibility statement', href: '/accessibility' },
          ],
          copyright: `© ${SITE_NAME}`,
        }}
      />
    </>
  );
}

/*
 * Page layout CSS. Tokens only; no nds-* class is restyled.
 *
 * .page { padding-block: var(--nds-layout-block-gap) var(--nds-layout-section-gap); }
 * .page > * + * { margin-top: var(--nds-layout-block-gap); }
 * .lead {
 *   font-size: var(--nds-typography-body-large-size);
 *   line-height: var(--nds-typography-body-large-line-height);
 *   letter-spacing: var(--nds-typography-body-large-letter-spacing);
 *   color: var(--nds-color-text-secondary);
 *   max-width: 40em;
 * }
 * .form { display: grid; gap: var(--nds-spacing-400); max-width: 40em; justify-items: start; }
 * .form > * { width: 100%; }
 * .form > .nds-button { width: auto; }
 */
