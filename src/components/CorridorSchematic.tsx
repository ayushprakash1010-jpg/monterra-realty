import type { CorridorLocation } from '../data/properties';

interface CorridorSchematicProps {
  activeCorridor?: CorridorLocation;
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
    route: 'Via Atal Setu / Sion–Panvel Expressway → Chowk / Neral',
    character: 'Lush Sahyadri foothills, hill reservoirs & gated weekend homes',
    x: 270,
    y: 118,
  },
  Pali: {
    driveTime: '~2 to 2.5 hrs from Mumbai',
    route: 'Via Mumbai–Pune Expressway → Khopoli–Pali Highway',
    character: 'Expansive agricultural land, orchards & quiet Raigad valleys',
    x: 225,
    y: 228,
  },
  'Nearby Destinations': {
    driveTime: '~1 to 2.5 hrs across peripheral pockets',
    route: 'Panvel / Khalapur / Khopoli / Konkan transition belt',
    character: 'Selected land & residential corridors vetted for access and title',
    x: 168,
    y: 158,
  },
};

export default function CorridorSchematic({
  activeCorridor = 'Karjat',
  onSelectCorridor,
}: CorridorSchematicProps) {
  const active = corridorDetails[activeCorridor];

  return (
    <div className="rounded-xl border border-sand bg-ivory-card p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sage-deep">
          Regional Corridor Context
        </span>
        <span className="text-xs font-medium text-charcoal-muted">Maharashtra Countryside Belt</span>
      </div>

      <div className="relative overflow-hidden rounded-lg border border-sand/80 bg-[#ECE7DC]">
        <svg
          viewBox="0 0 380 275"
          className="h-auto w-full"
          role={onSelectCorridor ? 'group' : 'img'}
          aria-label="Schematic corridor map connecting Mumbai to Karjat, Pali, and nearby destinations"
        >
          {/* Subtle topographic contour rings */}
          <path
            d="M210 20 C275 45, 325 90, 355 160 C340 220, 290 265, 220 270"
            fill="none"
            stroke="#D8CCB8"
            strokeWidth="1.2"
          />
          <path
            d="M250 15 C305 55, 345 105, 365 180"
            fill="none"
            stroke="#D8CCB8"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
          <path
            d="M285 20 C335 70, 360 120, 372 205"
            fill="none"
            stroke="#C7BAA4"
            strokeWidth="1"
          />

          {/* Western Coastline subtle hint */}
          <path
            d="M0 0 L52 0 C65 75, 42 150, 56 275 L0 275 Z"
            fill="#DCE2D8"
            opacity="0.7"
          />

          {/* Expressway & Arterial Lines */}
          <path
            d="M54 96 C95 106, 130 132, 168 158 C205 168, 240 136, 270 118"
            fill="none"
            stroke="#7A8E6E"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <path
            d="M168 158 C186 190, 204 210, 225 228"
            fill="none"
            stroke="#7A8E6E"
            strokeWidth="2"
            strokeDasharray="5 4"
          />

          {/* Mumbai HQ Anchor */}
          <g transform="translate(54, 96)">
            <circle r="7" fill="#1F2421" />
            <circle r="3" fill="#F7F4ED" />
            <text
              x="14"
              y="-7"
              fill="#1F2421"
              fontSize="11"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
              style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
            >
              MUMBAI (HQ)
            </text>
            <text
              x="14"
              y="7"
              fill="#4B524D"
              fontSize="9"
              fontFamily="Plus Jakarta Sans, sans-serif"
              style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '3px' }}
            >
              Advisory Office
            </text>
          </g>

          {/* Corridor Pins */}
          {(Object.keys(corridorDetails) as CorridorLocation[]).map((key) => {
            const pt = corridorDetails[key];
            const isSelected = key === activeCorridor;
            const isNearby = key === 'Nearby Destinations';
            return (
              <g
                key={key}
                transform={`translate(${pt.x}, ${pt.y})`}
                className={
                  onSelectCorridor ? 'cursor-pointer focus:outline-none' : undefined
                }
                role={onSelectCorridor ? 'button' : undefined}
                tabIndex={onSelectCorridor ? 0 : undefined}
                aria-label={onSelectCorridor ? `Select ${key} corridor` : undefined}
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
                    x={isNearby ? -42 : -18}
                    y={isNearby ? -30 : -18}
                    width={isNearby ? 84 : 76}
                    height={isNearby ? 46 : 36}
                    rx="8"
                    fill="transparent"
                  />
                )}
                {isSelected && (
                  <circle r="17" fill="#143822" opacity="0.14" />
                )}
                <circle
                  r={isSelected ? '8.5' : '6'}
                  fill={isSelected ? '#143822' : '#FCFBF8'}
                  stroke="#143822"
                  strokeWidth="2"
                />
                {isSelected && <circle r="3" fill="#F7F4ED" />}
                <text
                  x={isNearby ? 0 : 14}
                  y={isNearby ? -14 : 4}
                  textAnchor={isNearby ? 'middle' : 'start'}
                  fill={isSelected ? '#143822' : '#4B524D'}
                  fontSize={isSelected ? '11.5' : '10'}
                  fontWeight={isSelected ? '700' : '500'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
                >
                  {isNearby ? 'Nearby Belt' : key}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-sand/80 pt-3.5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-forest">{activeCorridor} Corridor</span>
          <span className="font-medium text-sage-deep">{active.driveTime}</span>
        </div>
        <p className="text-charcoal-muted">{active.route}</p>
        <p className="text-[11px] text-charcoal-muted/90">{active.character}</p>
      </div>
    </div>
  );
}
