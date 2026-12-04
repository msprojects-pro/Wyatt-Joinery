import { Phone, MapPin, MessageCircle } from 'lucide-react';
import { CONTACT_DETAILS } from '../data/joineryData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'What We Do', href: '#services' },
  { label: 'Our Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#35052D] text-white border-t border-[#A77A9E]/20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#A77A9E]/20">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <p className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight text-white">
              WYATT BESPOKE JOINERY
            </p>
            <p className="mt-2 font-serif italic text-lg text-[#A77A9E]">
              &ldquo;{CONTACT_DETAILS.tagline}&rdquo;
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/75 max-w-[40ch]">
              Custom-built furniture, professional kitchen fitting and tailored household joinery
              crafted across Worcestershire.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A77A9E]">
              Quick Links
            </p>
            <nav aria-label="Footer Navigation" className="mt-4 flex flex-col gap-2.5">
              {QUICK_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/85 hover:text-[#A77A9E] transition-colors w-fit py-0.5"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A77A9E]">
              Contact Information
            </p>
            <div className="mt-4 space-y-3 text-sm text-white/85">
              <a
                href={CONTACT_DETAILS.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#A77A9E] transition-colors w-fit tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#A77A9E] shrink-0" aria-hidden="true" />
                <span>{CONTACT_DETAILS.phoneDisplay}</span>
              </a>

              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#A77A9E] shrink-0" aria-hidden="true" />
                <span>{CONTACT_DETAILS.location}.</span>
              </div>

              <a
                href={CONTACT_DETAILS.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 pt-2 text-sm font-medium text-white hover:text-[#A77A9E] transition-colors"
              >
                <span className="inline-flex items-center justify-center w-9 h-9 bg-[#660854] text-white">
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#A77A9E]">
          <p>&copy; 2026 Wyatt Bespoke Joinery. All Rights Reserved.</p>
          <p>Bespoke Furniture &amp; Kitchen Fitting &middot; Worcestershire</p>
        </div>
      </div>
    </footer>
  );
}
