import { useEffect, useId, useRef, useState } from 'react';
import type { CorridorLocation } from '../data/properties';

interface CorridorSchematicProps {
  activeCorridor?: CorridorLocation | '';
  onSelectCorridor?: (corridor: CorridorLocation) => void;
}

const corridorDetails: Record<
  CorridorLocation,
  {
    driveTime: string;
    route: string;
    character: string;
    x: number;
    y: number;
  }
> = {
  Karjat: {
    driveTime: '~1.5 to 2 hrs from Mumbai',
    route: 'Via Atal Setu / Sion–Panvel Expressway → Neral / Chowk',
    character: 'Lush Sahyadri foothills, hill reservoirs & gated weekend homes',
    x: 280,
    y: 112,
  },
  Pali: {
    driveTime: '~2 to 2.5 hrs from Mumbai',
    route: 'Via Atal Setu / Mumbai–Pune Expressway → Khopoli–Pali Highway',
    character: 'Expansive agricultural land, orchards & quiet Raigad valleys',
    x: 236,
    y: 226,
  },
  'Nearby Destinations': {
    driveTime: '~1 to 2.5 hrs across peripheral pockets',
    route: 'Panvel / Khalapur / Khopoli / Konkan transition belt',
    character: 'Selected land & residential corridors vetted for access and title',
    x: 168,
    y: 164,
  },
};

