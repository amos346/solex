import React, { useState } from 'react';
import { LuminaireItem } from '../data/solexData';

interface LuminaireVisualProps {
  item: LuminaireItem;
  className?: string;
}

/**
 * Renders generated editorial photography with Zero-Broken-Image fallback,
 * or bespoke precision architectural SVG elevation schematics for secondary catalog pieces.
 */
export const LuminaireVisual: React.FC<LuminaireVisualProps> = ({ item, className = '' }) => {
  const [imgError, setImgError] = useState(false);

  if (item.image && !imgError) {
    return (
      <div className={`relative overflow-hidden bg-[#141416] ${className}`}>
        <img
          src={item.image}
          alt={`${item.name} — ${item.finish}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#ECE9E1] px-6 py-8 ${className}`}
    >
      {/* Subtle architectural elevation grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(14,14,16,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,14,16,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {item.schematicVariant === 'orbital' && (
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 h-44 w-full max-w-[260px]"
          fill="none"
          aria-label={`Architectural elevation drawing of ${item.name}`}
        >
          {/* Canopy */}
          <rect x="132" y="14" width="56" height="6" rx="1" fill="#8F6B28" />
          <line x1="160" y1="20" x2="160" y2="74" stroke="#0E0E10" strokeWidth="1.2" />
          <line x1="112" y1="20" x2="112" y2="96" stroke="#0E0E10" strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="208" y1="20" x2="208" y2="96" stroke="#0E0E10" strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Primary Ring */}
          <ellipse cx="160" cy="112" rx="92" ry="26" stroke="#9A722B" strokeWidth="4.5" />
          <ellipse cx="160" cy="112" rx="92" ry="26" stroke="#F8F7F4" strokeWidth="1.2" />
          {/* Tilted Secondary Ring */}
          <ellipse
            cx="160"
            cy="126"
            rx="68"
            ry="20"
            transform="rotate(-14 160 126)"
            stroke="#0E0E10"
            strokeWidth="2.5"
          />
          <ellipse
            cx="160"
            cy="126"
            rx="68"
            ry="20"
            transform="rotate(-14 160 126)"
            stroke="#D4AF63"
            strokeWidth="1"
          />
          {/* Dimension line */}
          <line x1="68" y1="184" x2="252" y2="184" stroke="#71717A" strokeWidth="0.8" />
          <line x1="68" y1="179" x2="68" y2="189" stroke="#71717A" strokeWidth="0.8" />
          <line x1="252" y1="179" x2="252" y2="189" stroke="#71717A" strokeWidth="0.8" />
          <text
            x="160"
            y="200"
            textAnchor="middle"
            fill="#52525B"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            Ø 1200mm · 2700K
          </text>
        </svg>
      )}

      {item.schematicVariant === 'monolith' && (
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 h-44 w-full max-w-[260px]"
          fill="none"
          aria-label={`Architectural elevation drawing of ${item.name}`}
        >
          <rect x="142" y="14" width="36" height="6" rx="1" fill="#0E0E10" />
          <line x1="160" y1="20" x2="160" y2="54" stroke="#0E0E10" strokeWidth="1.5" />
          {/* Fluted Brass Collar */}
          <rect x="136" y="54" width="48" height="28" rx="2" fill="#B48A3E" />
          <line x1="146" y1="54" x2="146" y2="82" stroke="#F8F7F4" strokeWidth="0.8" opacity="0.6" />
          <line x1="160" y1="54" x2="160" y2="82" stroke="#F8F7F4" strokeWidth="0.8" opacity="0.6" />
          <line x1="174" y1="54" x2="174" y2="82" stroke="#F8F7F4" strokeWidth="0.8" opacity="0.6" />
          {/* Fluted Borosilicate Cylinder */}
          <rect x="140" y="82" width="40" height="86" rx="18" fill="#F8F7F4" stroke="#8F6B28" strokeWidth="1.5" />
          <line x1="150" y1="86" x2="150" y2="164" stroke="#D4AF63" strokeWidth="1" opacity="0.7" />
          <line x1="160" y1="86" x2="160" y2="164" stroke="#D4AF63" strokeWidth="1.4" opacity="0.9" />
          <line x1="170" y1="86" x2="170" y2="164" stroke="#D4AF63" strokeWidth="1" opacity="0.7" />
          {/* Warm cone glow */}
          <polygon points="145,168 175,168 194,196 126,196" fill="#D4AF63" opacity="0.16" />
          <text
            x="160"
            y="206"
            textAnchor="middle"
            fill="#52525B"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            Ø 280mm × H 1400mm
          </text>
        </svg>
      )}

      {(item.schematicVariant === 'cantilever' || (!item.schematicVariant && imgError)) && (
        <svg
          viewBox="0 0 320 220"
          className="relative z-10 h-44 w-full max-w-[260px]"
          fill="none"
          aria-label={`Architectural elevation drawing of ${item.name}`}
        >
          {/* Ceiling recess */}
          <line x1="28" y1="36" x2="292" y2="36" stroke="#0E0E10" strokeWidth="1" />
          <rect x="48" y="36" width="224" height="10" fill="#0E0E10" />
          {/* Drop rods */}
          <line x1="92" y1="46" x2="92" y2="96" stroke="#8F6B28" strokeWidth="1.5" />
          <line x1="228" y1="46" x2="228" y2="96" stroke="#8F6B28" strokeWidth="1.5" />
          {/* Linear Bar */}
          <rect x="44" y="96" width="232" height="14" rx="2" fill="#18181B" stroke="#B48A3E" strokeWidth="1.2" />
          <rect x="52" y="110" width="216" height="4" fill="#D4AF63" />
          {/* Wall Keypad detail */}
          <rect x="242" y="134" width="34" height="52" rx="2" fill="#18181B" stroke="#8F6B28" strokeWidth="1" />
          <circle cx="259" cy="150" r="2" fill="#D4AF63" />
          <circle cx="259" cy="160" r="2" fill="#D4AF63" />
          <circle cx="259" cy="170" r="2" fill="#52525B" />
          {/* Light wash */}
          <polygon points="52,114 268,114 282,162 38,162" fill="#D4AF63" opacity="0.14" />
          <text
            x="130"
            y="196"
            textAnchor="middle"
            fill="#52525B"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            DALI-2 · 2200K–4000K
          </text>
        </svg>
      )}

      <span className="relative z-10 mt-1 font-mono text-[11px] tracking-wide text-[#52525B]">
        ARCHITECTURAL ELEVATION · SOLEX STUDIO
      </span>
    </div>
  );
};
