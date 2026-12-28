import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Building2,
  Check,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from 'lucide-react';
import CorridorSchematic from '../components/CorridorSchematic';
import type { CorridorLocation } from '../data/properties';
import { siteConfig } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

const interestOptions = [
  'Agricultural Land',
  'Farmhouse Plot',
  'Ready Farmhouse',
  'Second Home',
  'Farmhouse Construction',
  'Residential / Commercial Property',
];

const locationOptions = ['Karjat', 'Pali', 'Nearby Destinations', 'Open to Recommendations'];

const budgetOptions = [
  'Under ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  '₹1 Crore – ₹2.5 Crore',
  '₹2.5 Crore – ₹5 Crore',
  'Above ₹5 Crore',
  'Discuss During Consultation',
];

interface FormState {
  fullName: string;
  mobileNumber: string;
  email: string;
  preferredLocation: string;
  interestedIn: string;
  budget: string;
  message: string;
}

function getInitialContactState(searchParams: URLSearchParams): {
  form: FormState;
  corridor: CorridorLocation | '';
} {
  const property = searchParams.get('property');
  const location = searchParams.get('location');
  const interest = searchParams.get('interest');
  const service = searchParams.get('service');

  const form: FormState = {
    fullName: '',
    mobileNumber: '',
    email: '',
    preferredLocation: '',
    interestedIn: '',
    budget: 'Discuss During Consultation',
    message: '',
  };
  let corridor: CorridorLocation | '' = '';

  if (location && locationOptions.includes(location)) {
    form.preferredLocation = location;
    if (location === 'Karjat' || location === 'Pali' || location === 'Nearby Destinations') {
      corridor = location;
    }
  }
  const interestSource = interest || service;
  if (interestSource) {
    const lower = interestSource.toLowerCase();
    const exact = interestOptions.find((opt) => opt.toLowerCase() === lower);
    const partial = interestOptions.find((opt) => lower.includes(opt.toLowerCase()));
    const keywordMap: [string, string][] = [
      ['ready farmhouse', 'Ready Farmhouse'],
      ['farmhouse construction', 'Farmhouse Construction'],
      ['farmhouse land', 'Farmhouse Plot'],
      ['farmhouse plot', 'Farmhouse Plot'],
      ['agricultural', 'Agricultural Land'],
      ['second home', 'Second Home'],
      ['holiday home', 'Second Home'],
      ['residential', 'Residential / Commercial Property'],
      ['commercial', 'Residential / Commercial Property'],
    ];
    const mapped = keywordMap.find(([k]) => lower.includes(k))?.[1];
    if (exact) {
      form.interestedIn = exact;
    } else if (partial) {
      form.interestedIn = partial;
    } else if (mapped) {
      form.interestedIn = mapped;
    }
  }
  if (property) {
    form.message = `Hello MONTERRA REALTY team, I would like verified details and site-visit availability regarding: ${property}.`;
  } else if (service) {
    form.message = `Hello MONTERRA REALTY team, I would like to discuss your service: ${service}.`;
  }

  return { form, corridor };
}

export default function ContactPage() {
  usePageMeta({
    title: 'Contact Us — Schedule a Site Visit or Consultation | MONTERRA REALTY',
    description:
      'Connect with MONTERRA REALTY in Mumbai to explore verified agricultural land, farmhouse plots, construction, and weekend villas in Karjat and Pali.',
    canonicalPath: '/contact',
  });

  const [searchParams] = useSearchParams();
  return <ContactPageContent key={searchParams.toString()} searchParams={searchParams} />;
}

