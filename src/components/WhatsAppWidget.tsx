import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_NUMBER_DISPLAY, WHATSAPP_NUMBER_INTL } from '../data/solexData';

const QUICK_TOPICS = [
  'Chandelier Catalog & Pricing',
  'Electrical Load & Smart Wiring',
  'Hybrid Solar & Inverter Audit',
  'Showroom Appointment',
];

export const WhatsAppWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [customMessage, setCustomMessage] = useState('');

  const compiledText = customMessage.trim()
    ? `Hello Solex Global (${selectedTopic}): ${customMessage.trim()}`
    : `Hello Solex Global, I am interested in ${selectedTopic}. Please share more details.`;

  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
    compiledText
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-[320px] border border-black/15 bg-[#F8F7F4] text-[#0E0E10] shadow-2xl sm:w-[348px]"
            role="dialog"
            aria-label="Solex Global WhatsApp Concierge"
          >
            <div className="flex items-center justify-between bg-[#0E0E10] px-5 py-4 text-white">
              <div>
                <p className="font-serif text-lg font-medium tracking-tight">
                  Solex Global Concierge
                </p>
                <p className="font-mono text-[11px] text-[#D4AF63]">
                  WhatsApp Direct · {WHATSAPP_NUMBER_DISPLAY}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp concierge"
                className="flex h-8 w-8 items-center justify-center text-zinc-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4 p-5">
              <div>
                <p className="mb-2 text-xs font-medium text-[#52525B]">
                  Select Inquiry Topic
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {QUICK_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`px-3 py-2 text-left text-xs font-medium transition-colors duration-150 ${
                          active
                            ? 'bg-[#0E0E10] text-white'
                            : 'border border-black/10 bg-[#F1EFEA] text-[#0E0E10] hover:border-black/30'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="wa-message-input"
                  className="mb-1.5 block text-xs font-medium text-[#52525B]"
                >
                  Optional Note
                </label>
                <textarea
                  id="wa-message-input"
                  rows={2}
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder="Ceiling height, location, or fixture model..."
                  className="w-full resize-none border border-black/15 bg-white px-3 py-2 text-xs text-[#0E0E10] placeholder:text-zinc-400 focus:border-[#8F6B28] focus:outline-none"
                />
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#128C7E] px-4 py-3 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#0E7367] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Start Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Trigger Button (explicitly permitted to open/expand widget) */}
      <motion.button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        aria-expanded={open}
        aria-label={`Chat with Solex Global on WhatsApp (${WHATSAPP_NUMBER_DISPLAY})`}
        className="flex h-13 items-center gap-2.5 bg-[#0E0E10] px-4 text-white shadow-xl ring-1 ring-[#D4AF63]/50 transition-colors duration-150 hover:bg-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63]"
      >
        <span className="flex h-7 w-7 items-center justify-center bg-[#128C7E] text-white">
          <MessageCircle className="h-4 w-4" />
        </span>
        <span className="text-xs font-medium tracking-wide whitespace-nowrap">
          WhatsApp · {WHATSAPP_NUMBER_DISPLAY}
        </span>
      </motion.button>
    </div>
  );
};
