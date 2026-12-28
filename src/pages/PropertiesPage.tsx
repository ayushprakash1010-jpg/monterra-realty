import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Info,
  MapPin,
  Route,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import AreaConverter from '../components/AreaConverter';
import CorridorSchematic from '../components/CorridorSchematic';
import EditorialDiagram from '../components/EditorialDiagrams';
import Reveal from '../components/Reveal';
import {
  corridorLocations,
  propertiesData,
  propertyCategories,
  type CorridorLocation,
  type PropertyCategory,
  type PropertyListing,
} from '../data/properties';
import { usePageMeta } from '../hooks/usePageMeta';
import { responsiveImgProps } from '../utils/responsiveImage';

export default function PropertiesPage() {
  usePageMeta({
    title: 'Our Properties — Agricultural Land, Farmhouses & Villas | MONTERRA REALTY',
    description:
      'Explore curated agricultural land, farmhouse plots, ready farmhouses, and weekend villas across Karjat, Pali, and nearby Maharashtra destinations.',
    canonicalPath: '/properties',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const paramCorridor = searchParams.get('corridor');
  const paramListing = searchParams.get('listing');

  const selectedCategory: 'All' | PropertyCategory =
    paramCategory && propertyCategories.includes(paramCategory as PropertyCategory)
      ? (paramCategory as PropertyCategory)
      : 'All';

  const selectedCorridor: 'All' | CorridorLocation =
    paramCorridor && corridorLocations.includes(paramCorridor as CorridorLocation)
      ? (paramCorridor as CorridorLocation)
      : 'All';

  const activeListing: PropertyListing | null = useMemo(() => {
    if (!paramListing) return null;
    return propertiesData.find((p) => p.id === paramListing) ?? null;
  }, [paramListing]);

  const [galleryIndex, setGalleryIndex] = useState(0);
  // Keep last active listing mounted inside <dialog> so exit fade/slide doesn't collapse to a 2px line
  const [renderedListing, setRenderedListing] = useState<PropertyListing | null>(activeListing);
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (activeListing && renderedListing?.id !== activeListing.id) {
    setRenderedListing(activeListing);
  }

  // Sync native <dialog> with URL ?listing=... so focus trapping, Escape, and Back button all work
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeListing) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeListing]);

  const showFullFilters = propertiesData.length >= 10;
  const hasActiveFilter = selectedCategory !== 'All' || selectedCorridor !== 'All';

  const filteredProperties = useMemo(() => {
    return propertiesData.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const locMatch = selectedCorridor === 'All' || item.corridor === selectedCorridor;
      return catMatch && locMatch;
    });
  }, [selectedCategory, selectedCorridor]);

  const applySearchParams = (next: URLSearchParams) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (!prefersReduced && typeof doc.startViewTransition === 'function') {
      doc.startViewTransition(() =>
        setSearchParams(next, { replace: true, preventScrollReset: true }),
      );
      return;
    }
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const handleCategoryChange = (cat: 'All' | PropertyCategory) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') {
      next.delete('category');
    } else {
      next.set('category', cat);
    }
    applySearchParams(next);
  };

  const handleCorridorChange = (corridor: 'All' | CorridorLocation) => {
    const next = new URLSearchParams(searchParams);
    if (corridor === 'All') {
      next.delete('corridor');
    } else {
      next.set('corridor', corridor);
    }
    applySearchParams(next);
  };

  const handleResetFilters = () => {
    applySearchParams(new URLSearchParams());
  };

  const openListingModal = (listing: PropertyListing) => {
    setGalleryIndex(0);
    const next = new URLSearchParams(searchParams);
    next.set('listing', listing.id);
    setSearchParams(next, { preventScrollReset: true });
  };

  const closeListingModal = () => {
    if (!searchParams.has('listing')) return;
    const next = new URLSearchParams(searchParams);
    next.delete('listing');
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-sand bg-ivory pt-10 pb-10 lg:pt-14 lg:pb-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-sage-deep">
              Our Properties
            </span>
            <h1 className="mt-3 text-4xl leading-[1.08] font-normal text-forest sm:text-5xl">
              Explore Properties. Discover Possibilities.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Browse curated agricultural land, farmhouse plots, ready farmhouses, and second-home
              opportunities across Karjat, Pali (Raigad), and surrounding destinations—aligned with
              your lifestyle, space requirements, and budget.
            </p>
          </div>

          {/* Compliance / Illustrative Sample Notice */}
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-sand bg-sand-soft/75 p-4 text-[13px] leading-relaxed text-charcoal">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <p>
              <strong className="font-semibold text-forest">
                Illustrative Showcase &amp; Verification Standard:
              </strong>{' '}
              The cards below demonstrate MONTERRA REALTY&apos;s structured listing format across
              our six property categories. Only verified approvals, ownership status, and permitted
              land uses are shared for live client mandates during consultation.
            </p>
          </div>

          {/* Full filters appear automatically once 10+ live listings exist; active URL filters remain clearable */}
          {showFullFilters ? (
            <div className="mt-7 space-y-3.5">
              <div
                className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pr-4 pb-1 sm:flex-wrap sm:overflow-visible sm:pr-0 sm:pb-0"
                role="group"
                aria-label="Filter by property category"
              >
                <span className="mr-1 shrink-0 text-xs font-semibold tracking-[0.14em] uppercase text-sage-deep">
                  Category:
                </span>
                <button
                  type="button"
                  aria-pressed={selectedCategory === 'All'}
                  onClick={() => handleCategoryChange('All')}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
                    selectedCategory === 'All'
                      ? 'bg-forest text-ivory'
                      : 'border border-sand bg-ivory-card text-charcoal-muted hover:border-forest hover:text-forest'
                  }`}
                >
                  All Categories
                </button>
                {propertyCategories.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleCategoryChange(cat)}
                      className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
                        isSelected
                          ? 'bg-forest text-ivory'
                          : 'border border-sand bg-ivory-card text-charcoal-muted hover:border-forest hover:text-forest'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Consistent Bordered Location Filter Chips */}
              <div
                className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pr-4 pt-1 pb-1 sm:flex-wrap sm:overflow-visible sm:pr-0 sm:pb-0"
                role="group"
                aria-label="Filter by location corridor"
              >
                <span className="mr-1 shrink-0 text-xs font-semibold tracking-[0.14em] uppercase text-sage-deep">
                  Location:
                </span>
                <button
                  type="button"
                  aria-pressed={selectedCorridor === 'All'}
                  onClick={() => handleCorridorChange('All')}
                  className={`shrink-0 rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
                    selectedCorridor === 'All'
                      ? 'border-forest/35 bg-sand text-forest'
                      : 'border-sand bg-ivory-card text-charcoal-muted hover:border-sage hover:bg-sand-soft'
                  }`}
                >
                  All Destinations
                </button>
                {corridorLocations.map((loc) => {
                  const isSelected = selectedCorridor === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleCorridorChange(loc)}
                      className={`shrink-0 rounded-md border px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70 ${
                        isSelected
                          ? 'border-forest/35 bg-sand text-forest'
                          : 'border-sand bg-ivory-card text-charcoal-muted hover:border-sage hover:bg-sand-soft'
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            hasActiveFilter && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.12em] uppercase text-sage-deep">
                  Filtered by:
                </span>
                {selectedCategory !== 'All' && (
                  <span className="rounded-full bg-forest px-3.5 py-1 text-xs font-semibold text-ivory">
                    {selectedCategory}
                  </span>
                )}
                {selectedCorridor !== 'All' && (
                  <span className="rounded-md border border-forest/35 bg-sand px-3 py-1 text-xs font-medium text-forest">
                    {selectedCorridor}
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-semibold text-forest underline underline-offset-4 hover:text-sage-deep focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                >
                  Show All Categories
                </button>
              </div>
            )
          )}
        </div>
      </section>

      {/* Listings Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {filteredProperties.length === 0 ? (
            <div className="rounded-2xl border border-sand bg-ivory-card p-10 text-center">
              <p className="font-serif text-2xl text-forest">
                No listings match this exact filter combination.
              </p>
              <p className="mt-2 text-sm text-charcoal-muted">
                Reset filters or contact our advisory team directly for off-market land and villa
                options in {selectedCorridor === 'All' ? 'Karjat and Pali' : selectedCorridor}.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="rounded-full border border-forest px-5 py-2.5 text-xs font-semibold uppercase text-forest hover:bg-sand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                >
                  Show All Properties
                </button>
                <Link
                  to="/contact#enquiry-form"
                  className="rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase text-ivory hover:bg-forest-mid"
                >
                  Talk to Our Team
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property) => (
                <article
                  key={property.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-sand bg-ivory-card transition-shadow hover:shadow-[0_22px_48px_-20px_rgba(20,56,34,0.22)]"
                >
                  {/* Thumbnail: photo button on photo cards; clean click surface on diagram cards (avoids label-content mismatch — "View Details & Map" provides keyboard trigger) */}
                  {property.diagramType ? (
                    <div
                      onClick={() => openListingModal(property)}
                      className="cursor-pointer overflow-hidden border-b border-sand"
                    >
                      <EditorialDiagram type={property.diagramType} variant="card" />
                    </div>
                  ) : (
                    <div className="relative overflow-hidden">
                      <button
                        type="button"
                        onClick={() => openListingModal(property)}
                        className="block w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-forest"
                        aria-label={`Open photo gallery and details for ${property.name}`}
                      >
                        <img
                          src={property.images[0].src}
                          {...responsiveImgProps(
                            property.images[0].src,
                            '(max-width: 639px) 320px, (max-width: 1023px) 45vw, 33vw',
                          )}
                          alt={property.images[0].caption}
                          width={1376}
                          height={768}
                          loading="lazy"
                          decoding="async"
                          className="editorial-img aspect-[16/10] w-full object-cover"
                        />
                      </button>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3.5 right-3.5 top-3.5 flex items-start justify-start"
                      >
                        <span className="max-w-full rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-semibold text-forest shadow-sm">
                          {property.category}
                        </span>
                      </div>
                      {property.isIllustrative && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-3 left-3 rounded-md border border-sand/80 bg-sand-soft/95 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ochre-ink backdrop-blur-sm"
                        >
                          Illustrative Visual
                        </span>
                      )}
                      {!property.isIllustrative && property.images.length > 1 && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-3 right-3 rounded-md bg-charcoal/85 px-2.5 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm"
                        >
                          {property.images.length} Photos
                        </span>
                      )}
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    {property.diagramType && (
                      <div className="mb-2.5 flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-sand-soft px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                          {property.category}
                        </span>
                        <span className="text-[11px] font-semibold tracking-wide text-ochre-ink">
                          Illustrative Diagram
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5 text-xs font-medium text-sage-deep">
                      <MapPin className="h-3.5 w-3.5 shrink-0" />
                      <span>{property.locationLabel}</span>
                    </div>

                    <h2 className="mt-2 text-2xl leading-snug font-medium text-forest">
                      {property.name}
                    </h2>

                    <p className="mt-2.5 line-clamp-4 text-sm leading-relaxed text-charcoal-muted">
                      {property.highlights}
                    </p>

                    {/* Valid <dl> Specification Summary */}
                    <dl className="mt-5 grid grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-x-3 gap-y-3 border-t border-sand pt-4 text-[13px]">
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                          Land Area
                        </dt>
                        <dd className="mt-0.5 font-semibold text-forest tabular-nums">
                          {property.landArea}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] uppercase tracking-wider text-charcoal-muted">
                          Price Guide
                        </dt>
                        <dd className="mt-0.5 font-semibold text-forest">{property.price}</dd>
                      </div>
                    </dl>

                    <p className="mt-3 flex items-start gap-1.5 text-[13px] leading-relaxed text-charcoal-muted">
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-deep" />
                      <span>{property.documentationStatus}</span>
                    </p>

                    {/* Card Actions pinned cleanly to bottom */}
                    <div className="mt-auto flex items-center gap-3 pt-5">
                      <button
                        type="button"
                        onClick={() => openListingModal(property)}
                        className="flex-1 rounded-full bg-forest px-4 py-2.5 text-center text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80"
                      >
                        View Details &amp; Map
                      </button>
                      <Link
                        to={`/contact?property=${encodeURIComponent(property.name)}&location=${encodeURIComponent(property.corridor)}&interest=${encodeURIComponent(property.propertyType)}#enquiry-form`}
                        className="inline-flex items-center justify-center rounded-full border border-border-strong p-2.5 text-forest transition-colors hover:border-forest hover:bg-sand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                        title="Enquire About This Property"
                        aria-label={`Enquire about ${property.name}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Land Area Utility */}
          <Reveal className="mt-12">
            <AreaConverter />
          </Reveal>

          {/* Custom Sourcing Callout */}
          <div className="mt-10 rounded-2xl border border-sand bg-sand-soft/65 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-normal text-forest">
                  Looking for Verified Live Opportunities in Karjat or Pali?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  Because agricultural parcels and bespoke farmhouses require tailored eligibility
                  and title checks, verified property options are shared privately after
                  understanding your requirements.
                </p>
              </div>
              <Link
                to="/contact#enquiry-form"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/80 focus-visible:ring-offset-2 focus-visible:ring-offset-sand-soft"
              >
                Talk to Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Native <dialog> Property Detail Modal (built-in focus trap, Escape, Back button & smooth exit) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={renderedListing ? 'modal-property-title' : undefined}
        onCancel={(e) => {
          e.preventDefault();
          closeListingModal();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeListingModal();
          }
        }}
        className="m-auto max-h-[92vh] w-[calc(100%-1.5rem)] max-w-5xl overflow-hidden rounded-2xl border border-sand bg-ivory p-0 text-charcoal shadow-2xl open:flex open:flex-col sm:w-[calc(100%-3rem)]"
      >
        {renderedListing && (
          <>
            {/* Modal Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-sand bg-ivory px-5 py-4 sm:items-center sm:px-7">
              <div className="min-w-0">
                <span className="block text-xs font-semibold leading-snug tracking-[0.14em] uppercase text-sage-deep">
                  {renderedListing.category} • {renderedListing.locationLabel}
                </span>
                <h2
                  id="modal-property-title"
                  className="mt-0.5 text-2xl font-medium text-forest sm:text-3xl"
                >
                  {renderedListing.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeListingModal}
                className="shrink-0 rounded-full border border-border-strong p-2 text-charcoal transition-colors hover:bg-sand-soft hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/70"
                aria-label="Close property details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Inner Scroll Body (key resets scroll to top when opening another listing) */}
            <div key={renderedListing.id} className="flex-1 overflow-y-auto p-5 sm:p-8">
              {/* Multi-Photo Gallery or Editorial Diagram */}
              <div className="relative overflow-hidden rounded-xl border border-sand bg-sand-soft">
                {renderedListing.diagramType ? (
                  <EditorialDiagram type={renderedListing.diagramType} variant="modal" />
                ) : (
                  <img
                    key={renderedListing.images[galleryIndex]?.src ?? renderedListing.images[0].src}
                    src={renderedListing.images[galleryIndex]?.src ?? renderedListing.images[0].src}
                    {...responsiveImgProps(
                      renderedListing.images[galleryIndex]?.src ?? renderedListing.images[0].src,
                      '(max-width: 639px) 320px, (max-width: 1023px) 90vw, 960px',
                    )}
                    alt={
                      renderedListing.images[galleryIndex]?.caption ??
                      renderedListing.images[0].caption
                    }
                    width={1376}
                    height={768}
                    decoding="async"
                    className="animate-fade-in aspect-[16/9] max-h-[380px] w-full object-cover"
                  />
                )}
                {!renderedListing.diagramType && renderedListing.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === 0 ? renderedListing.images.length - 1 : prev - 1,
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ivory/90 p-2 text-forest shadow transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === renderedListing.images.length - 1 ? 0 : prev + 1,
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ivory/90 p-2 text-forest shadow transition-colors hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="border-t border-sand bg-ivory-card px-4 py-2.5 text-xs text-charcoal-muted">
                  {renderedListing.images[galleryIndex]?.caption ??
                    renderedListing.images[0].caption}
                </div>
              </div>

              {/* Thumbnail Selector (only shown when multiple photos exist) */}
              {!renderedListing.diagramType && renderedListing.images.length > 1 && (
                <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                  {renderedListing.images.map((img, idx) => (
                    <button
                      key={img.src + idx}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      aria-label={`View photo ${idx + 1}: ${img.caption}`}
                      className={`shrink-0 overflow-hidden rounded-lg border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest ${
                        idx === galleryIndex
                          ? 'border-forest opacity-100'
                          : 'border-transparent opacity-65 hover:opacity-95'
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        width={96}
                        height={56}
                        loading="lazy"
                        className="h-14 w-24 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Details & Corridor Schematic Grid */}
              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                {/* Left 7 Cols: Specification Table + Highlights */}
                <div className="space-y-7 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-2xl font-medium text-forest">Property Specifications</h3>
                      {renderedListing.isIllustrative && (
                        <span className="rounded-full border border-ochre-ink/30 bg-sand-soft px-3 py-0.5 text-[11px] font-semibold tracking-wider uppercase text-ochre-ink">
                          Illustrative Format Preview
                        </span>
                      )}
                    </div>
                    {renderedListing.isIllustrative && (
                      <p className="mt-2 rounded-lg border border-sand bg-sand-soft/60 px-3.5 py-2.5 text-xs leading-relaxed text-charcoal-muted">
                        Sample layout demonstrating MONTERRA REALTY&apos;s verification structure.
                        Live site specs, approach-road dimensions, utilities, and INR pricing are
                        shared per verified client mandate.
                      </p>
                    )}
                    <div className="mt-3 overflow-hidden rounded-xl border border-sand bg-ivory-card">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <tbody className="divide-y divide-sand">
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:w-2/5 sm:py-3">
                              Property Type
                            </th>
                            <td className="px-4 py-2.5 text-charcoal sm:py-3">
                              {renderedListing.propertyType}
                            </td>
                          </tr>
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:py-3">
                              Land Area
                            </th>
                            <td className="px-4 py-2.5 text-charcoal tabular-nums sm:py-3">
                              {renderedListing.landArea}
                            </td>
                          </tr>
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:py-3">
                              Price
                            </th>
                            <td className="px-4 py-2.5 font-medium text-forest sm:py-3">
                              {renderedListing.price}
                            </td>
                          </tr>
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:py-3">
                              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <Route className="h-3.5 w-3.5 text-sage-deep" />
                                Road Access
                              </span>
                            </th>
                            <td className="px-4 py-2.5 text-charcoal sm:py-3">
                              {renderedListing.roadAccess}
                            </td>
                          </tr>
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:py-3">
                              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <Droplets className="h-3.5 w-3.5 text-sage-deep" />
                                Water Availability
                              </span>
                            </th>
                            <td className="px-4 py-2.5 text-charcoal sm:py-3">
                              {renderedListing.waterAvailability}
                            </td>
                          </tr>
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:py-3">
                              <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                                <Zap className="h-3.5 w-3.5 text-sage-deep" />
                                Electricity
                              </span>
                            </th>
                            <td className="px-4 py-2.5 text-charcoal sm:py-3">
                              {renderedListing.electricity}
                            </td>
                          </tr>
                          <tr className="flex flex-col sm:table-row">
                            <th className="bg-sand-soft/50 px-4 py-2 font-semibold text-forest sm:py-3">
                              Documentation Status
                            </th>
                            <td className="px-4 py-2.5 font-medium text-sage-deep sm:py-3">
                              {renderedListing.documentationStatus}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-medium text-forest">Property Highlights</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {renderedListing.highlights}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {renderedListing.keyFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-[13px] leading-relaxed text-charcoal"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-forest" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right 5 Cols: Corridor Map & Direct Enquiry */}
                <div className="space-y-5 lg:col-span-5">
                  <CorridorSchematic activeCorridor={renderedListing.corridor} />

                  <div className="rounded-xl border border-sand bg-forest p-5 text-ivory">
                    <p className="text-xs font-semibold tracking-widest uppercase text-sand">
                      Private Site Visit &amp; Dossier
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                      {renderedListing.connectivityNote}
                    </p>
                    <Link
                      to={`/contact?property=${encodeURIComponent(renderedListing.name)}&location=${encodeURIComponent(renderedListing.corridor)}&interest=${encodeURIComponent(renderedListing.propertyType)}#enquiry-form`}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-4 py-3 text-center text-xs font-semibold tracking-wider uppercase text-forest whitespace-nowrap transition-colors hover:bg-sand-soft"
                    >
                      Enquire About This Property
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
