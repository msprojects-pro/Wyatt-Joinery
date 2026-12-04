import { useState, useEffect, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Phone, MessageCircle, MapPin, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { CONTACT_DETAILS, JOINERY_IMAGES, type ProjectTypeOption } from '../data/joineryData';
import { ResilientImage } from './ResilientImage';

// Replace this placeholder with your live Web3Forms access key from https://web3forms.com/
const WEB3FORMS_ACCESS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';

const PROJECT_TYPES: ProjectTypeOption[] = [
  'Bespoke Furniture',
  'Custom-Built Joinery',
  'Kitchen Fitting',
  'Household Joinery',
  'Other Enquiry',
];

interface AboutContactProps {
  selectedProjectType: ProjectTypeOption;
  onProjectTypeChange: (projectType: ProjectTypeOption) => void;
}

interface FormState {
  name: string;
  phone: string;
  email: string;
  projectType: ProjectTypeOption;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function AboutContact({
  selectedProjectType,
  onProjectTypeChange,
}: AboutContactProps) {
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    projectType: selectedProjectType,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    setFormData((prev) => ({ ...prev, projectType: selectedProjectType }));
  }, [selectedProjectType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please share a few details about your project (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setFeedbackMessage('Please check the highlighted fields before sending your enquiry.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      if (WEB3FORMS_ACCESS_KEY === 'YOUR_WEB3FORMS_ACCESS_KEY') {
        await new Promise((resolve) => setTimeout(resolve, 450));
        setStatus('success');
        setFeedbackMessage(
          'Thank you — your enquiry details have been validated for this demo preview. Replace the Web3Forms placeholder access key to activate live email delivery, or reach us directly on 07825 271978.'
        );
        setFormData({
          name: '',
          phone: '',
          email: '',
          projectType: selectedProjectType,
          message: '',
        });
        return;
      }

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Enquiry: ${formData.projectType} — Wyatt Bespoke Joinery`,
          from_name: formData.name.trim(),
          name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          project_type: formData.projectType,
          message: formData.message.trim(),
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };

      if (response.ok && result.success) {
        setStatus('success');
        setFeedbackMessage(
          'Thank you for getting in touch. We have received your enquiry and will respond shortly.'
        );
        setFormData({
          name: '',
          phone: '',
          email: '',
          projectType: selectedProjectType,
          message: '',
        });
      } else {
        setStatus('error');
        setFeedbackMessage(
          result.message ||
            'We could not submit your enquiry right now. Please call or WhatsApp us on 07825 271978.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'A network error occurred while sending your enquiry. Please call or WhatsApp us on 07825 271978.'
      );
    }
  };

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-16 sm:py-22 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Full-Height Bespoke Joinery Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 overflow-hidden bg-[#FAF8F7] min-h-[380px] sm:min-h-[480px]">
              <ResilientImage
                src={JOINERY_IMAGES.bootroomJoinery}
                alt="Bespoke English oak hallway bench seating and tall panelled cabinetry crafted by Wyatt Bespoke Joinery"
                fallbackTitle="Wyatt Bespoke Joinery"
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="bg-[#35052D] px-6 py-5 text-white flex flex-wrap items-center justify-between gap-2">
              <p className="font-serif italic text-lg text-white">
                &ldquo;{CONTACT_DETAILS.tagline}&rdquo;
              </p>
              <span className="text-xs text-[#A77A9E] font-medium">
                {CONTACT_DETAILS.location}
              </span>
            </div>
          </motion.div>

          {/* Right Column: About Narrative + Direct Contact & Enquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            {/* About Section */}
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#660854]">
                About Wyatt Bespoke Joinery
              </p>
              <h2
                id="about-heading"
                className="mt-3 font-serif font-semibold text-[#292529] leading-[1.1] tracking-[-0.01em]"
                style={{ fontSize: 'clamp(2rem, 3vw, 2.75rem)' }}
              >
                Made With Care.{' '}
                <span className="italic font-medium text-[#660854]">Created For You.</span>
              </h2>

              <div className="mt-5 space-y-4 text-base leading-[1.72] text-[#292529]/82 max-w-[60ch]">
                <p>
                  We are an established bespoke joinery company specialising in custom-built
                  furniture, kitchen fitting and a variety of household joinery projects.
                </p>
                <p>
                  Every project is an opportunity to create something that complements your home and
                  reflects your individual requirements.
                </p>
                <p>
                  Our approach is centred around quality craftsmanship, attention to detail and
                  creating beautiful spaces.
                </p>
              </div>
            </div>

            {/* Hairline Divider */}
            <div id="contact" className="my-10 border-t border-[#292529]/12 pt-10 scroll-mt-24">
              <h2 className="font-serif text-3xl sm:text-[34px] font-semibold text-[#292529] leading-[1.15]">
                Let&apos;s Bring Your Ideas to Life.
              </h2>
              <p className="mt-2.5 text-base leading-[1.65] text-[#292529]/78">
                Have a project in mind? Get in touch to discuss your requirements.
              </p>

              {/* Direct Contact Info & Prominent Call / WhatsApp CTAs */}
              <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-7 border-b border-[#292529]/10">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#292529]">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="inline-flex items-center gap-2 font-semibold text-[#292529] hover:text-[#660854] transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#660854]" aria-hidden="true" />
                    <span>{CONTACT_DETAILS.phoneDisplay}</span>
                  </a>
                  <span className="inline-flex items-center gap-2 text-[#292529]/75">
                    <MapPin className="w-4 h-4 text-[#660854]" aria-hidden="true" />
                    <span>{CONTACT_DETAILS.location}</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CONTACT_DETAILS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#660854] hover:bg-[#35052D] text-white text-xs font-semibold tracking-[0.12em] uppercase px-5 py-3 min-h-[44px] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>Call Us</span>
                  </a>
                  <a
                    href={CONTACT_DETAILS.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#35052D] hover:bg-[#660854] text-white text-xs font-semibold tracking-[0.12em] uppercase px-5 py-3 min-h-[44px] transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
              </div>

              {/* Enquiry Form */}
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#292529] mb-2"
                    >
                      Full Name <span className="text-[#660854]">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      className={`w-full bg-[#FAF8F7] border px-4 py-3 text-sm text-[#292529] placeholder:text-[#292529]/45 focus:outline-none focus:border-[#660854] transition-colors min-h-[44px] ${
                        errors.name ? 'border-[#660854]' : 'border-[#292529]/18'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#660854] font-medium">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#292529] mb-2"
                    >
                      Phone Number <span className="text-[#660854]">*</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 07825 271978"
                      className={`w-full bg-[#FAF8F7] border px-4 py-3 text-sm text-[#292529] placeholder:text-[#292529]/45 focus:outline-none focus:border-[#660854] transition-colors min-h-[44px] tabular-nums ${
                        errors.phone ? 'border-[#660854]' : 'border-[#292529]/18'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#660854] font-medium">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#292529] mb-2"
                    >
                      Email Address <span className="text-[#660854]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.co.uk"
                      className={`w-full bg-[#FAF8F7] border px-4 py-3 text-sm text-[#292529] placeholder:text-[#292529]/45 focus:outline-none focus:border-[#660854] transition-colors min-h-[44px] ${
                        errors.email ? 'border-[#660854]' : 'border-[#292529]/18'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#660854] font-medium">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-project-type"
                      className="block text-xs font-semibold tracking-[0.06em] text-[#292529] mb-2"
                    >
                      Project Type
                    </label>
                    <select
                      id="enquiry-project-type"
                      name="projectType"
                      value={formData.projectType}
                      onChange={(e) => {
                        const value = e.target.value as ProjectTypeOption;
                        setFormData((prev) => ({ ...prev, projectType: value }));
                        onProjectTypeChange(value);
                      }}
                      className="w-full bg-[#FAF8F7] border border-[#292529]/18 px-4 py-3 text-sm text-[#292529] focus:outline-none focus:border-[#660854] transition-colors min-h-[44px]"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-semibold tracking-[0.06em] text-[#292529] mb-2"
                  >
                    Tell Us About Your Project <span className="text-[#660854]">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => {
                      setFormData((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share a brief overview of your room, measurements, preferred timber or finishes, and approximate timescale..."
                    className={`w-full bg-[#FAF8F7] border px-4 py-3 text-sm text-[#292529] placeholder:text-[#292529]/45 focus:outline-none focus:border-[#660854] transition-colors resize-y ${
                      errors.message ? 'border-[#660854]' : 'border-[#292529]/18'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#660854] font-medium">{errors.message}</p>
                  )}
                </div>

                {status !== 'idle' && feedbackMessage && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-3 p-4 border text-sm leading-relaxed ${
                      status === 'success'
                        ? 'bg-[#FAF8F7] border-[#660854]/30 text-[#292529]'
                        : 'bg-[#35052D]/5 border-[#660854] text-[#35052D]'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2
                        className="w-5 h-5 text-[#660854] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="w-5 h-5 text-[#660854] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                    <p>{feedbackMessage}</p>
                  </div>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-2.5 bg-[#660854] hover:bg-[#35052D] disabled:opacity-60 text-white text-xs font-semibold tracking-[0.12em] uppercase px-8 py-4 min-h-[48px] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#660854]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
