import type { DigitalProduct } from '../data/products';

interface ProductVisualProps {
  product: DigitalProduct;
  compact?: boolean;
}

/**
 * Custom architectural vector visual matching MONTRILOGE's obsidian, silver, and electric-blue identity.
 * Ensures zero broken images across the digital marketplace catalog.
 */
export function ProductVisual({ product, compact = false }: ProductVisualProps) {
  const accent = product.visualAccent;
  const heightClass = compact ? 'aspect-[4/3]' : 'aspect-[4/3]';

  return (
    <div
      className={`relative ${heightClass} w-full overflow-hidden bg-[#111318] border border-white/10 flex items-center justify-center`}
      role="img"
      aria-label={`${product.name} preview artwork`}
    >
      <svg
        viewBox="0 0 400 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`g-${product.id}`} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
            <stop offset="100%" stopColor="#090A0C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="#101217" />
        <rect width="400" height="300" fill={`url(#g-${product.id})`} />

        {/* Subtle drafting lines */}
        <path d="M0 75H400M0 225H400M100 0V300M300 0V300" stroke="#C0B9CC" strokeOpacity="0.06" strokeWidth="1" />

        {product.visualStyle === 'grid' && (
          <g>
            <rect x="64" y="48" width="272" height="204" rx="4" stroke="#C0B9CC" strokeOpacity="0.32" strokeWidth="1.2" fill="#17191E" />
            <line x1="64" y1="80" x2="336" y2="80" stroke="#C0B9CC" strokeOpacity="0.18" />
            <circle cx="84" cy="64" r="3" fill="#55565F" />
            <circle cx="96" cy="64" r="3" fill="#55565F" />
            <rect x="86" y="102" width="120" height="12" fill="#D0D1D0" fillOpacity="0.82" />
            <rect x="86" y="124" width="90" height="6" fill="#9996A2" fillOpacity="0.45" />
            <rect x="86" y="148" width="66" height="22" rx="2" fill={accent} />
            <rect x="228" y="102" width="88" height="124" stroke="#C0B9CC" strokeOpacity="0.24" fill="#0F1116" />
            <circle cx="272" cy="164" r="24" stroke={accent} strokeOpacity="0.7" strokeWidth="1.2" />
          </g>
        )}

        {product.visualStyle === 'layers' && (
          <g>
            <rect x="92" y="66" width="180" height="124" rx="3" fill="#14161B" stroke="#55565F" strokeWidth="1.2" />
            <rect x="116" y="90" width="180" height="124" rx="3" fill="#1A1D24" stroke="#9996A2" strokeOpacity="0.5" strokeWidth="1.2" />
            <rect x="140" y="114" width="180" height="124" rx="3" fill="#21242D" stroke={accent} strokeOpacity="0.7" strokeWidth="1.2" />
            <rect x="160" y="138" width="92" height="10" fill="#D0D1D0" fillOpacity="0.75" />
            <rect x="160" y="158" width="136" height="6" fill="#9996A2" fillOpacity="0.4" />
            <rect x="160" y="176" width="110" height="6" fill="#9996A2" fillOpacity="0.28" />
          </g>
        )}

        {product.visualStyle === 'monolith' && (
          <g>
            <polygon points="200,52 276,128 200,248 124,128" stroke="#C0B9CC" strokeOpacity="0.45" strokeWidth="1.4" fill="#16181F" />
            <polygon points="200,52 276,128 200,152" fill="#C0B9CC" fillOpacity="0.14" />
            <polygon points="200,52 124,128 200,152" fill="#D0D1D0" fillOpacity="0.06" />
            <line x1="200" y1="52" x2="200" y2="248" stroke="#C0B9CC" strokeOpacity="0.25" />
            <circle cx="200" cy="152" r="46" stroke={accent} strokeOpacity="0.32" strokeDasharray="3 4" />
          </g>
        )}

        {product.visualStyle === 'frames' && (
          <g>
            <rect x="64" y="64" width="84" height="148" rx="3" stroke="#C0B9CC" strokeOpacity="0.3" fill="#16181E" />
            <rect x="158" y="48" width="84" height="180" rx="3" stroke={accent} strokeOpacity="0.7" fill="#1A1D24" />
            <rect x="252" y="64" width="84" height="148" rx="3" stroke="#C0B9CC" strokeOpacity="0.3" fill="#16181E" />
            <rect x="172" y="76" width="56" height="64" fill="#0F1116" stroke="#C0B9CC" strokeOpacity="0.2" />
            <line x1="172" y1="158" x2="220" y2="158" stroke="#D0D1D0" strokeWidth="2" />
            <line x1="172" y1="170" x2="206" y2="170" stroke="#9996A2" strokeOpacity="0.5" strokeWidth="1.5" />
          </g>
        )}

        {product.visualStyle === 'editorial' && (
          <g>
            <rect x="116" y="42" width="168" height="216" rx="2" fill="#17191E" stroke="#C0B9CC" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="138" y1="42" x2="138" y2="258" stroke="#C0B9CC" strokeOpacity="0.16" />
            <rect x="156" y="84" width="102" height="10" fill="#D0D1D0" fillOpacity="0.82" />
            <rect x="156" y="102" width="76" height="10" fill="#C0B9CC" fillOpacity="0.55" />
            <line x1="156" y1="132" x2="254" y2="132" stroke="#287BFF" strokeWidth="1.5" />
            <rect x="156" y="152" width="96" height="4" fill="#9996A2" fillOpacity="0.35" />
            <rect x="156" y="164" width="84" height="4" fill="#9996A2" fillOpacity="0.35" />
            <rect x="156" y="176" width="92" height="4" fill="#9996A2" fillOpacity="0.35" />
          </g>
        )}

        {product.visualStyle === 'mobile' && (
          <g>
            <rect x="148" y="34" width="104" height="232" rx="16" fill="#15171D" stroke="#C0B9CC" strokeOpacity="0.5" strokeWidth="1.4" />
            <rect x="184" y="46" width="32" height="4" rx="2" fill="#55565F" />
            <rect x="160" y="64" width="80" height="72" rx="4" fill="#0F1116" stroke={accent} strokeOpacity="0.55" />
            <rect x="160" y="150" width="80" height="26" rx="3" fill="#1F222A" />
            <rect x="160" y="186" width="80" height="26" rx="3" fill="#1F222A" />
            <rect x="160" y="226" width="80" height="22" rx="4" fill={accent} />
          </g>
        )}

        {product.visualStyle === 'terminal' && (
          <g>
            <rect x="68" y="58" width="264" height="184" rx="4" fill="#13151B" stroke="#C0B9CC" strokeOpacity="0.32" />
            <line x1="68" y1="84" x2="332" y2="84" stroke="#C0B9CC" strokeOpacity="0.16" />
            <rect x="88" y="106" width="128" height="6" fill="#287BFF" fillOpacity="0.8" />
            <rect x="88" y="124" width="194" height="5" fill="#9996A2" fillOpacity="0.45" />
            <rect x="88" y="140" width="164" height="5" fill="#9996A2" fillOpacity="0.35" />
            <rect x="88" y="156" width="210" height="5" fill="#C0B9CC" fillOpacity="0.5" />
            <rect x="88" y="176" width="112" height="5" fill="#9996A2" fillOpacity="0.35" />
            <rect x="88" y="198" width="144" height="16" fill="#1B1E25" stroke="#55565F" />
          </g>
        )}

        {product.visualStyle === 'compass' && (
          <g>
            <circle cx="200" cy="150" r="82" stroke="#C0B9CC" strokeOpacity="0.35" strokeWidth="1.2" />
            <circle cx="200" cy="150" r="56" stroke="#9996A2" strokeOpacity="0.22" strokeDasharray="4 4" />
            <line x1="200" y1="54" x2="200" y2="246" stroke="#C0B9CC" strokeOpacity="0.18" />
            <line x1="104" y1="150" x2="296" y2="150" stroke="#C0B9CC" strokeOpacity="0.18" />
            <polygon points="200,92 214,150 200,208 186,150" fill={accent} fillOpacity="0.72" />
            <circle cx="200" cy="150" r="6" fill="#090A0C" stroke="#D0D1D0" strokeWidth="1.5" />
          </g>
        )}
      </svg>

      <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-[#9996A2] tabular-nums">
        <span>{product.sku}</span>
        <span>Sample Preview</span>
      </div>
    </div>
  );
}
