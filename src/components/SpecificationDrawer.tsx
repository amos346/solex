import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowUpRight, Check } from 'lucide-react';
import { LuminaireItem, WHATSAPP_NUMBER_INTL } from '../data/solexData';
import { LuminaireVisual } from './LuminaireVisual';

interface SpecificationDrawerProps {
  item: LuminaireItem | null;
  onClose: () => void;
  onRequestConsult: (item: LuminaireItem) => void;
}

export const SpecificationDrawer: React.FC<SpecificationDrawerProps> = ({
  item,
  onClose,
  onRequestConsult,
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  const whatsappUrl = item
    ? `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
        `Hello Solex Global, I would like specifications and availability for the ${item.name} (${item.priceNgn}).`
      )}`
    : '#';

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-luminaire-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F8F7F4] text-[#0E0E10] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 px-6 py-5 sm:px-8">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#8F6B28]">
                  {item.series}
                </p>
                <h3
                  id="drawer-luminaire-title"
                  className="font-serif text-2xl font-semibold tracking-tight text-[#0E0E10]"
                >
                  {item.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specifications drawer"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-black/15 text-[#0E0E10] transition-colors duration-150 hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-8 p-6 sm:p-8">
              <LuminaireVisual item={item} className="h-64 w-full border border-black/10" />

              <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-black/10 pb-5">
                <div>
                  <span className="block text-xs text-[#52525B]">Finish & Material</span>
                  <span className="text-sm font-medium text-[#0E0E10]">{item.finish}</span>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-[#52525B]">Starting Commission</span>
                  <span className="font-mono text-xl font-medium tabular-nums text-[#0E0E10]">
                    {item.priceNgn}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm leading-relaxed text-[#3F3F46]">{item.summary}</p>
                <div className="border border-black/10 bg-[#F1EFEA] p-4">
                  <p className="text-xs font-semibold text-[#0E0E10]">
                    Engineering Installation Note
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    {item.architecturalNote}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-xs font-semibold tracking-wide text-[#52525B]">
                  Technical Data Sheet
                </h4>
                <dl className="divide-y divide-black/10 border-y border-black/10 text-sm">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Dimensions</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#0E0E10]">{item.dimensions}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Color Temperature</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#0E0E10]">{item.kelvin}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Color Rendering</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#0E0E10]">{item.cri}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Electrical Load</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#0E0E10]">{item.wattage}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Luminous Output</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#0E0E10]">{item.lumens}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Dimming Protocol</dt>
                    <dd className="font-mono text-xs text-[#0E0E10]">{item.dimming}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-[#52525B]">Rigging Weight</dt>
                    <dd className="font-mono text-xs tabular-nums text-[#0E0E10]">{item.weight}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-2 text-xs text-[#52525B]">
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#8F6B28]" />
                  <span>Includes reinforced structural ceiling anchor plate</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#8F6B28]" />
                  <span>5-year Solex Global luminaire & zero-flicker driver warranty</span>
                </div>
              </div>
            </div>

            <div className="border-t border-black/10 bg-[#F1EFEA] px-6 py-5 sm:px-8">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onRequestConsult(item)}
                  className="flex-1 bg-[#0E0E10] px-5 py-3 text-center text-xs font-medium text-white transition-colors duration-150 hover:bg-[#27272A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0"
                >
                  Include in Site Consultation
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#8F6B28] px-5 py-3 text-xs font-medium text-[#8F6B28] transition-colors duration-150 hover:bg-[#8F6B28] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0"
                >
                  <span>WhatsApp Desk</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
