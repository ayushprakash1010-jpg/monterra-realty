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
    route: 'Via Atal Setu / Sion–Panvel Expressway → Neral / Chowk',
    character: 'Lush Sahyadri foothills, hill reservoirs & gated weekend homes',
    x: 274,
    y: 112,
  },
  Pali: {
    driveTime: '~2 to 2.5 hrs from Mumbai',
    route: 'Via Atal Setu / Mumbai–Pune Expressway → Khopoli–Pali Highway',
    character: 'Expansive agricultural land, orchards & quiet Raigad valleys',
    x: 230,
    y: 224,
  },
  'Nearby Destinations': {
    driveTime: '~1 to 2.5 hrs across peripheral pockets',
    route: 'Panvel / Khalapur / Khopoli / Konkan transition belt',
    character: 'Selected land & residential corridors vetted for access and title',
    x: 164,
    y: 162,
  },
};

export default function CorridorSchematic({
  activeCorridor = 'Karjat',
  onSelectCorridor,
}: CorridorSchematicProps) {
  const active = corridorDetails[activeCorridor];

  return (
    <div className="rounded-xl border border-sand bg-ivory-card p-5">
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
          <path d="M0 0 L48 0 C60 75, 40 150, 52 275 L0 275 Z" fill="#DCE2D8" opacity="0.7" />

          {/* Minimalist North compass marker */}
          <g transform="translate(348, 28)">
            <circle r="11" fill="#F7F4ED" fillOpacity="0.85" stroke="#D8CCB8" strokeWidth="1" />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              fill="#4F6344"
              fontSize="9"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              N
            </text>
          </g>

          {/* Expressway & Arterial Lines */}
          <path
            d="M54 96 C95 108, 128 136, 164 162 C204 168, 240 132, 274 112"
            fill="none"
            stroke="#7A8E6E"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <path
            d="M164 162 C186 190, 206 208, 230 224"
            fill="none"
            stroke="#7A8E6E"
            strokeWidth="2"
            strokeDasharray="5 4"
          />

          {/* Subtle highway pill */}
          <text
            x="104"
            y="102"
            fill="#4F6344"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
            style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
          >
            Atal Setu / Expy
          </text>

          {/* Mumbai HQ Anchor (labels placed above/left of spline to avoid line collisions) */}
          <g transform="translate(54, 96)">
            <circle r="7" fill="#1F2421" />
            <circle r="3" fill="#F7F4ED" />
            <text
              x="0"
              y="-24"
              textAnchor="middle"
              fill="#1F2421"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
              style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
            >
              MUMBAI (HQ)
            </text>
            <text
              x="0"
              y="-13"
              textAnchor="middle"
              fill="#4B524D"
              fontSize="8.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
              style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '4px' }}
            >
              Advisory Desk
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
                    x={isNearby ? -44 : -18}
                    y={isNearby ? -36 : -18}
                    width={isNearby ? 88 : 80}
                    height={isNearby ? 52 : 36}
                    rx="8"
                    fill="transparent"
                  />
                )}
                <circle
                  r={isSelected ? '17' : '0'}
                  fill="#143822"
                  opacity={isSelected ? '0.14' : '0'}
                  className="transition-all duration-300"
                />
                <circle
                  r={isSelected ? '8.5' : '6'}
                  fill={isSelected ? '#143822' : '#FCFBF8'}
                  stroke="#143822"
                  strokeWidth="2"
                  className="transition-all duration-300"
                />
                {isSelected && <circle r="3" fill="#F7F4ED" />}
                <text
                  x={isNearby ? -4 : 14}
                  y={isNearby ? -19 : 4}
                  textAnchor={isNearby ? 'middle' : 'start'}
                  fill={isSelected ? '#143822' : '#4B524D'}
                  fontSize={isSelected ? '11.5' : '10'}
                  fontWeight={isSelected ? '700' : '500'}
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  style={{ paintOrder: 'stroke', stroke: '#ECE7DC', strokeWidth: '5px' }}
                >
                  {isNearby ? 'Nearby Belt' : key}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-sand/80 pt-3.5 text-[13px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-semibold text-forest">{activeCorridor} Corridor</span>
          <span className="font-medium text-sage-deep">{active.driveTime}</span>
        </div>
        <p className="text-charcoal-muted">{active.route}</p>
        <p className="text-xs text-charcoal-muted/95">{active.character}</p>
      </div>
    </div>
  );
}
