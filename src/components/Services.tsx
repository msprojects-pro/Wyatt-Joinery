import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ProjectTypeOption } from '../data/joineryData';
import { ResilientImage } from './ResilientImage';

interface ServicesProps {
  onSelectService: (projectType: ProjectTypeOption) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white py-16 sm:py-22 lg:py-28 border-b border-[#292529]/10"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Section Intro */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl pb-12 sm:pb-16"
        >
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#660854]">
            What We Do
          </p>
          <h2
            id="services-heading"
            className="mt-3 font-serif font-semibold text-[#292529] leading-[1.1] tracking-[-0.01em]"
            style={{ fontSize: 'clamp(2rem, 3.2vw, 3rem)' }}
          >
            Bespoke Craftsmanship.{' '}
            <span className="italic font-medium text-[#660854]">Designed Around You.</span>
          </h2>
        </motion.div>

        {/* Four Alternating Image-Led Editorial Service Blocks */}
        <div className="divide-y divide-[#292529]/10 border-t border-b border-[#292529]/10">
          {SERVICES.map((service, index) => {
            const isImageRight = index % 2 === 1;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 py-10 sm:py-14 items-center"
              >
                {/* Photography Column */}
                <div
                  className={`lg:col-span-7 overflow-hidden bg-[#FAF8F7] ${
                    isImageRight ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="aspect-[16/10] sm:aspect-[16/10] w-full overflow-hidden">
                    <ResilientImage
                      src={service.image}
                      alt={service.alt}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                {/* Editorial Content Column */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-center ${
                    isImageRight ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-medium text-[#660854] tabular-nums">
                    <span>{service.number}</span>
                    <span className="h-[1px] w-8 bg-[#A77A9E]" aria-hidden="true" />
                    <span className="text-[#292529]/60">{service.craftDetail}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-3xl sm:text-[34px] font-semibold text-[#292529] leading-[1.15]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-base leading-[1.7] text-[#292529]/80 max-w-[44ch]">
                    {service.description}
                  </p>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.projectType)}
                      className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-[#660854] hover:text-[#35052D] transition-colors py-2 min-h-[40px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#660854]"
                    >
                      <span>Discuss {service.title}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
