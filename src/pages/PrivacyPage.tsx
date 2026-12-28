import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export default function PrivacyPage() {
  usePageMeta({
    title: 'Privacy Policy & Terms of Use | MONTERRA REALTY',
    description:
      'Learn how MONTERRA REALTY handles enquiry information, consultation consent, and advisory disclaimers for agricultural land, farmhouses, and second homes.',
    canonicalPath: '/privacy',
  });

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-sand bg-ivory pt-10 pb-10 lg:pt-14 lg:pb-12">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
            Privacy &amp; Advisory Terms
          </span>
          <h1 className="mt-3 text-4xl leading-[1.08] font-normal text-forest sm:text-5xl">
            Privacy Policy &amp; Terms of Use.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
            How {siteConfig.brandName} handles consultation enquiry details, communication consent,
            and informational real estate disclosures.
          </p>
        </div>
      </section>

      {/* Policy Sections */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-5 sm:px-8">
          <article className="rounded-2xl border border-sand bg-ivory-card p-6 sm:p-8">
            <h2 className="text-2xl font-medium text-forest">
              1. Enquiry Information &amp; Purpose of Collection
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              When you submit the enquiry form on this website or initiate a WhatsApp or email
              enquiry, {siteConfig.brandName} collects the contact and preference details you
              voluntarily provide—such as your full name, mobile number, email address, preferred
              property corridor, property category, approximate budget, and project notes. This
              information is used solely to review your request, coordinate site visits, and respond
              with relevant advisory information.
            </p>
          </article>

          <article className="rounded-2xl border border-sand bg-ivory-card p-6 sm:p-8">
            <h2 className="text-2xl font-medium text-forest">
              2. Consent, Confidentiality &amp; Data Handling
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              By submitting an enquiry, you consent to {siteConfig.brandName} contacting you by
              phone, WhatsApp, or email regarding your specific property or development brief. We
              treat client enquiries confidentially and do not sell, rent, or trade your personal
              contact details to unrelated third parties. Online enquiry form submissions are
              transmitted via third-party processor{' '}
              <a
                href="https://formsubmit.co/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-forest underline underline-offset-4 hover:text-sage-deep"
              >
                FormSubmit
              </a>{' '}
              solely to deliver your brief to our advisory desk email ({siteConfig.email}).
            </p>
          </article>

          <article className="rounded-2xl border border-sand bg-ivory-card p-6 sm:p-8">
            <h2 className="text-2xl font-medium text-forest">
              3. Illustrative Formats &amp; Property Disclaimers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              Sample showcase layouts, approximate travel-time indications, area conversion tools,
              and general FAQ notes displayed on this site are provided for general informational
              reference only. Only verified documentation, ownership records, approach-road rights,
              approvals, and permitted land uses applicable to a specific live property are shared
              during formal consultation and independent legal due diligence.
            </p>
          </article>

          <article className="rounded-2xl border border-sand bg-ivory-card p-6 sm:p-8">
            <h2 className="text-2xl font-medium text-forest">
              4. Ownership Rules &amp; Market Benchmarks
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              Agricultural land purchases, plot subdivisions, and farmhouse construction across
              Karjat, Pali (Raigad), and surrounding destinations are governed by applicable
              Maharashtra tenancy, revenue, and local development regulations. Buyers are advised to
              obtain independent verification through qualified legal advocates before executing any
              transaction. Third-party industry figures referenced on the website reflect external
              published estimates and do not constitute investment advice or guaranteed returns.
            </p>
          </article>

          <article className="rounded-2xl border border-sand bg-ivory-card p-6 sm:p-8">
            <h2 className="text-2xl font-medium text-forest">
              5. Updates or Removal Requests
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
              To update, correct, or request deletion of enquiry details you previously shared,
              reach our advisory desk at{' '}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-forest underline underline-offset-4 hover:text-sage-deep"
              >
                {siteConfig.email}
              </a>{' '}
              or call{' '}
              <a
                href={siteConfig.phoneHref}
                className="font-medium text-forest underline underline-offset-4 hover:text-sage-deep tabular-nums"
              >
                {siteConfig.phoneDisplay}
              </a>
              .
            </p>
            <div className="mt-6">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid"
              >
                Return to Contact Us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
