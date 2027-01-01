import React from 'react';
import type { ArtworkKind, ProductVariant } from '../types/store';

interface StudioArtworkProps {
  kind: ArtworkKind;
  variant: ProductVariant;
  className?: string;
}

/**
 * Refined architectural studio plates for catalog objects beyond the
 * generated photo slots. Tones adapt dynamically to the selected variant.
 */
export const StudioArtwork: React.FC<StudioArtworkProps> = ({ kind, variant, className = '' }) => {
  const primary = variant.hex;
  const secondary = variant.accentHex ?? '#DDD4C6';
  const uid = `${kind}-${variant.id}`.replace(/[^a-zA-Z0-9-]/g, '');

  return (
    <svg
      viewBox="0 0 400 300"
      className={`w-full h-full block select-none ${className}`}
      role="img"
      aria-label={`${kind.replace(/-/g, ' ')} in ${variant.name}`}
    >
      <defs>
        <linearGradient id={`bg-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F3EFE7" />
          <stop offset="55%" stopColor="#ECE6DB" />
          <stop offset="100%" stopColor="#E3DBCE" />
        </linearGradient>
        <linearGradient id={`plinth-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8E1D4" />
          <stop offset="100%" stopColor="#D7CEBE" />
        </linearGradient>
        <linearGradient id={`obj-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="55%" stopColor={primary} />
          <stop offset="100%" stopColor="#1F1E1C" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="#FAF8F4" />
          <stop offset="45%" stopColor="#E6E2DA" />
          <stop offset="70%" stopColor="#F4F1EB" />
          <stop offset="100%" stopColor="#D5CFC4" />
        </linearGradient>
        <radialGradient id={`glow-${uid}`} cx="50%" cy="62%" r="48%">
          <stop offset="0%" stopColor="#FFF7E4" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#F3DFBC" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F3DFBC" stopOpacity="0" />
        </radialGradient>
        <filter id={`soft-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="300" fill={`url(#bg-${uid})`} />
      {/* Subtle daylight beam from left window */}
      <polygon points="0,0 185,0 115,300 0,300" fill="#FFFFFF" opacity="0.28" />
      <polygon points="45,0 90,0 25,300 0,300" fill="#FFFFFF" opacity="0.18" />

      {kind === 'arched-mirror' && (
        <g>
          {/* Console plinth */}
          <rect x="0" y="246" width="400" height="54" fill={`url(#plinth-${uid})`} />
          <line x1="0" y1="246" x2="400" y2="246" stroke="#CFC5B4" strokeWidth="1" />
          {/* Cast shadow */}
          <path d="M138 246 L278 246 L296 232 L252 60 C248 40 228 28 206 28 L194 28 Z" fill="#1F1E1C" opacity="0.08" filter={`url(#soft-${uid})`} />
          {/* Outer frame */}
          <path
            d="M126 246 L126 108 C126 63 159 30 200 30 C241 30 274 63 274 108 L274 246 Z"
            fill={primary}
          />
          {/* Inner bevel */}
          <path
            d="M134 246 L134 109 C134 69 164 38 200 38 C236 38 266 69 266 109 L266 246 Z"
            fill={secondary}
            opacity="0.55"
          />
          {/* Reflective mirror plane */}
          <path
            d="M138 246 L138 110 C138 72 166 42 200 42 C234 42 262 72 262 110 L262 246 Z"
            fill={`url(#glass-${uid})`}
          />
          {/* Architectural diagonal sheen */}
          <path d="M138 158 L234 50 L252 66 L138 198 Z" fill="#FFFFFF" opacity="0.5" />
          <path d="M150 246 L262 116 L262 142 L174 246 Z" fill="#FFFFFF" opacity="0.32" />
          {/* Delicate botanical silhouette reflected */}
          <path d="M236 246 Q228 202 212 178" stroke="#6F7D6E" strokeWidth="1.5" fill="none" opacity="0.35" />
          <ellipse cx="215" cy="186" rx="10" ry="4" transform="rotate(-35 215 186)" fill="#6F7D6E" opacity="0.22" />
          <ellipse cx="224" cy="204" rx="11" ry="4.2" transform="rotate(28 224 204)" fill="#6F7D6E" opacity="0.2" />
        </g>
      )}

      {kind === 'fluted-carafe' && (
        <g>
          <rect x="0" y="232" width="400" height="68" fill={`url(#plinth-${uid})`} />
          <ellipse cx="212" cy="240" rx="68" ry="12" fill="#1F1E1C" opacity="0.1" filter={`url(#soft-${uid})`} />
          {/* Travertine coaster */}
          <ellipse cx="200" cy="236" rx="66" ry="11" fill="#CFC4B2" />
          <ellipse cx="200" cy="232" rx="66" ry="11" fill="#E6DDD0" />
          {/* Carafe body */}
          <path
            d="M158 228 L166 130 Q168 112 182 104 L182 88 L218 88 L218 104 Q232 112 234 130 L242 228 Q200 242 158 228 Z"
            fill={primary}
          />
          {/* Subtle vertical fluting */}
          {[172, 181, 190, 200, 210, 219, 228].map((x) => (
            <line
              key={x}
              x1={x}
              y1="118"
              x2={x + (x - 200) * 0.14}
              y2="229"
              stroke={x < 200 ? '#FFFFFF' : '#1F1E1C'}
              strokeWidth={x < 200 ? '1.6' : '1.2'}
              opacity={x < 200 ? '0.26' : '0.16'}
            />
          ))}
          {/* Fitted tumbler cap */}
          <path
            d="M174 102 L177 56 Q200 49 223 56 L226 102 Q200 109 174 102 Z"
            fill={secondary}
          />
          <ellipse cx="200" cy="56" rx="23" ry="5" fill="#FFFFFF" opacity="0.28" />
          <path d="M176 62 L202 58 L198 104 L176 102 Z" fill="#FFFFFF" opacity="0.16" />
        </g>
      )}

      {kind === 'arch-bookends' && (
        <g>
          <rect x="0" y="232" width="400" height="68" fill={`url(#plinth-${uid})`} />
          <ellipse cx="205" cy="238" rx="126" ry="12" fill="#1F1E1C" opacity="0.11" filter={`url(#soft-${uid})`} />
          {/* Books resting between bookends */}
          <rect x="166" y="106" width="22" height="126" rx="1" fill="#F2EDE3" stroke="#D5CCB9" />
          <rect x="188" y="92" width="24" height="140" rx="1" fill="#526052" />
          <rect x="212" y="114" width="20" height="118" rx="1" fill="#DDD3C2" />
          {/* Left arch bookend */}
          <path
            d="M96 232 L96 150 C96 112 126 94 166 94 L166 232 Z"
            fill={primary}
          />
          <path d="M116 232 L116 176 C116 156 130 144 148 144 L148 232 Z" fill="#E8E1D4" />
          <path d="M96 150 C96 112 126 94 166 94 L166 108 L108 156 Z" fill="#FFFFFF" opacity="0.22" />
          {/* Right arch bookend */}
          <path
            d="M232 232 L232 94 C272 94 304 112 304 150 L304 232 Z"
            fill={primary}
          />
          <path d="M250 232 L250 144 C268 144 282 156 282 176 L282 232 Z" fill="#DFD7C8" />
          <rect x="232" y="94" width="12" height="138" fill="#1F1E1C" opacity="0.14" />
          {/* Subtle stone mineral flecks */}
          <circle cx="108" cy="186" r="1.4" fill="#1F1E1C" opacity="0.18" />
          <circle cx="152" cy="126" r="1.1" fill="#1F1E1C" opacity="0.16" />
          <circle cx="290" cy="196" r="1.3" fill="#1F1E1C" opacity="0.18" />
        </g>
      )}

      {kind === 'brass-tapers' && (
        <g>
          <rect x="0" y="236" width="400" height="64" fill={`url(#plinth-${uid})`} />
          <ellipse cx="164" cy="241" rx="34" ry="8" fill="#1F1E1C" opacity="0.12" filter={`url(#soft-${uid})`} />
          <ellipse cx="242" cy="241" rx="34" ry="8" fill="#1F1E1C" opacity="0.12" filter={`url(#soft-${uid})`} />
          {/* Soft candlelight glows */}
          <circle cx="160" cy="52" r="40" fill={`url(#glow-${uid})`} />
          <circle cx="238" cy="84" r="36" fill={`url(#glow-${uid})`} />
          {/* Left taller holder */}
          <ellipse cx="160" cy="236" rx="28" ry="6" fill={primary} />
          <rect x="155" y="128" width="10" height="108" fill={`url(#obj-${uid})`} />
          <path d="M144 128 L176 128 L172 138 L148 138 Z" fill={secondary} />
          <rect x="152" y="114" width="16" height="14" rx="1" fill={primary} />
          {/* Left taper candle */}
          <polygon points="155,114 165,114 163,58 157,58" fill="#F5F0E4" />
          <path d="M160 56 Q165 45 160 36 Q155 45 160 56 Z" fill="#E39D46" />
          <path d="M160 54 Q162.5 47 160 42 Q157.5 47 160 54 Z" fill="#FFF3C7" />
          {/* Right shorter holder */}
          <ellipse cx="238" cy="236" rx="26" ry="5.5" fill={primary} />
          <rect x="233" y="156" width="10" height="80" fill={`url(#obj-${uid})`} />
          <path d="M223 156 L253 156 L249 166 L227 166 Z" fill={secondary} />
          <rect x="230" y="143" width="16" height="13" rx="1" fill={primary} />
          {/* Right taper candle */}
          <polygon points="233,143 243,143 241,92 235,92" fill="#F5F0E4" />
          <path d="M238 90 Q242.5 80 238 72 Q233.5 80 238 90 Z" fill="#E39D46" />
          <path d="M238 88 Q240.2 82 238 77 Q235.8 82 238 88 Z" fill="#FFF3C7" />
        </g>
      )}

      {kind === 'wool-desk-mat' && (
        <g>
          {/* Desk perspective surface */}
          <rect x="0" y="120" width="400" height="180" fill={`url(#plinth-${uid})`} />
          {/* Shadow beneath mat */}
          <polygon points="48,224 342,224 358,158 76,158" fill="#1F1E1C" opacity="0.1" filter={`url(#soft-${uid})`} />
          {/* Merino felt mat */}
          <polygon points="44,218 338,218 356,150 74,150" fill={primary} />
          {/* Subtle top edge highlight & felt thickness */}
          <polygon points="44,218 338,218 338,224 44,224" fill="#1F1E1C" opacity="0.22" />
          <polygon points="338,218 356,150 356,156 338,224" fill="#1F1E1C" opacity="0.16" />
          {/* Stitched perimeter line */}
          <polygon points="56,210 328,210 344,157 82,157" fill="none" stroke={secondary} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
          {/* Brass stylus resting on mat */}
          <line x1="252" y1="192" x2="316" y2="170" stroke="#B08968" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="252" y1="192" x2="316" y2="170" stroke="#E4C8A4" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
          {/* Closed archival notebook */}
          <polygon points="94,198 186,198 196,162 112,162" fill="#F6F2EA" />
          <polygon points="94,198 186,198 186,204 94,204" fill="#DDD5C7" />
          <polygon points="186,198 196,162 196,168 186,204" fill="#CCC2B1" />
        </g>
      )}

      {kind === 'opaline-pendant' && (
        <g>
          {/* Ambient glow halo */}
          <circle cx="200" cy="182" r="108" fill={`url(#glow-${uid})`} />
          {/* Linen suspension cord */}
          <line x1="200" y1="0" x2="200" y2="96" stroke="#4A453E" strokeWidth="2.5" />
          {/* Brass canopy / collar */}
          <rect x="184" y="88" width="32" height="22" rx="2" fill={secondary} />
          <rect x="184" y="88" width="12" height="22" rx="2" fill="#FFFFFF" opacity="0.2" />
          {/* Fluted opaline shade */}
          <path
            d="M112 204 C112 138 148 106 200 106 C252 106 288 138 288 204 Q200 220 112 204 Z"
            fill={primary}
          />
          {/* Ribs */}
          {[-68, -50, -32, -14, 4, 22, 40, 58].map((offset) => (
            <path
              key={offset}
              d={`M${200 + offset * 0.25} 107 Q${200 + offset} 148 ${200 + offset * 1.15} 209`}
              stroke={offset < 0 ? '#FFFFFF' : '#1F1E1C'}
              strokeWidth="1.4"
              fill="none"
              opacity={offset < 0 ? '0.45' : '0.1'}
            />
          ))}
          {/* Warm bottom opening */}
          <ellipse cx="200" cy="205" rx="88" ry="11" fill="#FFF7E2" opacity="0.92" />
          <ellipse cx="200" cy="206" rx="26" ry="5" fill="#FFFFFF" />
        </g>
      )}

      {kind === 'tea-bowl-set' && (
        <g>
          <rect x="0" y="232" width="400" height="68" fill={`url(#plinth-${uid})`} />
          <ellipse cx="200" cy="238" rx="134" ry="13" fill="#1F1E1C" opacity="0.11" filter={`url(#soft-${uid})`} />
          {/* Walnut serving tray */}
          <rect x="74" y="218" width="252" height="16" rx="3" fill="#5C4332" />
          <rect x="74" y="218" width="252" height="4" rx="2" fill="#7B5C47" />
          {/* Back center bowl */}
          <path d="M164 166 Q164 218 200 218 Q236 218 236 166 Z" fill={secondary} />
          <ellipse cx="200" cy="166" rx="36" ry="7" fill="#E6DFD2" />
          <ellipse cx="200" cy="167" rx="31" ry="4.5" fill="#7A8669" opacity="0.32" />
          {/* Left foreground bowl */}
          <path d="M104 176 Q104 220 138 220 Q172 220 172 176 Z" fill={primary} />
          <ellipse cx="138" cy="176" rx="34" ry="6.5" fill="#ECE5D9" />
          <path d="M106 180 Q108 214 128 218 L124 182 Z" fill="#FFFFFF" opacity="0.16" />
          {/* Right foreground bowl */}
          <path d="M228 176 Q228 220 262 220 Q296 220 296 176 Z" fill={primary} />
          <ellipse cx="262" cy="176" rx="34" ry="6.5" fill="#ECE5D9" />
          <path d="M276 182 Q284 210 266 218 L294 178 Z" fill="#1F1E1C" opacity="0.14" />
        </g>
      )}

      {kind === 'linen-cushion' && (
        <g>
          <rect x="0" y="238" width="400" height="62" fill={`url(#plinth-${uid})`} />
          <ellipse cx="200" cy="242" rx="112" ry="12" fill="#1F1E1C" opacity="0.12" filter={`url(#soft-${uid})`} />
          {/* Flanged outer linen border */}
          <path
            d="M102 68 Q200 58 298 68 Q308 152 298 236 Q200 246 102 236 Q92 152 102 68 Z"
            fill={secondary}
            opacity="0.72"
          />
          {/* Plump cushion body */}
          <path
            d="M114 78 Q200 66 286 78 Q298 152 286 226 Q200 238 114 226 Q102 152 114 78 Z"
            fill={primary}
          />
          {/* Soft fabric lighting folds */}
          <path d="M122 86 Q190 76 238 86 Q180 156 120 218 Q112 152 122 86 Z" fill="#FFFFFF" opacity="0.18" />
          <path d="M278 86 Q288 152 278 218 Q242 224 202 224 Q248 158 278 86 Z" fill="#1F1E1C" opacity="0.14" />
          {/* Delicate woven crosshatch hint */}
          {[112, 148, 184].map((y) => (
            <line key={y} x1="126" y1={y} x2="274" y2={y} stroke="#FFFFFF" strokeWidth="0.6" opacity="0.14" />
          ))}
        </g>
      )}

      {kind === 'brass-sconce' && (
        <g>
          {/* Focused wall light cone */}
          <polygon points="222,138 336,284 134,284" fill={`url(#glow-${uid})`} opacity="0.9" />
          {/* Travertine circular wall backplate */}
          <circle cx="152" cy="144" r="46" fill="#1F1E1C" opacity="0.09" filter={`url(#soft-${uid})`} />
          <circle cx="146" cy="140" r="46" fill="#DDD2C0" />
          <circle cx="146" cy="140" r="42" fill="#E8DFD0" />
          {/* Subtle brass pivot arm */}
          <line x1="146" y1="140" x2="226" y2="112" stroke={primary} strokeWidth="6" strokeLinecap="round" />
          <circle cx="146" cy="140" r="9" fill={primary} />
          <circle cx="226" cy="112" r="7" fill={secondary} />
          {/* Conical pivoting shade */}
          <path
            d="M214 106 L236 106 L278 192 Q226 204 176 192 Z"
            fill={`url(#obj-${uid})`}
          />
          <ellipse cx="227" cy="193" rx="51" ry="9" fill="#FFF4D8" />
          <ellipse cx="227" cy="194" rx="14" ry="3.8" fill="#FFFFFF" />
        </g>
      )}
    </svg>
  );
};
