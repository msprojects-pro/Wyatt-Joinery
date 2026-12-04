import { motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { CONTACT_DETAILS, JOINERY_IMAGES } from '../data/joineryData';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onDiscussClick: () => void;
  onExploreClick: () => void;
}

export function Hero({ onDiscussClick, onExploreClick }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#FAF8F7] border-b border-[#292529]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Typographic Hierarchy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#660854]">
                Bespoke Joinery &amp; Furniture
              </p>

              <h1
                id="hero-heading"
                className="mt-4 font-serif font-semibold text-[#292529] leading-[1.05] tracking-[-0.015em]"
                style={{ fontSize: 'clamp(2.5rem, 4.1vw, 4rem)' }}
              >
                Crafted Around You.{' '}
                <span className="italic font-medium text-[#660854]">Made to Last.</span>
              </h1>

              <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-[#292529]/82 max-w-[46ch]">
                Beautifully crafted bespoke furniture, custom-built interiors and professional
                kitchen fitting. Bringing your ideas to life with craftsmanship and attention to
                detail.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onDiscussClick}
                  className="inline-flex items-center justify-center bg-[#660854] hover:bg-[#35052D] text-white text-xs font-semibold tracking-[0.12em] uppercase px-7 py-3.5 min-h-[46px] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660854]"
                >
                  Discuss Your Project
                </button>
                <button
                  type="button"
                  onClick={onExploreClick}
                  className="inline-flex items-center justify-center gap-2 border border-[#292529]/25 hover:border-[#660854] bg-white hover:bg-[#FAF8F7] text-[#292529] hover:text-[#660854] text-xs font-semibold tracking-[0.12em] uppercase px-6 py-3.5 min-h-[46px] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660854]"
                >
                  <span>Explore Our Work</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-10 lg:mt-14 pt-6 border-t border-[#292529]/12 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <p className="font-serif italic text-xl text-[#660854]">
                &ldquo;{CONTACT_DETAILS.tagline}&rdquo;
              </p>
              <p className="text-xs font-medium text-[#292529]/65">
                {CONTACT_DETAILS.location}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Cinematic Architectural Kitchen & Cabinetry Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="lg:col-span-7 flex"
          >
            <figure className="relative w-full overflow-hidden bg-[#35052D]/5 min-h-[320px] sm:min-h-[440px] lg:min-h-[580px] lg:h-full">
              <ResilientImage
                src={JOINERY_IMAGES.heroKitchen}
                alt="Luxurious bespoke fitted kitchen in Worcestershire featuring warm solid oak cabinetry, painted shaker units, and honed marble island"
                loading="eager"
                fallbackTitle="Bespoke Fitted Kitchens"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#35052D]/75 via-[#35052D]/30 to-transparent"
              />
              <figcaption className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-xs text-white/95">
                <span className="font-medium tracking-wide">
                  Handcrafted Shaker Kitchen &amp; Solid Oak Island
                </span>
                <span className="text-[#A77A9E] font-medium">Worcestershire Residence</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
