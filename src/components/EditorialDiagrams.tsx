import { Building2, Check, Compass, Landmark, Map } from 'lucide-react';

export type EditorialDiagramType = 'documentation' | 'plot-layout' | 'advisory';

interface EditorialDiagramProps {
  type: EditorialDiagramType;
  variant?: 'service' | 'card' | 'modal';
}

const checklistSteps = [
  {
    num: '01',
    title: 'Ownership Chain & 7/12',
    detail: 'Historical title continuity & land-area match',
    badgeClass: 'bg-forest text-ivory',
  },
  {
    num: '02',
    title: 'Mutation & Encumbrances',
    detail: 'Ferfar entries, charges & third-party claims',
    badgeClass: 'bg-forest text-ivory',
  },
  {
    num: '03',
    title: 'Boundaries & Road Rights',
    detail: 'Demarcation sketch & legal access confirmation',
    badgeClass: 'bg-sage-deep text-ivory',
  },
  {
    num: '04',
    title: 'Land Use & Registration',
    detail: 'Agri / NA eligibility & advocate sign-off',
    badgeClass: 'bg-ochre-ink text-ivory',
  },
];

const advisoryPillars = [
  {
    num: '01',
    title: 'Residential Assets',
    detail: 'Apartments & private homes screened on layout, access & build quality.',
    Icon: Building2,
  },
  {
    num: '02',
    title: 'Plotted Mandates',
    detail: 'Peripheral parcels reviewed for road rights & title coordination.',
    Icon: Map,
  },
  {
    num: '03',
    title: 'Commercial Spaces',
    detail: 'Select offices & growth-belt assets across Mumbai, Navi Mumbai & Raigad.',
    Icon: Landmark,
  },
];

