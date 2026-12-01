import { useEffect, useMemo, useState } from 'react';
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
import CorridorSchematic from '../components/CorridorSchematic';
import {
  corridorLocations,
  propertiesData,
  propertyCategories,
  type CorridorLocation,
  type PropertyCategory,
  type PropertyListing,
} from '../data/properties';

export default function PropertiesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramCategory = searchParams.get('category');
  const selectedCategory: 'All' | PropertyCategory =
    paramCategory && propertyCategories.includes(paramCategory as PropertyCategory)
      ? (paramCategory as PropertyCategory)
      : 'All';

  const [selectedCorridor, setSelectedCorridor] = useState<'All' | CorridorLocation>('All');
  const [activeListing, setActiveListing] = useState<PropertyListing | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);

  // Close modal with Escape key
  useEffect(() => {
    if (!activeListing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveListing(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeListing]);

  const filteredProperties = useMemo(() => {
    return propertiesData.filter((item) => {
      const catMatch = selectedCategory === 'All' || item.category === selectedCategory;
      const locMatch = selectedCorridor === 'All' || item.corridor === selectedCorridor;
      return catMatch && locMatch;
    });
  }, [selectedCategory, selectedCorridor]);

  const handleCategoryChange = (cat: 'All' | PropertyCategory) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const openListingModal = (listing: PropertyListing) => {
    setActiveListing(listing);
    setGalleryIndex(0);
  };

  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-sand bg-ivory pt-12 pb-12 lg:pt-16 lg:pb-14">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="max-w-3xl">
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-sage-deep">
              Our Properties
            </span>
            <h1 className="mt-3 text-4xl leading-[1.08] font-normal text-forest sm:text-5xl">
              Explore Properties. Discover Possibilities.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal-muted">
              Browse curated agricultural land, farmhouse plots, ready farmhouses, and second-home
              opportunities across Karjat, Pali, and surrounding destinations—aligned with your
              lifestyle, space requirements, and budget.
            </p>
          </div>

          {/* Compliance / Illustrative Sample Notice */}
          <div className="mt-7 flex items-start gap-3 rounded-xl border border-sand bg-sand-soft/75 p-4 text-xs leading-relaxed text-charcoal">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
            <p>
              <strong className="font-semibold text-forest">
                Illustrative Showcase &amp; Verification Standard:
              </strong>{' '}
              The cards below demonstrate MONTERRA REALTY&apos;s structured listing format across our
              six property categories. Only verified approvals, ownership status, and permitted land
              uses are shared for live client mandates during consultation.
            </p>
          </div>

          {/* Interactive Filters */}
          <div className="mt-8 space-y-4">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Property Categories">
              <button
                type="button"
                onClick={() => handleCategoryChange('All')}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === 'All'
                    ? 'bg-forest text-ivory'
                    : 'border border-sand bg-ivory-card text-charcoal-muted hover:border-forest hover:text-forest'
                }`}
              >
                All Categories
              </button>
              {propertyCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-forest text-ivory'
                      : 'border border-sand bg-ivory-card text-charcoal-muted hover:border-forest hover:text-forest'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Location Corridor Filter */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="mr-1 text-[11px] font-semibold tracking-[0.16em] uppercase text-sage-deep">
                Location:
              </span>
              <button
                type="button"
                onClick={() => setSelectedCorridor('All')}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  selectedCorridor === 'All'
                    ? 'bg-sand text-forest'
                    : 'text-charcoal-muted hover:bg-sand-soft'
                }`}
              >
                All Destinations
              </button>
              {corridorLocations.map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setSelectedCorridor(loc)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                    selectedCorridor === loc
                      ? 'bg-sand text-forest'
                      : 'text-charcoal-muted hover:bg-sand-soft'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>
          </div>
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
                  onClick={() => {
                    handleCategoryChange('All');
                    setSelectedCorridor('All');
                  }}
                  className="rounded-full border border-forest px-5 py-2.5 text-xs font-semibold uppercase text-forest hover:bg-sand-soft"
                >
                  Show All Properties
                </button>
                <Link
                  to="/contact"
                  className="rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase text-ivory hover:bg-forest-mid"
                >
                  Request Custom Sourcing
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
                  {/* Thumbnail + Photo Count */}
                  <button
                    type="button"
                    onClick={() => openListingModal(property)}
                    className="relative block w-full overflow-hidden text-left focus:outline-none"
                    aria-label={`View gallery and details for ${property.name}`}
                  >
                    <img
                      src={property.images[0].src}
                      alt={property.images[0].caption}
                      className="editorial-img aspect-[16/10] w-full object-cover"
                    />
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-ivory/95 px-3 py-1 text-[11px] font-semibold text-forest shadow-sm">
                        {property.category}
                      </span>
                    </div>
                    <span className="absolute bottom-3 right-3 rounded-md bg-charcoal/80 px-2.5 py-1 text-[11px] font-medium text-ivory backdrop-blur-sm">
                      {property.images.length} Photos
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-1.5 text-xs font-medium text-sage-deep">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{property.locationLabel}</span>
                    </div>

                    <h2 className="mt-2 text-2xl leading-snug font-medium text-forest">
                      {property.name}
                    </h2>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-charcoal-muted">
                      {property.highlights}
                    </p>

                    {/* Structured Template Summary */}
                    <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-sand pt-4 text-xs">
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
                      <div className="col-span-2 flex items-start gap-1.5 text-charcoal-muted">
                        <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-deep" />
                        <span>{property.documentationStatus}</span>
                      </div>
                    </dl>

                    {/* Card Actions */}
                    <div className="mt-6 flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => openListingModal(property)}
                        className="flex-1 rounded-full bg-forest px-4 py-2.5 text-center text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid"
                      >
                        View Details &amp; Map
                      </button>
                      <Link
                        to={`/contact?property=${encodeURIComponent(property.name)}&location=${encodeURIComponent(property.corridor)}&interest=${encodeURIComponent(property.propertyType)}`}
                        className="inline-flex items-center justify-center rounded-full border border-sand p-2.5 text-forest transition-colors hover:border-forest hover:bg-sand-soft"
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

          {/* Custom Sourcing Callout */}
          <div className="mt-14 rounded-2xl border border-sand bg-sand-soft/65 p-8 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-normal text-forest">
                  Looking for Verified Live Opportunities in Karjat or Pali?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
                  Because agricultural parcels and bespoke farmhouses require tailored eligibility
                  and title checks, much of our active inventory is shared privately after
                  understanding your requirements.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-xs font-semibold tracking-wider uppercase text-ivory transition-colors hover:bg-forest-mid"
              >
                Request Private Shortlist
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Property Detail Modal (Full Listing Template + Multi-Photo Gallery + Map Context) */}
      {activeListing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/75 p-4 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-property-title"
          onClick={() => setActiveListing(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-sand bg-ivory shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-sand bg-ivory/95 px-6 py-4 backdrop-blur-md">
              <div>
                <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sage-deep">
                  {activeListing.category} • {activeListing.locationLabel}
                </span>
                <h2 id="modal-property-title" className="text-2xl font-medium text-forest sm:text-3xl">
                  {activeListing.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveListing(null)}
                className="rounded-full border border-sand p-2 text-charcoal transition-colors hover:bg-sand-soft hover:text-forest"
                aria-label="Close property details"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              {/* Multi-Photo Gallery */}
              <div className="relative overflow-hidden rounded-xl border border-sand bg-sand-soft">
                <img
                  src={activeListing.images[galleryIndex].src}
                  alt={activeListing.images[galleryIndex].caption}
                  className="aspect-[16/9] max-h-[420px] w-full object-cover"
                />
                {activeListing.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === 0 ? activeListing.images.length - 1 : prev - 1,
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-ivory/90 p-2 text-forest shadow transition-colors hover:bg-ivory"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIndex((prev) =>
                          prev === activeListing.images.length - 1 ? 0 : prev + 1,
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-ivory/90 p-2 text-forest shadow transition-colors hover:bg-ivory"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
                <div className="border-t border-sand bg-ivory-card px-4 py-2.5 text-xs text-charcoal-muted">
                  {activeListing.images[galleryIndex].caption}
                </div>
              </div>

              {/* Thumbnail Selector */}
              <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
                {activeListing.images.map((img, idx) => (
                  <button
                    key={img.src + idx}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    className={`overflow-hidden rounded-lg border-2 transition-all ${
                      idx === galleryIndex
                        ? 'border-forest opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-95'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="h-14 w-24 object-cover"
                    />
                  </button>
                ))}
              </div>

              {/* Details & Corridor Schematic Grid */}
              <div className="mt-8 grid gap-8 lg:grid-cols-12">
                {/* Left 7 Cols: Specification Table + Highlights */}
                <div className="space-y-7 lg:col-span-7">
                  <div>
                    <h3 className="text-2xl font-medium text-forest">Property Specifications</h3>
                    <div className="mt-3 overflow-hidden rounded-xl border border-sand bg-ivory-card">
                      <table className="w-full text-left text-sm">
                        <tbody className="divide-y divide-sand">
                          <tr>
                            <th className="w-2/5 bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              Property Type
                            </th>
                            <td className="px-4 py-3 text-charcoal">
                              {activeListing.propertyType}
                            </td>
                          </tr>
                          <tr>
                            <th className="bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              Land Area
                            </th>
                            <td className="px-4 py-3 text-charcoal tabular-nums">
                              {activeListing.landArea}
                            </td>
                          </tr>
                          <tr>
                            <th className="bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              Price
                            </th>
                            <td className="px-4 py-3 font-medium text-forest">
                              {activeListing.price}
                            </td>
                          </tr>
                          <tr>
                            <th className="bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              <span className="inline-flex items-center gap-1.5">
                                <Route className="h-3.5 w-3.5 text-sage-deep" />
                                Road Access
                              </span>
                            </th>
                            <td className="px-4 py-3 text-charcoal">{activeListing.roadAccess}</td>
                          </tr>
                          <tr>
                            <th className="bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              <span className="inline-flex items-center gap-1.5">
                                <Droplets className="h-3.5 w-3.5 text-sage-deep" />
                                Water Availability
                              </span>
                            </th>
                            <td className="px-4 py-3 text-charcoal">
                              {activeListing.waterAvailability}
                            </td>
                          </tr>
                          <tr>
                            <th className="bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              <span className="inline-flex items-center gap-1.5">
                                <Zap className="h-3.5 w-3.5 text-sage-deep" />
                                Electricity
                              </span>
                            </th>
                            <td className="px-4 py-3 text-charcoal">
                              {activeListing.electricity}
                            </td>
                          </tr>
                          <tr>
                            <th className="bg-sand-soft/50 px-4 py-3 font-semibold text-forest">
                              Documentation Status
                            </th>
                            <td className="px-4 py-3 font-medium text-sage-deep">
                              {activeListing.documentationStatus}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-medium text-forest">Property Highlights</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                      {activeListing.highlights}
                    </p>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                      {activeListing.keyFeatures.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs leading-relaxed text-charcoal"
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
                  <CorridorSchematic activeCorridor={activeListing.corridor} />

                  <div className="rounded-xl border border-sand bg-forest p-5 text-ivory">
                    <p className="text-xs font-semibold tracking-widest uppercase text-sand">
                      Private Site Visit &amp; Dossier
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/85">
                      {activeListing.connectivityNote}
                    </p>
                    <Link
                      to={`/contact?property=${encodeURIComponent(activeListing.name)}&location=${encodeURIComponent(activeListing.corridor)}&interest=${encodeURIComponent(activeListing.propertyType)}`}
                      onClick={() => setActiveListing(null)}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-ivory px-5 py-3 text-xs font-semibold tracking-wider uppercase text-forest transition-colors hover:bg-sand-soft"
                    >
                      Enquire About This Property
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