export default function CorridorSchematic({
  activeCorridor = 'Karjat',
  onSelectCorridor,
}: CorridorSchematicProps) {
  const active = activeCorridor ? corridorDetails[activeCorridor] : null;
  const rawMaskId = useId();
  const maskId = `corridor-route-mask-${rawMaskId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(
    () => typeof IntersectionObserver === 'undefined',
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.95) {
      setDrawn(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`rounded-xl border border-sand bg-ivory-card p-5 ${drawn ? 'corridor-drawn' : ''}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="text-xs font-semibold tracking-[0.16em] uppercase text-sage-deep">
          Regional Corridor Context
        </span>
        <span className="text-xs font-medium text-charcoal-muted">
          {onSelectCorridor ? 'Click a corridor pin to pre-select' : 'Maharashtra Countryside Belt'}
        </span>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-sand/80 bg-[#ECE7DC]">
        <svg
          viewBox="0 0 400 280"
          className="h-auto w-full"
          role={onSelectCorridor ? 'group' : 'img'}
          aria-label="Schematic corridor map connecting Mumbai to Karjat, Pali, and nearby destinations"
        >
          <defs>
            <mask id={maskId}>
              <path
                d="M58 96 C100 108, 132 136, 168 164 C208 170, 246 132, 280 112"
                fill="none"
                stroke="#ffffff"
                strokeWidth="8"
                strokeLinecap="round"
                pathLength="100"
                className="corridor-mask-path"
              />
              <path
                d="M168 164 C190 192, 212 210, 236 226"
                fill="none"
                stroke="#ffffff"
                strokeWidth="8"
                strokeLinecap="round"
                pathLength="100"
                className="corridor-mask-path"
              />
            </mask>
          </defs>

          {/* Subtle topographic contour rings */}
          <path
            d="M220 20 C285 45, 338 90, 368 162 C352 224, 302 268, 230 274"
            fill="none"
            stroke="#D8CCB8"
            strokeWidth="1.2"
          />
          <path
            d="M262 15 C318 55, 358 105, 378 182"
            fill="none"
            stroke="#D8CCB8"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M298 20 C348 70, 374 120, 386 208"
            fill="none"
            stroke="#C7BAA4"
            strokeWidth="1"
          />

          {/* Western Coastline subtle hint */}
          <path d="M0 0 L52 0 C64 76, 44 154, 56 280 L0 280 Z" fill="#DCE2D8" opacity="0.7" />

          {/* Minimalist North compass marker */}
          <g transform="translate(366, 28)">
            <circle r="13" fill="#F7F4ED" fillOpacity="0.9" stroke="#D8CCB8" strokeWidth="1" />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              fill="#4F6344"
              fontSize="11"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              N
            </text>
          </g>

          {/* Expressway & Arterial Lines (masked for smooth stroke-dashoffset draw) */}
          <g mask={`url(#${maskId})`}>
            <path
              d="M58 96 C100 108, 132 136, 168 164 C208 170, 246 132, 280 112"
              fill="none"
              stroke="#7A8E6E"
              strokeWidth="2.2"
              strokeDasharray="5 4"
            />
            <path
              d="M168 164 C190 192, 212 210, 236 226"
              fill="none"
              stroke="#7A8E6E"
              strokeWidth="2.2"
              strokeDasharray="5 4"
            />
          </g>

          {/* Subtle highway label */}
          <text
            x="114"
            y="96"
            fill="#4F6344"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
          >
            Atal Setu / Expy
          </text>

          {/* Mumbai HQ Anchor */}
          <g transform="translate(58, 96)">
            <circle r="7.5" fill="#1F2421" />
            <circle r="3" fill="#F7F4ED" />
            <text
              x="0"
              y="-26"
              textAnchor="middle"
              fill="#1F2421"
              fontSize="12"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
              style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4.5px' }}
            >
              MUMBAI (HQ)
            </text>
            <text
              x="0"
              y="-13"
              textAnchor="middle"
              fill="#4B524D"
              fontSize="10.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
            >
              Advisory Desk
            </text>
          </g>

          {/* Corridor Pins */}
          <g className="corridor-pin-group">
            {(Object.keys(corridorDetails) as CorridorLocation[]).map((key) => {
              const pt = corridorDetails[key];
              const isSelected = Boolean(activeCorridor) && key === activeCorridor;
              const isNearby = key === 'Nearby Destinations';
              const displayLabel = isNearby ? 'Nearby Belt' : key;
              return (
                <g
                  key={key}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  className={
                    onSelectCorridor ? 'group cursor-pointer focus:outline-none' : undefined
                  }
                  role={onSelectCorridor ? 'button' : undefined}
                  tabIndex={onSelectCorridor ? 0 : undefined}
                  aria-label={onSelectCorridor ? `Select ${displayLabel}` : undefined}
                  aria-pressed={onSelectCorridor ? isSelected : undefined}
                  onClick={() => onSelectCorridor?.(key)}
                  onKeyDown={
                    onSelectCorridor
                      ? (e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectCorridor(key);
                          }
                        }
                      : undefined
                  }
                >
                  {onSelectCorridor && (
                    <rect
                      x={isNearby ? -78 : -18}
                      y={isNearby ? -20 : -20}
                      width={isNearby ? 98 : 96}
                      height={isNearby ? 52 : 40}
                      rx="8"
                      fill="transparent"
                    />
                  )}
                  <circle
                    r="14"
                    fill="none"
                    stroke="#143822"
                    strokeWidth="2.5"
                    strokeDasharray="3 2.5"
                    className="opacity-0 transition-opacity duration-150 group-focus-visible:opacity-100"
                  />
                  <circle
                    r={isSelected ? '17.5' : '0'}
                    fill="#143822"
                    opacity={isSelected ? '0.14' : '0'}
                    className="transition-all duration-300"
                  />
                  <circle
                    r={isSelected ? '8.5' : '6.5'}
                    fill={isSelected ? '#143822' : '#FCFBF8'}
                    stroke="#143822"
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                  {isSelected && <circle r="3" fill="#F7F4ED" />}
                  <text
                    x={isNearby ? -10 : 15}
                    y={isNearby ? 27 : 4.5}
                    textAnchor={isNearby ? 'end' : 'start'}
                    fill={isSelected ? '#143822' : '#4B524D'}
                    fontSize={isSelected ? '13.5' : '12'}
                    fontWeight={isSelected ? '700' : '600'}
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '5px' }}
                  >
                    {displayLabel}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-sand/80 pt-3.5 text-[13px]">
        {active ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-semibold text-forest">{activeCorridor} Corridor</span>
              <span className="font-medium text-sage-deep">{active.driveTime}</span>
            </div>
            <p className="text-charcoal-muted">{active.route}</p>
            <p className="text-xs text-charcoal-muted/95">{active.character}</p>
          </>
        ) : (
          <p className="text-charcoal-muted">
            Select a pin above (optional) to pre-fill your preferred location and view typical
            route context from Mumbai.
          </p>
        )}
      </div>
    </div>
  );
}
