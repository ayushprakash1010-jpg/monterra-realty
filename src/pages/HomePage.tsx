import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import CorridorSchematic from '../components/CorridorSchematic';
import LandFaqSection from '../components/LandFaqSection';
import Reveal from '../components/Reveal';
import {
  demandDrivers,
  focusLocations,
  lifecycleCapabilities,
  lifestyleBenefits,
  marketFigures,
  monterraAdvantages,
  processSteps,
} from '../data/content';
import type { CorridorLocation } from '../data/properties';
import { usePageMeta } from '../hooks/usePageMeta';
import { responsiveImgProps } from '../utils/responsiveImage';

export default function HomePage() {
  usePageMeta({
    title: 'MONTERRA REALTY — Agricultural Land, Farmhouses & Second Homes in Karjat & Pali',
    description:
      'MONTERRA REALTY is a Mumbai-based real estate and property development advisory specialising in agricultural land, farmhouse development, and second homes across Karjat, Pali, and nearby destinations.',
    canonicalPath: '/',
  });

  const [activeCorridor, setActiveCorridor] = useState<CorridorLocation>('Karjat');

  return (
    <div>
      {/* SECTION 1: EDITORIAL HERO BANNER */}
      <section className="relative overflow-hidden bg-ivory pt-5 pb-8 sm:pt-8 sm:pb-10 lg:pt-10 lg:pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-5">
              <div className="hero-rise inline-flex items-center gap-2.5 border-b border-sand pb-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-sage-deep" />
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                  Mumbai • Karjat • Pali, Raigad
                </span>
              </div>

              <h1
                style={{ animationDelay: '70ms' }}
                className="hero-rise mt-4 text-[1.85rem] leading-[1.08] font-normal text-forest sm:text-5xl lg:text-[2.5rem] xl:text-[2.7rem]"
              >
                Your Second Home.
                <br /> Your Own Piece of Nature.
              </h1>

              <p
                style={{ animationDelay: '140ms' }}
                className="hero-rise mt-4 text-[15px] leading-relaxed text-charcoal sm:text-[17px]"
              >
                A Mumbai-based real estate advisory uniting property discovery, civil engineering,
                and documentation coordination for agricultural land, farmhouses, and second homes
                around Karjat, Pali (Raigad), and nearby destinations.
              </p>

              <div
                style={{ animationDelay: '210ms' }}
                className="hero-rise mt-6 flex flex-wrap items-center gap-3"
              >
                <Link
                  to="/properties"
                  viewTransition
                  className="inline-flex items-center gap-2 rounded-full border border-transparent bg-forest px-6 py-3 text-xs font-semibold tracking-wider uppercase text-ivory transition-all hover:bg-forest-mid active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  Explore Our Properties
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact#enquiry-form"
                  viewTransition
                  className="inline-flex items-center gap-2 rounded-full border border-forest/55 bg-transparent px-6 py-3 text-xs font-semibold tracking-wider uppercase text-forest transition-all hover:border-forest hover:bg-sand-soft active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                >
                  Talk to Our Team
                </Link>
              </div>

              <p
                style={{ animationDelay: '280ms' }}
                className="hero-rise mt-5 font-serif text-lg font-medium italic text-sage-deep"
              >
                Your space beyond the city.
              </p>
            </div>

            {/* Framed Architectural Hero Photograph */}
            <div className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-2xl border border-sand bg-sand-soft shadow-[0_24px_60px_-18px_rgba(20,56,34,0.18)]">
                <img
                  src="/images/hero-estate.webp"
                  {...responsiveImgProps('/images/hero-estate.webp', '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 58vw')}
                  alt="Illustrative contemporary stone and teak farmhouse veranda overlooking misty Sahyadri hills"
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  decoding="async"
                  className="hero-img-settle aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sand bg-ivory-card/95 px-5 py-2.5 text-xs text-charcoal-muted">
                  <span className="font-medium text-forest">
                    Western Ghats &amp; Sahyadri Foothill Living
                  </span>
                  <span>Illustrative visual · Discovery • Engineering • Verification</span>
                </div>
              </div>
            </div>
          </div>

          {/* Architectural Anchor Strip (visible inside 1440x900 desktop fold) */}
          <div className="mt-8 grid gap-4 rounded-xl border border-sand bg-sand-soft/55 px-5 py-4 text-sm sm:grid-cols-3 lg:mt-9">
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-lg font-medium text-ochre-ink tabular-nums">01</span>
              <span className="font-medium text-forest">
                Agricultural Land &amp; Farmhouse Plots
              </span>
            </div>
            <div className="flex items-baseline gap-3 sm:border-l sm:border-sand sm:pl-6">
              <span className="font-serif text-lg font-medium text-ochre-ink tabular-nums">02</span>
              <span className="font-medium text-forest">
                Civil Engineering &amp; Development Guidance
              </span>
            </div>
            <div className="flex items-baseline gap-3 sm:border-l sm:border-sand sm:pl-6">
              <span className="font-serif text-lg font-medium text-ochre-ink tabular-nums">03</span>
              <span className="font-medium text-forest">
                Coordinated Title &amp; Registration Support
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="order-2 lg:order-1 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-sand bg-sand-soft">
                  <img
                    src="/images/lifestyle-garden.webp"
                    {...responsiveImgProps('/images/lifestyle-garden.webp', '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 42vw')}
                    alt="Morning coffee on a shaded teakwood veranda looking out into a private mango orchard"
                    width={896}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover"
                  />
                </div>
              </div>

              <div className="order-1 lg:order-2 lg:col-span-7">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                  About MONTERRA REALTY
                </span>
                <h2 className="mt-3 text-3xl leading-[1.12] font-normal text-forest sm:text-4xl lg:text-[2.75rem]">
                  More Than Real Estate. A Better Way to Own Your Second Home.
                </h2>

                <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-charcoal-muted sm:text-base">
                  <p>
                    Discover a calmer rhythm beyond the city. Whether you are acquiring
                    agricultural land, purchasing a ready-to-own farmhouse, or building a bespoke
                    weekend retreat from the ground up, acquiring countryside property requires
                    understanding revenue records, road access, drainage, and structural planning.
                  </p>
                  <p>
                    MONTERRA REALTY brings civil engineers, construction professionals, and real
                    estate specialists into one unified advisory—guiding buyers from property
                    discovery and verification through architectural execution and handover.
                  </p>
                  <p>
                    With a primary focus on Karjat, Pali (Raigad), and surrounding destinations, we
                    make second-home ownership more accessible, organised, and transparent.
                  </p>
                </div>

                <div className="mt-8 grid gap-5 border-t border-sand pt-7 sm:grid-cols-3">
                  <div>
                    <p className="font-serif text-2xl font-medium text-forest">Integrated</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-charcoal-muted">
                      Real estate discovery paired directly with civil engineering insight.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-medium text-forest">Regional Focus</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-charcoal-muted">
                      Ground familiarity across Karjat, Pali (Raigad) &amp; neighbouring destinations.
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-medium text-forest">Built or Ready</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-charcoal-muted">
                      Guidance whether buying land, a ready villa, or building ground up.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: THE SECOND HOME LIFESTYLE (Soft Sand Break) */}
      <section className="border-y border-sand bg-sand-soft/45 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid items-end gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                  The Countryside Lifestyle
                </span>
                <h2 className="mt-3 text-3xl leading-[1.12] font-normal text-forest sm:text-4xl lg:text-[2.75rem]">
                  Life Beyond the City. Space to Breathe, Time to Live.
                </h2>
                <p className="mt-5 text-[15px] leading-relaxed text-charcoal-muted sm:text-base">
                  Metropolitan routines leave little room for silence or open skies. A countryside
                  home offers an intentional shift—waking up to greenery, lingering over morning
                  coffee in an open garden, and sharing meaningful weekends with family.
                </p>
                <p className="mt-3 font-serif text-xl font-medium italic text-forest">
                  A second home is not just another property. It is a different way of experiencing
                  life.
                </p>
              </div>

              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-sand bg-ivory-card">
                  <img
                    src="/images/modern-retreat.webp"
                    {...responsiveImgProps('/images/modern-retreat.webp', '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 50vw')}
                    alt="Sunlit courtyard holiday residence with frangipani trees and Sahyadri hill backdrop"
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* 6 Lifestyle Pillars — Architectural Ruled Matrix */}
          <Reveal delayMs={90}>
            <div className="mt-14 grid border-t border-l border-sand sm:grid-cols-2 lg:grid-cols-3">
              {lifestyleBenefits.map((item) => (
                <div
                  key={item.number}
                  className="border-r border-b border-sand bg-ivory-card p-6 sm:p-8"
                >
                  <span className="font-serif text-xl font-semibold text-ochre-ink tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="mt-2.5 text-2xl font-medium text-forest">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 4: FOCUS LOCATIONS (Lead with destination & engineering trust before macro stats) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                  Our Focus Locations
                </span>
                <h2 className="mt-3 text-3xl leading-[1.12] font-normal text-forest sm:text-4xl lg:text-[2.75rem]">
                  Your Countryside Home, Closer to Mumbai.
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-charcoal-muted">
                  Headquartered in Mumbai, MONTERRA REALTY concentrates on property opportunities
                  around Karjat, Pali (Raigad), and neighbouring countryside belts—giving you an
                  accessible escape while staying connected to the metropolitan region.
                </p>
                <p className="mt-6 border-l-2 border-ochre-ink pl-4 text-sm italic text-charcoal-muted">
                  Every property is evaluated on its individual location, ownership status, road
                  access, and permitted land use.
                </p>
              </div>
              <div className="lg:col-span-5">
                <CorridorSchematic
                  activeCorridor={activeCorridor}
                  onSelectCorridor={setActiveCorridor}
                />
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={90}>
            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {focusLocations.map((loc) => {
                const corridorQuery =
                  loc.id === 'karjat'
                    ? 'Karjat'
                    : loc.id === 'pali'
                      ? 'Pali'
                      : 'Nearby Destinations';
                return (
                  <Link
                    key={loc.id}
                    to={`/properties?corridor=${encodeURIComponent(corridorQuery)}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-ivory-card transition-all hover:-translate-y-0.5 hover:border-sage hover:shadow-[0_20px_40px_-20px_rgba(20,56,34,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                  >
                    <div className="overflow-hidden">
                      <img
                        src={loc.image}
                        {...responsiveImgProps(loc.image, '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 33vw')}
                        alt={loc.imageAlt}
                        width={1376}
                        height={768}
                        loading="lazy"
                        decoding="async"
                        className="editorial-img aspect-[16/10] w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-sage-deep">
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{loc.subtitle}</span>
                      </div>
                      <h3 className="mt-2 text-3xl font-medium text-forest">{loc.name}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-muted">
                        {loc.description}
                      </p>
                      <ul className="mt-5 space-y-1.5 border-t border-sand pt-4 text-[13px] font-medium text-forest">
                        {loc.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-ochre-ink" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase text-forest transition-colors group-hover:text-sage-deep">
                        <span>Explore {loc.name} Properties</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 5: COMBINED ADVANTAGE & ENGINEERING EXPERTISE */}
      <section className="border-y border-sand bg-sand-soft/55 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-2xl border border-sand bg-ivory-card">
                  <img
                    src="/images/engineering-planning.webp"
                    {...responsiveImgProps('/images/engineering-planning.webp', '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 50vw')}
                    alt="Architectural contour site survey plans with stone and timber swatches on a pavilion desk"
                    width={1200}
                    height={896}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                  Why MONTERRA REALTY &amp; Technical Depth
                </span>
                <h2 className="mt-3 text-3xl leading-[1.12] font-normal text-forest sm:text-4xl">
                  Combining Real Estate Knowledge with Construction Expertise.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-charcoal-muted">
                  Supported by professionals experienced in civil engineering, site planning, and
                  property execution, we ensure you have technical clarity at every critical stage:
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {lifecycleCapabilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-lg border border-sand bg-ivory-card/90 p-3 text-[13px] leading-relaxed font-medium text-charcoal"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* 6 Pillars Grid */}
          <Reveal delayMs={90}>
            <div className="mt-14 border-t border-sand pt-12">
              <h3 className="text-2xl font-normal text-forest sm:text-3xl">
                The Right Expertise. The Right Guidance. A Simpler Property Journey.
              </h3>
              <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {monterraAdvantages.map((adv) => (
                  <div
                    key={adv.title}
                    className="rounded-xl border border-sand bg-ivory-card p-6 transition-colors hover:border-sage"
                  >
                    <h4 className="font-serif text-2xl font-medium text-forest">{adv.title}</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                      {adv.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: OUR 5-STEP PROCESS */}
      <section className="py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                How We Work
              </span>
              <h2 className="mt-3 text-3xl leading-[1.12] font-normal text-forest sm:text-4xl lg:text-[2.75rem]">
                From Finding Land to Building Your Dream Home.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {processSteps.map((step, index) => (
                <div
                  key={step.step}
                  className="relative flex flex-col border-t-2 border-forest/25 pt-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-semibold text-ochre-ink tabular-nums">
                      {step.step}
                    </span>
                    {index < processSteps.length - 1 && (
                      <ArrowRight className="hidden h-4 w-4 text-sage lg:block" />
                    )}
                  </div>
                  <h3 className="mt-3 text-xl font-medium text-forest">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: WHY SECOND HOMES ARE GAINING ATTENTION (DARK FOREST EDITORIAL BAND) */}
      <section className="bg-forest py-16 text-ivory lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Demand Drivers Column */}
              <div className="lg:col-span-7">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sand">
                  Market Perspective
                </span>
                <h2 className="mt-3 text-3xl leading-[1.12] font-medium text-ivory sm:text-4xl lg:text-[2.75rem]">
                  The Growing Appeal of Second Homes in India
                </h2>
                <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-ivory/80">
                  Changing work patterns and a desire for greener, lower-density environments have
                  shifted second homes from an occasional luxury into a thoughtful lifestyle choice
                  and long-term holding consideration.
                </p>

                <div className="mt-9 divide-y divide-ivory/15 border-y border-ivory/15">
                  {demandDrivers.map((driver) => (
                    <div key={driver.number} className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                      <div className="sm:col-span-1">
                        <span className="font-serif text-xl font-medium text-ochre tabular-nums">
                          {driver.number}
                        </span>
                      </div>
                      <div className="sm:col-span-11">
                        <h3 className="text-xl font-medium tracking-normal text-ivory">
                          {driver.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-ivory/80">
                          {driver.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Market Figures Ledger (Second-home segment benchmarks only; stale 2023 residential volume omitted) */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-ivory/20 bg-forest-mid/75 p-6 sm:p-8">
                  <span className="text-xs font-semibold tracking-[0.18em] uppercase text-sand">
                    Industry Context
                  </span>

                  <div className="mt-6 flex flex-col gap-6">
                    {marketFigures.map((fig, index) => (
                      <div
                        key={fig.value}
                        className={index > 0 ? 'border-t border-ivory/15 pt-6' : ''}
                      >
                        <p className="font-serif text-4xl font-normal text-sand-soft tabular-nums sm:text-5xl">
                          {fig.value}
                        </p>
                        <p className="mt-2 text-sm font-medium text-ivory">{fig.label}</p>
                        <p className="mt-1 text-[13px] text-ivory/75">{fig.source}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 rounded-xl border border-ivory/15 bg-forest/70 p-4 text-[13px] leading-relaxed text-ivory/85">
                    <strong className="font-semibold text-sand">Scope &amp; Disclosure:</strong>{' '}
                    Figures reflect external ANAROCK estimates cited by Outlook Money for the
                    national luxury second-home segment. They are not specific to agricultural land
                    or the Karjat–Pali (Raigad) market, and do not guarantee future appreciation or
                    investment returns.
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 8: LAND BUYER'S DUE DILIGENCE & FAQ */}
      <section className="border-t border-sand bg-sand-soft/40 py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                  Due Diligence &amp; Clarity
                </span>
                <h2 className="mt-3 text-3xl leading-[1.12] font-normal text-forest sm:text-4xl">
                  Common Questions Before Acquiring Land or a Second Home.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-muted">
                  Clear information upfront prevents complications later. Explore how MONTERRA
                  REALTY approaches eligibility, 7/12 records, and civil feasibility across Karjat
                  and Pali (Raigad).
                </p>
                <div className="mt-6">
                  <Link
                    to="/services#documentation-legal"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:text-sage-deep"
                  >
                    View Documentation Services
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7">
                <LandFaqSection />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9: HOME CLOSING CTA */}
      <section className="relative overflow-hidden bg-charcoal text-ivory">
        <img
          src="/images/closing-dusk.webp"
          {...responsiveImgProps('/images/closing-dusk.webp', '(max-width: 639px) 320px, 100vw')}
          alt="Illustrative lantern-lit countryside farmhouse porch overlooking hills at dusk"
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
          className="closing-parallax absolute inset-0 h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/50 to-charcoal/15" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sand">
              Begin Your Search
            </span>
            <h2 className="mt-3 text-4xl leading-[1.08] font-medium text-ivory sm:text-5xl">
              Make Room for a Different Kind of Living.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ivory/85">
              A place to escape the routine. A space to reconnect with nature. A property you can
              call your own. Let MONTERRA REALTY help you explore your next second home.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/properties"
                className="inline-flex items-center gap-2 rounded-full border border-transparent bg-ivory px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:bg-sand-soft"
              >
                Explore Properties
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/60 px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-ivory/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand"
              >
                Talk to Our Team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