function ContactPageContent({ searchParams }: { searchParams: URLSearchParams }) {
  const initial = getInitialContactState(searchParams);
  const [selectedMapCorridor, setSelectedMapCorridor] = useState<CorridorLocation | ''>(
    initial.corridor,
  );
  const [form, setForm] = useState<FormState>(initial.form);
  const [honey, setHoney] = useState('');

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formRecordedOnServer, setFormRecordedOnServer] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);

  // Move focus & scroll smoothly into view when submission result appears (critical on mobile)
  useEffect(() => {
    if (!submittedSummary || !resultRef.current) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultRef.current.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    resultRef.current.focus({ preventScroll: true });
  }, [submittedSummary]);

  const validate = (data: FormState): Partial<Record<keyof FormState, string>> => {
    const newErrors: Partial<Record<keyof FormState, string>> = {};
    if (!data.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }
    const rawPhone = data.mobileNumber.trim();
    const digits = rawPhone.replace(/\D/g, '');
    const coreTen = digits.length > 10 ? digits.slice(-10) : digits;
    const isRepeatedDigits = /^(\d)\1+$/.test(coreTen);
    const isSequentialFake =
      '01234567890'.includes(coreTen) ||
      '9876543210'.includes(coreTen) ||
      coreTen === '0987654321';
    if (
      !rawPhone ||
      /[a-zA-Z]/.test(rawPhone) ||
      digits.length < 10 ||
      digits.length > 13 ||
      isRepeatedDigits ||
      isSequentialFake
    ) {
      newErrors.mobileNumber =
        'Please enter a valid 10-digit mobile number (numbers only, optional +91).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    setErrors(newErrors);
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const fd = new FormData(e.currentTarget);
    const snapshot: FormState = {
      fullName: String(fd.get('fullName') ?? form.fullName),
      mobileNumber: String(fd.get('mobileNumber') ?? form.mobileNumber),
      email: String(fd.get('email') ?? form.email),
      preferredLocation: String(fd.get('preferredLocation') ?? form.preferredLocation),
      interestedIn: form.interestedIn,
      budget: String(fd.get('budget') ?? form.budget),
      message: String(fd.get('message') ?? form.message),
    };
    const honeyValue = String(fd.get('_honey') ?? honey);

    const validationErrors = validate(snapshot);
    const firstErrorField = (['fullName', 'mobileNumber', 'email'] as const).find(
      (key) => validationErrors[key],
    );
    if (firstErrorField) {
      const el = document.getElementById(firstErrorField);
      if (el) {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
        el.focus({ preventScroll: true });
      }
      return;
    }

    setForm(snapshot);
    setIsSubmitting(true);
    let recorded = false;
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 12000);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          'Full Name': snapshot.fullName.trim(),
          'Mobile Number': snapshot.mobileNumber.trim(),
          'Email Address': snapshot.email.trim(),
          'Preferred Location': snapshot.preferredLocation || 'Not specified',
          'Interested In': snapshot.interestedIn || 'Not specified',
          'Approximate Budget': snapshot.budget,
          Message: snapshot.message.trim() || 'N/A',
          _subject: `New Enquiry — ${snapshot.interestedIn || 'General'} (${snapshot.fullName.trim()})`,
          _replyto: snapshot.email.trim(),
          _template: 'table',
          _honey: honeyValue,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        success?: boolean | string;
        message?: string;
      } | null;
      recorded = res.ok && (data?.success === true || data?.success === 'true');
      if (!recorded && data?.message) {
        console.warn('Form submission not delivered:', data.message);
      }
    } catch {
      recorded = false;
    } finally {
      window.clearTimeout(timeoutId);
      setFormRecordedOnServer(recorded);
      setSubmittedSummary(snapshot);
      setIsSubmitting(false);
    }
  };

  const formatSummaryText = (data: FormState) =>
    [
      'MONTERRA REALTY — Property & Consultation Enquiry',
      `Full Name: ${data.fullName}`,
      `Mobile Number: ${data.mobileNumber}`,
      `Email Address: ${data.email}`,
      `Preferred Location: ${data.preferredLocation || 'Not specified'}`,
      `Interested In: ${data.interestedIn || 'Not specified'}`,
      `Approximate Budget: ${data.budget}`,
      `Message: ${data.message || 'N/A'}`,
    ].join('\n');

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    await navigator.clipboard.writeText(formatSummaryText(submittedSummary));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getWhatsAppUrl = (data: FormState) => {
    const encoded = encodeURIComponent(formatSummaryText(data));
    if (siteConfig.whatsappDigits) {
      return `https://wa.me/${siteConfig.whatsappDigits}?text=${encoded}`;
    }
    return `https://wa.me/?text=${encoded}`;
  };

  const getMailtoUrl = (data: FormState) => {
    const subject = encodeURIComponent(
      `Property Enquiry from ${data.fullName} — ${data.interestedIn || 'General'}`,
    );
    const body = encodeURIComponent(formatSummaryText(data));
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const directWhatsAppUrl = siteConfig.whatsappDigits
    ? `https://wa.me/${siteConfig.whatsappDigits}?text=${encodeURIComponent(
        'Hello MONTERRA REALTY team, I would like to discuss agricultural land, farmhouse plots, or second homes in Karjat & Pali (Raigad).',
      )}`
    : undefined;

  const inputBaseClass =
    'mt-2 w-full rounded-lg border border-border-strong bg-ivory px-4 py-3 text-base sm:text-sm text-charcoal placeholder:text-charcoal-muted/70 focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70';

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-sand bg-ivory pt-10 pb-10 lg:pt-14 lg:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
              Contact Us
            </span>
            <h1 className="mt-3 text-4xl leading-[1.08] font-normal text-forest sm:text-5xl">
              Let&apos;s Find Your Place Beyond the City.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Whether you are exploring agricultural land, planning to purchase a ready farmhouse,
              or considering building a second home from the ground up, connect with MONTERRA
              REALTY to share your goals.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Advisory Info & Map Context */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-sand bg-ivory-card p-6 sm:p-8">
                <span className="text-xs font-semibold tracking-[0.18em] uppercase text-sage-deep">
                  Get in Touch
                </span>
                <h2 className="mt-2 text-3xl font-medium text-forest">{siteConfig.brandName}</h2>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-semibold text-forest">Headquarters</p>
                      <p className="text-charcoal-muted">{siteConfig.officeAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-semibold text-forest">Primary Property Locations</p>
                      <p className="text-charcoal-muted">{siteConfig.primaryLocations}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-semibold text-forest">Phone</p>
                      {siteConfig.phoneHref ? (
                        <a
                          href={siteConfig.phoneHref}
                          className="text-charcoal-muted underline-offset-4 hover:text-forest hover:underline"
                        >
                          {siteConfig.phoneDisplay}
                        </a>
                      ) : (
                        <p className="text-charcoal-muted tabular-nums">{siteConfig.phoneDisplay}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                    <div>
                      <p className="font-semibold text-forest">Email</p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="text-charcoal-muted underline-offset-4 hover:text-forest hover:underline"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-sand pt-4">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage-deep" />
                    <div>
                      <p className="font-semibold text-forest">Consultation Hours</p>
                      <p className="text-[13px] leading-relaxed text-charcoal-muted">
                        {siteConfig.consultationHours}
                      </p>
                    </div>
                  </div>

                  {directWhatsAppUrl && (
                    <div className="pt-2">
                      <a
                        href={directWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-card"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Chat on WhatsApp
                      </a>
                    </div>
                  )}
                </div>
              </div>

              <CorridorSchematic
                activeCorridor={selectedMapCorridor}
                onSelectCorridor={(loc) => {
                  setSelectedMapCorridor(loc);
                  setForm((prev) => ({ ...prev, preferredLocation: loc }));
                }}
              />
            </div>

            {/* Right: Enquiry Form */}
            <div className="lg:col-span-7">
              <div
                id="enquiry-form"
                className="scroll-mt-24 rounded-2xl border border-sand bg-ivory-card p-6 sm:p-10"
              >
                {submittedSummary ? (
                  <div
                    ref={resultRef}
                    tabIndex={-1}
                    role="status"
                    aria-live="polite"
                    className="animate-fade-in scroll-mt-24 space-y-6 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                  >
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${
                        formRecordedOnServer
                          ? 'bg-forest text-ivory'
                          : 'bg-sand-soft text-ochre-ink ring-1 ring-ochre-ink/40'
                      }`}
                    >
                      {formRecordedOnServer ? (
                        <Check className="h-6 w-6" />
                      ) : (
                        <AlertCircle className="h-6 w-6" />
                      )}
                    </div>
                    <div>
                      <span
                        className={`text-xs font-semibold tracking-[0.18em] uppercase ${
                          formRecordedOnServer ? 'text-sage-deep' : 'text-ochre-ink'
                        }`}
                      >
                        {formRecordedOnServer
                          ? 'Enquiry Received'
                          : 'Not Sent Yet — Choose a Channel'}
                      </span>
                      <h2 className="mt-2 text-3xl font-medium text-forest">
                        {formRecordedOnServer
                          ? `Thank You, ${submittedSummary.fullName}.`
                          : `Almost Done, ${submittedSummary.fullName}.`}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                        {formRecordedOnServer
                          ? 'Your enquiry has been sent to our advisory desk. You can also connect right away via WhatsApp or email below.'
                          : "Email delivery isn't confirmed yet—please tap WhatsApp or Email App below so your enquiry reaches our team directly (nothing has been lost)."}
                      </p>
                    </div>

                    <div className="rounded-xl border border-sand bg-ivory p-5 text-sm">
                      <dl className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                            Mobile Number
                          </dt>
                          <dd className="font-medium text-forest tabular-nums">
                            {submittedSummary.mobileNumber}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                            Email Address
                          </dt>
                          <dd className="font-medium text-forest">{submittedSummary.email}</dd>
                        </div>
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                            Preferred Location
                          </dt>
                          <dd className="font-medium text-forest">
                            {submittedSummary.preferredLocation || 'Not specified'}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                            Interested In
                          </dt>
                          <dd className="font-medium text-forest">
                            {submittedSummary.interestedIn || 'Not specified'}
                          </dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                            Approximate Budget
                          </dt>
                          <dd className="font-medium text-forest">{submittedSummary.budget}</dd>
                        </div>
                        {submittedSummary.message && (
                          <div className="sm:col-span-2">
                            <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                              Notes
                            </dt>
                            <dd className="mt-1 text-charcoal-muted">{submittedSummary.message}</dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a
                        href={getWhatsAppUrl(submittedSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid"
                      >
                        <MessageSquare className="h-4 w-4" />
                        Send via WhatsApp
                      </a>
                      <a
                        href={getMailtoUrl(submittedSummary)}
                        className="inline-flex items-center gap-2 rounded-full border border-forest px-5 py-3 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:bg-sand-soft"
                      >
                        <Mail className="h-4 w-4" />
                        Open in Email App
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 rounded-full border border-sand px-5 py-3 text-xs font-semibold tracking-wider uppercase text-charcoal transition-colors hover:bg-sand-soft"
                      >
                        <Copy className="h-4 w-4" />
                        {copied ? 'Copied Brief' : 'Copy Summary'}
                      </button>
                    </div>

                    <div className="border-t border-sand pt-4">
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="text-xs font-semibold tracking-wider uppercase text-sage-deep hover:text-forest"
                      >
                        ← Edit or Submit Another Enquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    method="POST"
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-6"
                  >
                    <input
                      type="text"
                      name="_honey"
                      value={honey}
                      onChange={(e) => setHoney(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                    <input type="hidden" name="interestedIn" value={form.interestedIn} />
                    <div>
                      <span className="text-xs font-semibold tracking-[0.18em] uppercase text-sage-deep">
                        Enquiry Form
                      </span>
                      <h2 className="mt-2 text-3xl font-medium text-forest">
                        Share Your Requirements
                      </h2>
                      <p className="mt-1.5 text-sm text-charcoal-muted">
                        Tell us your preferred corridor, property goal, and timeline so our team can
                        prepare relevant options.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* 1. Full Name */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-semibold tracking-wider uppercase text-forest"
                        >
                          Full Name <span className="text-ochre-ink">*</span>
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          required
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                          value={form.fullName}
                          onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                          placeholder="e.g., Rohan Kulkarni"
                          className={inputBaseClass}
                        />
                        {errors.fullName && (
                          <p id="fullName-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      {/* 2. Mobile Number */}
                      <div>
                        <label
                          htmlFor="mobileNumber"
                          className="block text-xs font-semibold tracking-wider uppercase text-forest"
                        >
                          Mobile Number <span className="text-ochre-ink">*</span>
                        </label>
                        <input
                          id="mobileNumber"
                          name="mobileNumber"
                          type="tel"
                          autoComplete="tel"
                          required
                          aria-invalid={Boolean(errors.mobileNumber)}
                          aria-describedby={errors.mobileNumber ? 'mobileNumber-error' : undefined}
                          value={form.mobileNumber}
                          onChange={(e) => setForm((prev) => ({ ...prev, mobileNumber: e.target.value }))}
                          placeholder="+91 98XXX XXXXX"
                          className={inputBaseClass}
                        />
                        {errors.mobileNumber && (
                          <p id="mobileNumber-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                            {errors.mobileNumber}
                          </p>
                        )}
                      </div>

                      {/* 3. Email Address */}
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-semibold tracking-wider uppercase text-forest"
                        >
                          Email Address <span className="text-ochre-ink">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          required
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          value={form.email}
                          onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="you@domain.com"
                          className={inputBaseClass}
                        />
                        {errors.email && (
                          <p id="email-error" role="alert" className="mt-1 text-xs font-medium text-red-700">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* 4. Preferred Property Location */}
                      <div>
                        <label
                          htmlFor="preferredLocation"
                          className="block text-xs font-semibold tracking-wider uppercase text-forest"
                        >
                          Preferred Property Location
                        </label>
                        <div className="relative mt-2">
                          <select
                            id="preferredLocation"
                            name="preferredLocation"
                            value={form.preferredLocation}
                            onChange={(e) => {
                              const val = e.target.value;
                              setForm((prev) => ({ ...prev, preferredLocation: val }));
                              if (
                                val === 'Karjat' ||
                                val === 'Pali' ||
                                val === 'Nearby Destinations'
                              ) {
                                setSelectedMapCorridor(val);
                              } else {
                                setSelectedMapCorridor('');
                              }
                            }}
                            className="w-full appearance-none rounded-lg border border-border-strong bg-ivory py-3 pr-10 pl-4 text-base text-charcoal focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 sm:text-sm"
                          >
                            <option value="">Select a location (optional)</option>
                            {locationOptions.map((loc) => (
                              <option key={loc} value={loc}>
                                {loc}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
                          />
                        </div>
                      </div>

                      {/* 6. Approximate Budget */}
                      <div>
                        <label
                          htmlFor="budget"
                          className="block text-xs font-semibold tracking-wider uppercase text-forest"
                        >
                          Approximate Budget
                        </label>
                        <div className="relative mt-2">
                          <select
                            id="budget"
                            name="budget"
                            value={form.budget}
                            onChange={(e) => setForm((prev) => ({ ...prev, budget: e.target.value }))}
                            className="w-full appearance-none rounded-lg border border-border-strong bg-ivory py-3 pr-10 pl-4 text-base text-charcoal focus-visible:border-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 sm:text-sm"
                          >
                            {budgetOptions.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            aria-hidden="true"
                            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-muted"
                          />
                        </div>
                      </div>

                      {/* 5. Interested In */}
                      <div className="sm:col-span-2">
                        <span className="block text-xs font-semibold tracking-wider uppercase text-forest">
                          Interested In
                        </span>
                        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {interestOptions.map((option) => {
                            const active = form.interestedIn === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setForm((prev) => ({ ...prev, interestedIn: option }))}
                                className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-left text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
                                  active
                                    ? 'border-forest bg-forest text-ivory'
                                    : 'border-border-strong bg-ivory text-charcoal hover:border-forest'
                                }`}
                              >
                                <span>{option}</span>
                                {active && <Check className="h-3.5 w-3.5 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* 7. Message */}
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="message"
                          className="block text-xs font-semibold tracking-wider uppercase text-forest"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={4}
                          value={form.message}
                          onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                          placeholder="Share any preferred plot size, number of bedrooms, construction timeline, or questions..."
                          className={inputBaseClass}
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-4 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory-card disabled:opacity-70 sm:w-auto"
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Your Enquiry'}
                        <Send className="h-3.5 w-3.5" />
                      </button>
                      <p className="text-[13px] leading-relaxed text-charcoal-muted">
                        By submitting this enquiry, you consent to MONTERRA REALTY contacting you
                        regarding your request in line with our{' '}
                        <Link
                          to="/privacy"
                          className="font-medium text-forest underline underline-offset-4 hover:text-sage-deep"
                        >
                          Privacy &amp; Terms
                        </Link>
                        . All enquiries are reviewed confidentially within one business day.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Closing Statement */}
          <div className="mt-16 border-t border-sand pt-12 text-center">
            <h2 className="text-3xl font-normal text-forest sm:text-4xl">
              Your Second Home Journey Begins Here.
            </h2>
            <p className="mt-2 font-serif text-xl font-medium italic text-sage-deep">
              Let&apos;s explore the possibilities together.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