export default function EditorialDiagram({
  type,
  variant = 'service',
}: EditorialDiagramProps) {
  if (type === 'documentation') {
    return (
      <div
        role="region"
        aria-label="Illustrative four-stage title and 7/12 verification checklist folio"
        className="flex flex-col overflow-hidden bg-sand-soft p-4 sm:p-6"
      >
        <div className="overflow-hidden rounded-xl border border-sand bg-ivory-card shadow-sm">
          <div className="flex items-center justify-between gap-3 bg-forest px-5 py-4 text-ivory">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sand">
                Sample Checklist Format
              </p>
              <p className="mt-0.5 font-serif text-xl font-medium sm:text-2xl">
                Title &amp; 7/12 Review Folio
              </p>
            </div>
            <Compass aria-hidden="true" className="h-6 w-6 shrink-0 text-ochre" />
          </div>

          <ol className="divide-y divide-sand px-5 py-2">
            {checklistSteps.map((step) => (
              <li key={step.num} className="flex items-center gap-3.5 py-3.5">
                <span className="font-serif text-xl font-semibold text-ochre-ink tabular-nums">
                  {step.num}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-forest">{step.title}</p>
                  <p className="mt-0.5 text-xs leading-snug text-charcoal-muted">{step.detail}</p>
                </div>
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${step.badgeClass}`}
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-sand bg-ivory px-5 py-2.5 text-[11px] text-charcoal-muted">
            <span className="font-semibold tracking-[0.12em] uppercase text-sage-deep">
              Illustrative Diagram
            </span>
            <span>Advocate review advised</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'plot-layout') {
    const isCard = variant === 'card';
    return (
      <div
        role="img"
        aria-label="Illustrative plot feasibility diagram showing contours, setbacks, drainage buffer, and approach road access"
        className={`relative w-full overflow-hidden bg-[#ECE7DC] ${
          isCard ? 'aspect-[16/10]' : 'aspect-[16/9] max-h-[380px]'
        }`}
      >
        {/* Full-bleed background contours & parcels (zero seams at any aspect ratio) */}
        <svg
          viewBox="0 0 800 450"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <rect width="800" height="450" fill="#ECE7DC" />
          {/* Drafting grid */}
          <g stroke="#D8CCB8" strokeWidth="1" opacity="0.55">
            {[90, 180, 270, 360].map((y) => (
              <line key={`h${y}`} x1="0" y1={y} x2="800" y2={y} />
            ))}
            {[100, 200, 300, 400, 500, 600, 700].map((x) => (
              <line key={`v${x}`} x1={x} y1="0" x2={x} y2="450" />
            ))}
          </g>

          {/* Elevation contours bleeding past viewBox edges */}
          <g stroke="#B8AC96" strokeWidth="1.5" fill="none">
            <path d="M-60 96 C140 120, 290 78, 490 108 C650 132, 760 88, 860 112" />
            <path
              d="M-60 156 C160 182, 320 120, 520 164 C680 202, 780 144, 860 172"
              strokeDasharray="6 6"
            />
            <path d="M-60 220 C180 244, 350 188, 560 232 C700 264, 790 214, 860 240" />
            <path
              d="M-60 288 C180 308, 370 266, 580 308 C710 332, 790 288, 860 308"
              strokeDasharray="6 6"
            />
          </g>

          {/* Full-bleed approach road */}
          <rect
            x="-40"
            y="348"
            width="880"
            height="54"
            fill="#DDD4C3"
            stroke="#8D8475"
            strokeWidth="1.5"
          />
          <line
            x1="-40"
            y1="375"
            x2="840"
            y2="375"
            stroke="#F7F4ED"
            strokeWidth="2.5"
            strokeDasharray="16 12"
          />

          {/* Plot parcels (kept below header band) */}
          <polygon
            points="72,148 276,136 276,348 72,348"
            fill="#FCFBF8"
            fillOpacity="0.72"
            stroke="#143822"
            strokeWidth="2.2"
          />
          <rect
            x="98"
            y="180"
            width="152"
            height="140"
            rx="4"
            fill="#7A8E6E"
            fillOpacity="0.14"
            stroke="#4F6344"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />

          <polygon
            points="296,134 510,144 510,348 296,348"
            fill="#FCFBF8"
            fillOpacity="0.92"
            stroke="#143822"
            strokeWidth="3"
          />
          <rect
            x="324"
            y="170"
            width="158"
            height="152"
            rx="4"
            fill="#143822"
            fillOpacity="0.08"
            stroke="#846133"
            strokeWidth="1.8"
            strokeDasharray="6 5"
          />
          <rect
            x="356"
            y="210"
            width="94"
            height="64"
            rx="4"
            fill="#143822"
            fillOpacity="0.16"
            stroke="#143822"
            strokeWidth="1.8"
          />

          <polygon
            points="530,146 728,160 728,348 530,348"
            fill="#FCFBF8"
            fillOpacity="0.72"
            stroke="#143822"
            strokeWidth="2.2"
          />
          <rect
            x="556"
            y="184"
            width="146"
            height="136"
            rx="4"
            fill="#7A8E6E"
            fillOpacity="0.14"
            stroke="#4F6344"
            strokeWidth="1.5"
            strokeDasharray="6 5"
          />

          {/* Tree canopy markers */}
          <g fill="#7A8E6E" fillOpacity="0.35" stroke="#4F6344" strokeWidth="1.4">
            <circle cx="108" cy="164" r="12" />
            <circle cx="244" cy="326" r="12" />
            <circle cx="560" cy="326" r="11" />
            <circle cx="696" cy="180" r="14" />
            <circle cx="332" cy="326" r="10" />
          </g>
        </svg>

        {/* Crisp HTML labels — slim top bar above parcels & compact centered chips inside each parcel */}
        <div className="pointer-events-none relative flex h-full flex-col justify-between">
          <div className="flex items-center justify-between gap-2 bg-forest px-3.5 py-2 text-ivory">
            <div className="min-w-0">
              <p className="truncate font-serif text-sm leading-tight font-medium sm:text-base">
                Contours, Setbacks &amp; Road Access
              </p>
            </div>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-sand/60 bg-forest-mid text-[11px] leading-none font-bold text-sand-soft">
              N
            </span>
          </div>

          <div className="mx-auto flex w-full max-w-[780px] items-center justify-around px-6 pb-2 sm:px-10">
            <span className="rounded bg-ivory-card/95 px-2.5 py-0.5 font-serif text-xs font-semibold text-forest shadow-sm sm:text-sm">
              Plot A
            </span>
            <span className="rounded border border-ochre-ink/45 bg-ivory-card px-2.5 py-0.5 font-serif text-xs font-semibold text-forest shadow-sm sm:text-sm">
              Plot B · Setback
            </span>
            <span className="rounded bg-ivory-card/95 px-2.5 py-0.5 font-serif text-xs font-semibold text-forest shadow-sm sm:text-sm">
              Plot C
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 bg-ivory-card/95 px-3.5 py-1.5 text-[11px] font-medium text-charcoal">
            <span className="text-forest">Approach road checked on site</span>
            <span className="hidden text-charcoal-muted sm:inline">Illustrative layout</span>
          </div>
        </div>
      </div>
    );
  }

  // Advisory scope matrix — compact in card grid to match sibling 16:10 height cleanly
  if (variant === 'card') {
    return (
      <div
        role="region"
        aria-label="Illustrative advisory scope covering residential assets, plotted mandates, and commercial spaces across Mumbai, Navi Mumbai, and Raigad"
        className="flex aspect-[16/10] w-full flex-col justify-between bg-forest p-4 text-ivory"
      >
        <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-sand">
          Mumbai · Navi Mumbai · Raigad
        </p>
        <div className="my-auto divide-y divide-ivory/15 border-y border-ivory/15">
          {advisoryPillars.map(({ num, title, Icon }) => (
            <div key={num} className="flex items-center gap-3 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-forest-mid text-ochre ring-1 ring-ivory/15">
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
              <p className="min-w-0 flex-1 truncate font-serif text-lg leading-none font-medium text-ivory">
                {title}
              </p>
              <span className="font-serif text-xs font-medium text-ochre tabular-nums">{num}</span>
            </div>
          ))}
        </div>
        <p className="text-[11px] font-medium text-sand/85">Dedicated client briefs</p>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-label="Illustrative advisory scope covering residential assets, plotted mandates, and commercial spaces across Mumbai, Navi Mumbai, and Raigad"
      className="flex h-full flex-col justify-between bg-forest p-5 text-ivory sm:p-6"
    >
      <div>
        <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sand">
          Mumbai · Navi Mumbai · Raigad
        </p>
        <div className="mt-4 divide-y divide-ivory/15 border-y border-ivory/15">
          {advisoryPillars.map(({ num, title, detail, Icon }) => (
            <div key={num} className="flex items-start gap-3.5 py-3.5">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest-mid text-ochre ring-1 ring-ivory/15">
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-serif text-xl leading-snug font-medium text-ivory">{title}</p>
                  <span className="font-serif text-sm font-medium text-ochre tabular-nums">
                    {num}
                  </span>
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-ivory/80">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] uppercase text-sand/85">
        Dedicated client briefs · by appointment
      </p>
    </div>
  );
}
