import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import AreaConverter from '../components/AreaConverter';
import EditorialDiagram from '../components/EditorialDiagrams';
import Reveal from '../components/Reveal';
import { servicesList } from '../data/content';
import { usePageMeta } from '../hooks/usePageMeta';
import { responsiveImgProps } from '../utils/responsiveImage';

export default function ServicesPage() {
  usePageMeta({
    title: 'Our Services — Agricultural Land, Construction & Documentation | MONTERRA REALTY',
    description:
      'Explore MONTERRA REALTY services: agricultural land buying and selling, farmhouse plots, civil engineering and construction, second homes, and legal coordination around Karjat and Pali.',
    canonicalPath: '/services',
  });

  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-sand bg-ivory pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
                Our Services
              </span>
              <h1 className="mt-3 text-4xl leading-[1.08] font-normal text-forest sm:text-5xl lg:text-[2.85rem]">
                Complete Property &amp; Farmhouse Solutions Under One Roof.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-charcoal-muted">
                MONTERRA REALTY offers integrated real estate advisory, land acquisition, civil
                engineering, and construction coordination tailored for agricultural land,
                farmhouses, and second homes around Karjat, Pali (Raigad), and nearby corridors.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-charcoal-muted">
                Every mandate is structured to support you smoothly—from evaluating site
                feasibility and coordinating revenue verification to architectural execution and
                handover.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-sand bg-sand-soft">
                <img
                  src="/images/services-hero.webp"
                  {...responsiveImgProps('/images/services-hero.webp', '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 50vw')}
                  alt="Illustrative teak and basalt estate pavilion overlooking misty hills"
                  width={1376}
                  height={768}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                <p className="border-t border-sand bg-ivory-card/95 px-4 py-2 text-right text-[11px] text-charcoal-muted">
                  Illustrative visual
                </p>
              </div>
            </div>
          </div>

          {/* Quick Jump Index — single-row horizontal scroll on mobile, clean wrap on tablet/desktop */}
          <div className="mt-10 border-t border-sand pt-5">
            <span className="mb-2.5 block text-[11px] font-semibold tracking-[0.18em] uppercase text-sage-deep">
              Service Directory
            </span>
            <div className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pr-4 pb-1 sm:flex-wrap sm:overflow-visible sm:pr-0 sm:pb-0">
              {servicesList.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-sand bg-ivory-card px-3.5 py-1.5 text-xs font-medium text-charcoal transition-colors hover:border-forest hover:bg-sand-soft hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                >
                  <span className="font-serif text-sm font-semibold text-ochre-ink tabular-nums">
                    {service.number}
                  </span>
                  <span className="whitespace-nowrap">{service.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7 Detailed Service Chapters */}
      <section className="divide-y divide-sand bg-ivory">
        {servicesList.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <div key={service.id} id={service.id} className="scroll-mt-24 py-14 lg:py-20">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <Reveal>
                  <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                    {/* Photo or Editorial Diagram Column */}
                    <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'} lg:col-span-5`}>
                      <div className="overflow-hidden rounded-2xl border border-sand bg-sand-soft">
                        {service.diagramType ? (
                          <EditorialDiagram type={service.diagramType} variant="service" />
                        ) : (
                          <img
                            src={service.image}
                            {...responsiveImgProps(
                              service.image,
                              '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 42vw',
                            )}
                            alt={service.imageAlt}
                            width={1200}
                            height={896}
                            loading="lazy"
                            decoding="async"
                            className={`w-full object-cover ${
                              service.deliverables ? 'aspect-square' : 'aspect-[4/3]'
                            }`}
                          />
                        )}
                      </div>
                    </div>

                    {/* Narrative Column */}
                    <div className={`${isEven ? 'lg:order-1' : 'lg:order-2'} lg:col-span-7`}>
                      <div className="flex items-center gap-3">
                        <span className="font-serif text-3xl font-semibold text-ochre-ink tabular-nums">
                          {service.number}
                        </span>
                        <span className="h-[1px] w-8 bg-sand" />
                        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-sage-deep">
                          {service.tagline}
                        </span>
                      </div>

                      <h2 className="mt-3 text-3xl leading-[1.14] font-normal text-forest sm:text-4xl">
                        {service.title}
                      </h2>

                      <p className="mt-4 text-[15px] leading-relaxed text-charcoal sm:text-base">
                        {service.summary}
                      </p>

                      {service.details && (
                        <p className="mt-3 text-[15px] leading-relaxed text-charcoal-muted">
                          {service.details}
                        </p>
                      )}

                      {service.deliverables && (
                        <div className="mt-6 rounded-xl border border-sand bg-ivory-card p-5 sm:p-6">
                          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-sage-deep">
                            {service.deliverablesTitle}
                          </p>
                          <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                            {service.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-snug text-charcoal"
                              >
                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="mt-6">
                        <Link
                          to={`/contact?service=${encodeURIComponent(service.title)}#enquiry-form`}
                          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:text-sage-deep"
                        >
                          Talk to Our Team
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          );
        })}
      </section>

      {/* Utility Strip: Maharashtra Land Area Quick Converter */}
      <section className="border-t border-sand bg-sand-soft/50 py-12 lg:py-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <AreaConverter />
        </div>
      </section>

      {/* Our Service Commitment Band */}
      <section className="border-t border-ivory/10 bg-forest-mid py-16 text-ivory lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sand">
                Our Service Commitment
              </span>
              <h2 className="mt-3 text-3xl leading-[1.14] font-medium text-ivory sm:text-4xl">
                From land selection to construction, from documentation coordination to property
                handover, MONTERRA REALTY brings the key stages of your property journey together.
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-ivory/85">
                Looking for a farmhouse or second home? Share your criteria and our team will
                curate suitable property pathways.
              </p>
            </div>

            <Link
              to="/contact#enquiry-form"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ivory px-7 py-4 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:bg-sand-soft"
            >
              Talk to Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
