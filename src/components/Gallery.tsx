import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import {
  GALLERY_WORKS,
  type GalleryFilter,
  type GalleryWorkItem,
  type ProjectTypeOption,
} from '../data/joineryData';
import { ResilientImage } from './ResilientImage';

const FILTER_OPTIONS: GalleryFilter[] = ['All Projects', 'Kitchens', 'Joinery', 'Furniture'];

interface GalleryProps {
  onEnquireWork: (projectType: ProjectTypeOption) => void;
}

export function Gallery({ onEnquireWork }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All Projects');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredWorks =
    activeFilter === 'All Projects'
      ? GALLERY_WORKS
      : GALLERY_WORKS.filter((item) => item.filterGroup === activeFilter);

  const selectedWork: GalleryWorkItem | null =
    selectedIndex !== null ? filteredWorks[selectedIndex] ?? null : null;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + filteredWorks.length) % filteredWorks.length;
    });
  }, [filteredWorks.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % filteredWorks.length;
    });
  }, [filteredWorks.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="work"
      aria-labelledby="gallery-heading"
      className="bg-[#FAF8F7] py-16 sm:py-22 lg:py-28 border-b border-[#292529]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 sm:pb-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#660854]">
              Our Craftsmanship
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-serif font-semibold text-[#292529] leading-[1.1] tracking-[-0.01em]"
              style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
            >
              Every Detail <span className="italic font-medium text-[#660854]">Matters.</span>
            </h2>
            <p className="mt-4 text-base leading-[1.68] text-[#292529]/80 max-w-[54ch]">
              Explore the possibilities of bespoke furniture, custom joinery and beautifully fitted
              interiors.
            </p>
          </motion.div>

          {/* Segmented Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1.5 bg-white p-1.5 border border-[#292529]/10 self-start lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(option);
                    setSelectedIndex(null);
                  }}
                  className={`px-4 py-2 text-xs font-semibold tracking-[0.06em] transition-colors duration-150 min-h-[38px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660854] ${
                    isActive
                      ? 'bg-[#660854] text-white'
                      : 'text-[#292529]/75 hover:text-[#660854] hover:bg-[#FAF8F7]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento / Masonry Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {filteredWorks.map((item, idx) => {
            const spanClass =
              activeFilter === 'All Projects'
                ? item.gridSpanClass
                : 'md:col-span-6 h-[320px] sm:h-[380px] lg:h-[420px]';

            return (
              <motion.div
                key={item.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={spanClass}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-label={`View ${item.title} in lightbox`}
                  className="group relative w-full h-full overflow-hidden bg-[#35052D]/10 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#660854]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  {/* Measured Contrast Gradient Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#35052D]/85 via-[#35052D]/25 to-transparent transition-opacity duration-300 group-hover:from-[#35052D]/90"
                  />

                  {/* Top-Right Expand Affordance */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 bg-white/90 text-[#292529] opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>

                  {/* Bottom Unboxed Editorial Metadata & Title */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#A77A9E] font-medium">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="text-white/80">{item.finishDetail}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-semibold text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {selectedWork && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedWork.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#35052D]/95 backdrop-blur-sm p-4 sm:p-6 lg:p-10"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#FAF8F7] text-[#292529] overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close project preview"
                className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#35052D] text-white hover:bg-[#660854] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" />
              </button>

              {/* High-Resolution Photograph */}
              <div className="lg:col-span-8 bg-[#35052D]/10 relative flex items-center justify-center max-h-[60vh] lg:max-h-[78vh] overflow-hidden">
                <ResilientImage
                  src={selectedWork.image}
                  alt={selectedWork.alt}
                  fallbackTitle={selectedWork.title}
                  className="w-full h-full object-cover object-center"
                />

                {filteredWorks.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous project"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#35052D]/85 hover:bg-[#660854] text-white transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next project"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 bg-[#35052D]/85 hover:bg-[#660854] text-white transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Project Details Pane */}
              <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#660854]">
                    <span>{selectedWork.categoryLabel}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="tabular-nums text-[#292529]/55">
                      {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredWorks.length).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold text-[#292529] leading-tight">
                    {selectedWork.title}
                  </h3>

                  <p className="mt-3 text-xs font-medium text-[#292529]/65">
                    {selectedWork.finishDetail}
                  </p>

                  <div className="my-5 border-t border-[#292529]/10" />

                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[#292529]/82">
                    {selectedWork.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#292529]/10">
                  <button
                    type="button"
                    onClick={() => {
                      const projectType = selectedWork.projectType;
                      closeLightbox();
                      onEnquireWork(projectType);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2.5 bg-[#660854] hover:bg-[#35052D] text-white text-xs font-semibold tracking-[0.12em] uppercase px-6 py-3.5 min-h-[46px] transition-colors cursor-pointer"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
