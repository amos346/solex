import React, { useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  Phone,
  ShieldCheck,
  Clock,
} from 'lucide-react';
import {
  CASE_STUDIES,
  CRAFT_STAGES,
  ENGINEERING_SYSTEMS,
  LUMINAIRE_CATEGORIES,
  LUMINAIRES,
  LuminaireCategory,
  LuminaireItem,
  MATERIALS,
  TESTIMONIALS,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_INTL,
} from './data/solexData';
import { LuminaireVisual } from './components/LuminaireVisual';
import { SpecificationDrawer } from './components/SpecificationDrawer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import heroChandelierImg from './assets/images/hero_solex_chandelier_1797248782969.jpg';
import smartPanelImg from './assets/images/electrical_smart_panel_1797248784184.jpg';
import atelierBenchImg from './assets/images/atelier_brass_crystal_bench_1797249120936.jpg';

const EASE_ARCHITECTURAL = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);

  // Scroll progress hairline
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Subtle GPU-composited parallax for hero image only
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImageScale = useTransform(heroScroll, [0, 1], [1, 1.08]);
  const heroImageOpacity = useTransform(heroScroll, [0, 1], [1, 0.45]);

  // Interactive states across sections
  const [activeCategory, setActiveCategory] = useState<LuminaireCategory>('All Luminaires');
  const [inspectedItem, setInspectedItem] = useState<LuminaireItem | null>(null);
  const [activeSystemId, setActiveSystemId] = useState<string>(ENGINEERING_SYSTEMS[0].id);
  const [activeMaterialId, setActiveMaterialId] = useState<string>(MATERIALS[0].id);
  const [activeProjectId, setActiveProjectId] = useState<string>(CASE_STUDIES[0].id);

  // Consultation form state
  const [formState, setFormState] = useState({
    fullName: '',
    phone: '',
    division: 'Bespoke Chandeliers & Architectural Lighting',
    location: '',
    notes: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const filteredLuminaires =
    activeCategory === 'All Luminaires'
      ? LUMINAIRES
      : LUMINAIRES.filter((item) => item.category === activeCategory);

  const activeSystem =
    ENGINEERING_SYSTEMS.find((s) => s.id === activeSystemId) ?? ENGINEERING_SYSTEMS[0];
  const activeMaterial =
    MATERIALS.find((m) => m.id === activeMaterialId) ?? MATERIALS[0];
  const activeProject =
    CASE_STUDIES.find((p) => p.id === activeProjectId) ?? CASE_STUDIES[0];

  const handleConsultFromDrawer = (item: LuminaireItem) => {
    setFormState((prev) => ({
      ...prev,
      division: 'Bespoke Chandeliers & Architectural Lighting',
      notes: `Inquiry regarding ${item.name} (${item.dimensions}, ${item.priceNgn}).`,
    }));
    setInspectedItem(null);
    const el = document.getElementById('consult');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || formState.fullName.trim().length < 2) {
      setFormError('Please enter your full name.');
      setSubmittedRef(null);
      return;
    }
    const digits = formState.phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setFormError('Please enter a valid phone or WhatsApp number.');
      setSubmittedRef(null);
      return;
    }
    if (!formState.location.trim()) {
      setFormError('Please specify the project city or neighborhood.');
      setSubmittedRef(null);
      return;
    }
    setFormError(null);
    const code = `SG-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(code);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8F7F4] text-[#0E0E10]">
        {/* Top scroll progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed left-0 right-0 top-0 z-50 h-[2px] origin-left bg-[#B48A3E]"
        />

        {/* Top Bar Contract: 3 exact zones — Wordmark | 5 concise nav links | 1 primary CTA */}
        <header className="sticky top-0 z-40 border-b border-black/10 bg-[#F8F7F4]/92 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:px-10">
            {/* Zone 1: Single-line Brand Wordmark */}
            <a
              href="#hero"
              className="font-serif text-xl font-semibold tracking-tight text-[#0E0E10] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B48A3E]"
            >
              Solex Global
            </a>

            {/* Zone 2: 5 concise single-line navigation links */}
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 text-[13px] font-medium text-[#3F3F46] md:flex"
            >
              <a
                href="#collections"
                className="relative py-1 transition-colors duration-150 hover:text-[#0E0E10] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8F6B28] after:transition-all after:duration-200 hover:after:w-full"
              >
                Collections
              </a>
              <a
                href="#engineering"
                className="relative py-1 transition-colors duration-150 hover:text-[#0E0E10] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8F6B28] after:transition-all after:duration-200 hover:after:w-full"
              >
                Engineering
              </a>
              <a
                href="#craft"
                className="relative py-1 transition-colors duration-150 hover:text-[#0E0E10] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8F6B28] after:transition-all after:duration-200 hover:after:w-full"
              >
                Atelier
              </a>
              <a
                href="#projects"
                className="relative py-1 transition-colors duration-150 hover:text-[#0E0E10] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8F6B28] after:transition-all after:duration-200 hover:after:w-full"
              >
                Projects
              </a>
              <a
                href="#assurance"
                className="relative py-1 transition-colors duration-150 hover:text-[#0E0E10] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#8F6B28] after:transition-all after:duration-200 hover:after:w-full"
              >
                Standards
              </a>
            </nav>

            {/* Zone 3: 1 primary stationary action button */}
            <button
              type="button"
              onClick={() => scrollToSection('consult')}
              className="bg-[#0E0E10] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#8F6B28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0"
            >
              Book Survey
            </button>
          </div>
        </header>

        <main>
          {/* =====================================================================
              SECTION 1: HERO SHOWCASE (Full-bleed image with text directly on top)
          ===================================================================== */}
          <section
            id="hero"
            ref={heroRef}
            className="relative flex min-h-[680px] h-[calc(100vh-4rem)] max-h-[920px] w-full items-end overflow-hidden bg-[#0E0E10] text-white"
          >
            {/* Full-bleed Hero Image with subtle scroll zoom */}
            <motion.div
              style={{ scale: heroImageScale, opacity: heroImageOpacity }}
              className="absolute inset-0 z-0 will-change-transform"
            >
              <img
                src={heroChandelierImg}
                alt="Solex Global tiered brushed brass and crystal architectural chandelier in a luxury minimalist residence"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </motion.div>

            {/* Measured multi-directional contrast scrim so text on top of the image maintains >7:1 contrast */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#0E0E10]/90 via-[#0E0E10]/55 to-[#0E0E10]/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#0E0E10]/92 via-transparent to-[#0E0E10]/35"
            />

            {/* Text & Stationary CTAs directly on top of the Hero Image */}
            <div className="relative z-20 mx-auto flex w-full max-w-[1360px] flex-col justify-between px-6 pb-10 pt-16 lg:px-10 lg:pb-14">
              <div className="max-w-2xl">
                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                  className="mb-4 text-xs font-medium tracking-[0.14em] text-[#D4AF63]"
                >
                  Architectural Chandeliers &amp; Precision Electrical Engineering
                </motion.p>

                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.08, ease: EASE_ARCHITECTURAL }}
                  className="font-serif text-[clamp(2.5rem,4.6vw,4.35rem)] font-medium leading-[1.06] tracking-tight text-white"
                >
                  Illuminating Architecture. Engineered to Endure.
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.16, ease: EASE_ARCHITECTURAL }}
                  className="mt-5 max-w-xl text-[15px] leading-relaxed tracking-[0.01em] text-zinc-200 sm:text-base"
                >
                  Solex Global unites sculpted solid-brass and crystal chandeliers with
                  certified three-phase power distribution, zero-flicker scene dimming,
                  and seamless hybrid solar architecture for landmark homes and estates.
                </motion.p>

                {/* Stationary CTA row — buttons maintain exact coordinates after click */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.24, ease: EASE_ARCHITECTURAL }}
                  className="mt-8 flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection('collections')}
                    className="inline-flex h-12 items-center gap-2.5 bg-[#B48A3E] px-7 text-xs font-semibold tracking-wide text-[#0E0E10] transition-colors duration-150 hover:bg-[#D4AF63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Chandeliers</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToSection('engineering')}
                    className="inline-flex h-12 items-center gap-2.5 border border-white/35 bg-[#0E0E10]/45 px-6 text-xs font-medium tracking-wide text-white backdrop-blur-sm transition-colors duration-150 hover:border-white hover:bg-[#0E0E10]/75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63] whitespace-nowrap shrink-0"
                  >
                    <span>Electrical Systems</span>
                  </button>
                </motion.div>
              </div>

              {/* Hero Anchor Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.34, ease: EASE_ARCHITECTURAL }}
                className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:grid-cols-4"
              >
                <div>
                  <p className="font-mono text-xl font-medium tabular-nums text-white sm:text-2xl">
                    1,400+
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Bespoke Luminaires Commissioned
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-medium tabular-nums text-white sm:text-2xl">
                    0.00ms
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Zero-Flicker DALI-2 Dimming
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-medium tabular-nums text-white sm:text-2xl">
                    &lt; 0.8 Ω
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Verified Surge Earth Grounding
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xl font-medium tabular-nums text-white sm:text-2xl">
                    5-Year
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Luminaire &amp; Electrical Warranty
                  </p>
                </div>
              </motion.div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 2: ARCHITECTURAL CHANDELIER COLLECTIONS
          ===================================================================== */}
          <section
            id="collections"
            className="border-b border-black/10 bg-[#F8F7F4] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#8F6B28]">
                    01 · Architectural Chandelier Collection
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-[#0E0E10]">
                    Sculpted light fixtures proportioned for modern volume.
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
                  Each piece pairs architectural solid brass, optical crystal, or
                  triplex opal glass with high-CRI zero-flicker LED engineering.
                </p>
              </motion.div>

              {/* Stationary Filter Bar — locked above grid so buttons never shift after click */}
              <div
                role="tablist"
                aria-label="Filter chandeliers by category"
                className="mt-10 flex flex-wrap items-center gap-2 border-y border-black/10 py-4"
              >
                {LUMINAIRE_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`h-10 px-4 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-[#0E0E10] text-white'
                          : 'bg-transparent text-[#52525B] hover:bg-[#ECE9E1] hover:text-[#0E0E10]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* 3-Column Uniform Product Grid */}
              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {filteredLuminaires.map((item, idx) => (
                    <motion.article
                      key={item.id}
                      layout="position"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.04,
                        ease: EASE_ARCHITECTURAL,
                      }}
                      className="group flex flex-col border border-black/10 bg-white transition-shadow duration-200 hover:shadow-[0_14px_34px_-16px_rgba(14,14,16,0.14)]"
                    >
                      <LuminaireVisual item={item} className="h-68 w-full" />

                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          {/* Unboxed metadata with typographic separator */}
                          <div className="flex items-center gap-2 text-xs text-[#52525B]">
                            <span className="font-medium text-[#8F6B28]">{item.category}</span>
                            <span aria-hidden="true">·</span>
                            <span className="truncate">{item.kelvin}</span>
                          </div>

                          <h3 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#0E0E10]">
                            {item.name}
                          </h3>

                          <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
                            {item.summary}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-black/10 pt-4">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="font-mono text-xs tabular-nums text-[#52525B]">
                              {item.dimensions}
                            </span>
                            <span className="font-mono text-sm font-medium tabular-nums text-[#0E0E10]">
                              {item.priceNgn}
                            </span>
                          </div>

                          {/* Stationary button — opens side drawer without moving card button */}
                          <button
                            type="button"
                            onClick={() => setInspectedItem(item)}
                            className="mt-4 flex h-10 w-full items-center justify-between border border-black/15 px-4 text-xs font-medium text-[#0E0E10] transition-colors duration-150 hover:border-[#0E0E10] hover:bg-[#0E0E10] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap"
                          >
                            <span>Inspect Specifications</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 3: ELECTRICAL ENGINEERING & POWER SYSTEMS
          ===================================================================== */}
          <section
            id="engineering"
            className="bg-[#0E0E10] py-20 text-white lg:py-28"
          >
            <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                className="flex flex-col justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#D4AF63]">
                    02 · Electrical Engineering Division
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-white">
                    Architectural lighting only performs as reliably as the power behind it.
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed tracking-[0.01em] text-zinc-300">
                  Our licensed electrical engineers design three-phase boards, hybrid
                  solar changeover, and low-voltage dimming architecture before plastering begins.
                </p>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
                {/* Stationary Left System Selector Buttons */}
                <div
                  role="tablist"
                  aria-label="Electrical engineering systems"
                  className="flex flex-col gap-3 lg:col-span-5"
                >
                  {ENGINEERING_SYSTEMS.map((sys) => {
                    const selected = sys.id === activeSystem.id;
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveSystemId(sys.id)}
                        className={`flex h-24 w-full flex-col justify-center border px-6 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63] ${
                          selected
                            ? 'border-[#D4AF63] bg-[#18181B] text-white'
                            : 'border-white/10 bg-transparent text-zinc-400 hover:border-white/30 hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4">
                          <span className="font-mono text-xs text-[#D4AF63]">
                            {sys.index}.
                          </span>
                          <span className="font-mono text-[11px] text-zinc-400">
                            {sys.shortTitle}
                          </span>
                        </div>
                        <span className="mt-1.5 block truncate text-sm font-medium tracking-[0.01em]">
                          {sys.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Dynamic System Dossier */}
                <div className="lg:col-span-7">
                  <div className="min-h-[430px] border border-white/12 bg-[#141417] p-6 sm:p-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeSystem.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.24, ease: EASE_ARCHITECTURAL }}
                        className="flex h-full flex-col justify-between gap-8"
                      >
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                          <div className="md:col-span-7">
                            <p className="font-mono text-xs text-[#D4AF63]">
                              System {activeSystem.index} · {activeSystem.compliance}
                            </p>
                            <h3 className="mt-2 font-serif text-3xl font-medium tracking-tight text-white">
                              {activeSystem.title}
                            </h3>
                            <p className="mt-3 text-sm font-medium leading-relaxed text-zinc-200">
                              {activeSystem.tagline}
                            </p>
                            <p className="mt-3 text-xs leading-relaxed tracking-[0.01em] text-zinc-400">
                              {activeSystem.description}
                            </p>
                          </div>

                          <div className="md:col-span-5">
                            <div className="h-44 overflow-hidden border border-white/10 bg-[#0E0E10]">
                              <img
                                src={smartPanelImg}
                                alt="Solex Global anodized bronze smart lighting dimmer keypad on honed limestone"
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Metrics strip */}
                        <div className="grid grid-cols-1 gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
                          {activeSystem.metrics.map((metric) => (
                            <div key={metric.label}>
                              <p className="text-[11px] text-zinc-400">{metric.label}</p>
                              <p className="mt-1 font-mono text-lg font-medium tabular-nums text-[#D4AF63]">
                                {metric.value}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Deliverables list */}
                        <ul className="space-y-2.5 text-xs text-zinc-300">
                          {activeSystem.specifications.map((spec) => (
                            <li key={spec} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4AF63]" />
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 4: BESPOKE ATELIER & MATERIAL CRAFTSMANSHIP
          ===================================================================== */}
          <section
            id="craft"
            className="border-b border-black/10 bg-[#F1EFEA] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#8F6B28]">
                    03 · Bespoke Atelier &amp; Execution
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-[#0E0E10]">
                    From photometric blueprint to laser-leveled installation.
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#52525B] lg:col-span-5">
                  Every custom commission follows a four-stage architectural protocol
                  combining precision metalwork, optical crystal selection, and licensed
                  high-voltage rigging.
                </p>
              </motion.div>

              {/* Editorial Atelier Photograph + 4 Process Stages */}
              <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                  className="overflow-hidden border border-black/10 bg-[#141416] lg:col-span-6"
                >
                  <img
                    src={atelierBenchImg}
                    alt="Solex Global brushed brass chandelier rings, smoked crystal prisms, opal glass tubes, and luminaire blueprints on limestone"
                    referrerPolicy="no-referrer"
                    className="h-72 w-full object-cover lg:h-full"
                  />
                </motion.div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                  {CRAFT_STAGES.map((stage, idx) => (
                    <motion.div
                      key={stage.step}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.06,
                        ease: EASE_ARCHITECTURAL,
                      }}
                      className="flex flex-col justify-between border border-black/10 bg-[#F8F7F4] p-6"
                    >
                      <div>
                        <span className="font-mono text-xs font-medium text-[#8F6B28]">
                          {stage.step}.
                        </span>
                        <h3 className="mt-2 font-serif text-xl font-medium text-[#0E0E10]">
                          {stage.title}
                        </h3>
                        <p className="mt-1.5 text-xs font-medium text-[#3F3F46]">
                          {stage.summary}
                        </p>
                      </div>
                      <p className="mt-4 text-xs leading-relaxed text-[#52525B]">
                        {stage.detail}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Interactive Material Library (Stationary Swatch Buttons) */}
              <div className="mt-12 border border-black/10 bg-[#F8F7F4] p-6 sm:p-8">
                <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#0E0E10]">
                      Architectural Material Library
                    </h3>
                    <p className="mt-1 text-xs text-[#52525B]">
                      Inspect raw alloys, coastal-grade finishes, and optical glass specifications.
                    </p>
                  </div>

                  {/* Stationary swatch buttons */}
                  <div
                    role="tablist"
                    aria-label="Material specifications"
                    className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
                  >
                    {MATERIALS.map((mat) => {
                      const active = mat.id === activeMaterial.id;
                      return (
                        <button
                          key={mat.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveMaterialId(mat.id)}
                          className={`inline-flex h-10 items-center gap-2.5 border px-3.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap ${
                            active
                              ? 'border-[#0E0E10] bg-[#0E0E10] text-white'
                              : 'border-black/15 bg-white text-[#0E0E10] hover:border-black/40'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className="h-3 w-3 shrink-0 border border-black/20"
                            style={{ backgroundColor: mat.swatchHex }}
                          />
                          <span className="truncate">{mat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 min-h-[120px] border-t border-black/10 pt-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMaterial.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
                      className="grid grid-cols-1 gap-6 md:grid-cols-12"
                    >
                      <div className="md:col-span-4">
                        <p className="text-xs font-medium text-[#8F6B28]">
                          {activeMaterial.origin}
                        </p>
                        <p className="mt-1 font-serif text-2xl font-medium text-[#0E0E10]">
                          {activeMaterial.name}
                        </p>
                      </div>
                      <div className="md:col-span-4">
                        <p className="text-xs text-[#52525B]">Surface &amp; Optical Tone</p>
                        <p className="mt-1 text-sm font-medium text-[#0E0E10]">
                          {activeMaterial.finishTone}
                        </p>
                        <p className="mt-3 text-xs text-[#52525B]">Thermal / Coastal Rating</p>
                        <p className="mt-0.5 font-mono text-xs text-[#0E0E10]">
                          {activeMaterial.thermalRating}
                        </p>
                      </div>
                      <div className="md:col-span-4">
                        <p className="text-xs leading-relaxed text-[#52525B]">
                          {activeMaterial.description}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 5: SIGNATURE INSTALLATIONS & CASE STUDIES
          ===================================================================== */}
          <section
            id="projects"
            className="border-b border-black/10 bg-[#F8F7F4] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.12em] text-[#8F6B28]">
                    04 · Signature Commissions
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-[#0E0E10]">
                    Documented residences, penthouses, and institutional halls.
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-[#52525B]">
                  Every Solex Global project pairs bespoke architectural chandeliers
                  with verified power continuity and load efficiency metrics.
                </p>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Stationary Project Selector Column */}
                <div
                  role="tablist"
                  aria-label="Completed installations"
                  className="flex flex-col divide-y divide-black/10 border-y border-black/10 lg:col-span-4"
                >
                  {CASE_STUDIES.map((project, idx) => {
                    const active = project.id === activeProject.id;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveProjectId(project.id)}
                        className={`flex h-24 w-full flex-col justify-center px-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] ${
                          active
                            ? 'bg-[#0E0E10] text-white'
                            : 'bg-transparent text-[#0E0E10] hover:bg-[#ECE9E1]'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span
                            className={active ? 'text-[#D4AF63]' : 'text-[#8F6B28]'}
                          >
                            0{idx + 1}. {project.sector}
                          </span>
                          <span className="font-mono opacity-75">{project.year}</span>
                        </div>
                        <p className="mt-1 truncate font-serif text-xl font-medium">
                          {project.title}
                        </p>
                        <p
                          className={`mt-0.5 truncate text-xs ${
                            active ? 'text-zinc-300' : 'text-[#52525B]'
                          }`}
                        >
                          {project.location}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Featured Project Viewer */}
                <div className="lg:col-span-8">
                  <div className="min-h-[460px] border border-black/10 bg-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProject.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25, ease: EASE_ARCHITECTURAL }}
                      >
                        <div className="h-72 overflow-hidden bg-[#141416] sm:h-80">
                          <img
                            src={activeProject.image}
                            alt={`${activeProject.title} — ${activeProject.location}`}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="p-6 sm:p-8">
                          <div className="grid grid-cols-1 gap-4 border-b border-black/10 pb-6 sm:grid-cols-3">
                            <div>
                              <span className="block text-[11px] text-[#52525B]">
                                Rigging Span
                              </span>
                              <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-[#0E0E10]">
                                {activeProject.dropHeight}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[11px] text-[#52525B]">
                                Power Architecture
                              </span>
                              <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-[#0E0E10]">
                                {activeProject.loadCapacity}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[11px] text-[#52525B]">
                                Verified Outcome
                              </span>
                              <span className="mt-1 block font-mono text-sm font-medium tabular-nums text-[#8F6B28]">
                                {activeProject.efficiencyGain}
                              </span>
                            </div>
                          </div>

                          <p className="mt-6 text-sm leading-relaxed text-[#3F3F46]">
                            {activeProject.summary}
                          </p>

                          <ul className="mt-5 grid grid-cols-1 gap-2.5 text-xs text-[#52525B] sm:grid-cols-3">
                            {activeProject.deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 border border-black/10 bg-[#F8F7F4] p-3"
                              >
                                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F6B28]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 6: CLIENT TESTIMONIALS & ENGINEERING ASSURANCE
          ===================================================================== */}
          <section
            id="assurance"
            className="border-b border-black/10 bg-[#F1EFEA] py-20 lg:py-28"
          >
            <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                className="max-w-2xl"
              >
                <p className="text-xs font-medium tracking-[0.12em] text-[#8F6B28]">
                  05 · Client Endorsements &amp; Technical Standards
                </p>
                <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-[#0E0E10]">
                  Trusted by principal architects and estate engineers.
                </h2>
              </motion.div>

              <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
                {TESTIMONIALS.map((item, idx) => (
                  <motion.blockquote
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.08,
                      ease: EASE_ARCHITECTURAL,
                    }}
                    className="flex flex-col justify-between border border-black/10 bg-[#F8F7F4] p-7"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#8F6B28]">
                        {item.projectRef}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#27272A]">
                        “{item.quote}”
                      </p>
                    </div>

                    <footer className="mt-8 border-t border-black/10 pt-4">
                      <p className="text-sm font-semibold text-[#0E0E10]">{item.name}</p>
                      <p className="mt-0.5 text-xs text-[#52525B]">
                        {item.role} · {item.organization}
                      </p>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>

              {/* Adjacent 4-Pillar Engineering Assurance Strip */}
              <div className="mt-10 grid grid-cols-1 gap-6 border border-black/10 bg-[#F8F7F4] p-6 sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E0E10]">
                    <ShieldCheck className="h-4 w-4 text-[#8F6B28]" />
                    <span>5-Year Full Warranty</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#52525B]">
                    Covers solid brass integrity, optical LED arrays, and remote DALI
                    constant-current drivers.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E0E10]">
                    <ShieldCheck className="h-4 w-4 text-[#8F6B28]" />
                    <span>COREN &amp; NEMSA Standards</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#52525B]">
                    Every distribution panel and high-load chandelier hoist is signed
                    off by licensed electrical engineers.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E0E10]">
                    <ShieldCheck className="h-4 w-4 text-[#8F6B28]" />
                    <span>Zero-Flicker Guarantee</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#52525B]">
                    Sub-10ms hybrid solar changeover and isolated chandelier circuits
                    eliminate generator dim-flicker.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0E0E10]">
                    <Clock className="h-4 w-4 text-[#8F6B28]" />
                    <span>Direct Engineering Desk</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#52525B]">
                    Priority dispatch and technical concierge on{' '}
                    <span className="font-mono text-[#0E0E10]">
                      {WHATSAPP_NUMBER_DISPLAY}
                    </span>{' '}
                    for active estates.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* =====================================================================
              SECTION 7: PRIVATE CONSULTATION, SHOWROOM & FOOTER
          ===================================================================== */}
          <section id="consult" className="bg-[#0E0E10] pt-20 text-white lg:pt-28">
            <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                {/* Left Column: Direct Studio & Showroom Information */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, ease: EASE_ARCHITECTURAL }}
                  className="flex flex-col justify-between lg:col-span-5"
                >
                  <div>
                    <p className="text-xs font-medium tracking-[0.12em] text-[#D4AF63]">
                      06 · Private Consultation &amp; Showroom
                    </p>
                    <h2 className="mt-3 font-serif text-[clamp(2rem,3.4vw,3.1rem)] font-medium leading-[1.12] tracking-tight text-white">
                      Commission a lighting study or electrical site audit.
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed tracking-[0.01em] text-zinc-300">
                      Share your architectural drawings, ceiling heights, or electrical
                      load schedule. A Solex Global lead engineer will respond with a
                      structured technical proposal within 24 hours.
                    </p>

                    <div className="mt-10 space-y-6 border-t border-white/12 pt-8 text-sm">
                      <div className="flex items-start gap-3.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF63]" />
                        <div>
                          <p className="font-medium text-white">
                            Victoria Island Flagship Showroom &amp; Engineering Desk
                          </p>
                          <p className="mt-1 text-xs text-zinc-400">
                            Plot 14 Adeola Odeku Corridor, Victoria Island, Lagos · Open
                            Mon–Sat, 08:30 – 18:00
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3.5">
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF63]" />
                        <div>
                          <p className="font-medium text-white">
                            Direct WhatsApp &amp; Voice Line
                          </p>
                          <p className="mt-1 font-mono text-sm text-[#D4AF63]">
                            {WHATSAPP_NUMBER_DISPLAY}
                          </p>
                          <a
                            href={`https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
                              'Hello Solex Global, I would like to schedule a showroom visit or electrical site audit.'
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1.5 text-xs text-zinc-300 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
                          >
                            <span>Message directly on WhatsApp</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Column: Validated Consultation Form with Stationary Submit Button */}
                <div className="lg:col-span-7">
                  <form
                    onSubmit={handleFormSubmit}
                    noValidate
                    className="border border-white/12 bg-[#141417] p-6 sm:p-8"
                  >
                    <h3 className="font-serif text-2xl font-medium text-white">
                      Site Audit &amp; Custom Chandelier Request
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      All inquiries receive CAD load sizing and fixture elevation sheets.
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="consult-name"
                          className="mb-1.5 block text-xs font-medium text-zinc-300"
                        >
                          Full Name
                        </label>
                        <input
                          id="consult-name"
                          type="text"
                          value={formState.fullName}
                          onChange={(e) =>
                            setFormState({ ...formState, fullName: e.target.value })
                          }
                          placeholder="e.g. Chinedu Okafor"
                          className="h-11 w-full border border-white/15 bg-[#0E0E10] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF63] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-phone"
                          className="mb-1.5 block text-xs font-medium text-zinc-300"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="consult-phone"
                          type="tel"
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState({ ...formState, phone: e.target.value })
                          }
                          placeholder="0806 966 0889"
                          className="h-11 w-full border border-white/15 bg-[#0E0E10] px-3.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF63] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="consult-division"
                          className="mb-1.5 block text-xs font-medium text-zinc-300"
                        >
                          Primary Division
                        </label>
                        <select
                          id="consult-division"
                          value={formState.division}
                          onChange={(e) =>
                            setFormState({ ...formState, division: e.target.value })
                          }
                          className="h-11 w-full border border-white/15 bg-[#0E0E10] px-3.5 text-sm text-white focus:border-[#D4AF63] focus:outline-none"
                        >
                          <option>Bespoke Chandeliers &amp; Architectural Lighting</option>
                          <option>Three-Phase Electrical &amp; Smart Dimming</option>
                          <option>Hybrid Solar &amp; Pure-Sine Storage</option>
                          <option>Complete Residence / Commercial Turnkey</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="consult-location"
                          className="mb-1.5 block text-xs font-medium text-zinc-300"
                        >
                          Project Location
                        </label>
                        <input
                          id="consult-location"
                          type="text"
                          value={formState.location}
                          onChange={(e) =>
                            setFormState({ ...formState, location: e.target.value })
                          }
                          placeholder="e.g. Ikoyi, Lekki Phase 1, Maitama"
                          className="h-11 w-full border border-white/15 bg-[#0E0E10] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF63] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="consult-notes"
                          className="mb-1.5 block text-xs font-medium text-zinc-300"
                        >
                          Ceiling Height, Chandelier Model, or Electrical Scope
                        </label>
                        <textarea
                          id="consult-notes"
                          rows={3}
                          value={formState.notes}
                          onChange={(e) =>
                            setFormState({ ...formState, notes: e.target.value })
                          }
                          placeholder="Describe your space dimensions, timeline, or desired luminaire..."
                          className="w-full resize-none border border-white/15 bg-[#0E0E10] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#D4AF63] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Stationary Submit Button — remains in exact coordinates after click */}
                    <div className="mt-6">
                      <button
                        type="submit"
                        className="flex h-12 w-full items-center justify-center gap-2 bg-[#B48A3E] px-6 text-xs font-semibold tracking-wide text-[#0E0E10] transition-colors duration-150 hover:bg-[#D4AF63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63] whitespace-nowrap"
                      >
                        <span>Request Site Consultation</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Reserved feedback slot BELOW button so button position never shifts */}
                    <div className="mt-4 min-h-[60px]" aria-live="polite">
                      {formError && (
                        <div className="border border-amber-400/40 bg-amber-950/40 px-4 py-3 text-xs text-amber-200">
                          {formError}
                        </div>
                      )}
                      {submittedRef && (
                        <div className="flex flex-col justify-between gap-2 border border-[#D4AF63]/50 bg-[#1B1A16] px-4 py-3 text-xs text-zinc-200 sm:flex-row sm:items-center">
                          <div>
                            <span className="font-mono font-medium text-[#D4AF63]">
                              {submittedRef}
                            </span>{' '}
                            — Consultation logged for {formState.fullName}. Our desk will
                            reach out via {formState.phone}.
                          </div>
                          <a
                            href={`https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
                              `Hello Solex Global, my consultation reference is ${submittedRef} (${formState.fullName}, ${formState.location}).`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium text-[#D4AF63] underline underline-offset-4 whitespace-nowrap shrink-0"
                          >
                            <span>Expedite on WhatsApp</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Quiet Architectural Footer */}
              <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/12 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-4">
                  <span className="font-serif text-base font-medium text-white">
                    Solex Global
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Chandeliers &amp; Precision Electrical Engineering</span>
                </div>

                <div className="flex flex-wrap items-center gap-6">
                  <a href="#collections" className="hover:text-white transition-colors">
                    Collections
                  </a>
                  <a href="#engineering" className="hover:text-white transition-colors">
                    Engineering
                  </a>
                  <a href="#craft" className="hover:text-white transition-colors">
                    Atelier
                  </a>
                  <a href="#projects" className="hover:text-white transition-colors">
                    Projects
                  </a>
                  <span className="font-mono text-zinc-500">
                    © {new Date().getFullYear()} Solex Global
                  </span>
                </div>
              </footer>
            </div>
          </section>
        </main>

        {/* Slide-Over Specification Drawer */}
        <SpecificationDrawer
          item={inspectedItem}
          onClose={() => setInspectedItem(null)}
          onRequestConsult={handleConsultFromDrawer}
        />

        {/* Floating WhatsApp Concierge Widget (0806 966 0889) */}
        <WhatsAppWidget />
      </div>
    </MotionConfig>
  );
}
