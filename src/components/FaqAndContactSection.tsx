import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Instagram,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  Send,
  Twitter,
} from 'lucide-react';
import { FAQ_ITEMS } from '../data/gymData';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const FaqAndContactSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);
  const [mapZoom, setMapZoom] = useState<number>(1);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitFeedback, setSubmitFeedback] = useState<string>('');

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 7 || digits.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7–15 digits).';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setSubmitFeedback('Please review the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setSubmitFeedback('');

    window.setTimeout(() => {
      setStatus('success');
      setSubmitFeedback(
        `Thanks, ${form.name.trim()}. Our concierge team received your inquiry and will reach out within 2 business hours.`
      );
      setForm({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    }, 650);
  };

  return (
    <>
      <section id="faq" className="py-20 lg:py-24 bg-[#09090B] border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-medium text-[#FF5500] mb-3">
              Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Everything You Need To Know Before Day One
            </h2>
          </div>

          <div className="divide-y divide-white/10 border-y border-white/10">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full py-5 px-2 flex items-center justify-between gap-4 text-left text-base sm:text-lg font-semibold text-white hover:text-[#FF5500] transition-colors cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#FF5500] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-2 pb-5 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 lg:py-28 bg-[#0C0C0F] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#FF5500] mb-3">
              Contact & Location
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Visit The Club Or Book Your Private Tour
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  Send Us A Message
                </h3>
                <p className="text-sm text-[#A1A1AA] mb-6">
                  Questions about memberships, corporate passes, or 1-on-1 coaching? Fill out the form below.
                </p>

                {status === 'success' && (
                  <div
                    role="status"
                    className="mb-6 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 flex items-start gap-3 text-sm text-emerald-200"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Message Sent</p>
                      <p className="mt-0.5 text-emerald-200/90">{submitFeedback}</p>
                    </div>
                  </div>
                )}

                {status === 'error' && submitFeedback && (
                  <div
                    role="alert"
                    className="mb-6 rounded-xl border border-red-500/35 bg-red-500/10 p-4 flex items-start gap-3 text-sm text-red-200"
                  >
                    <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Submission Incomplete</p>
                      <p className="mt-0.5">{submitFeedback}</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      placeholder="Alex Rivera"
                      className={`w-full px-4 py-3 rounded-lg bg-[#09090B] border text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500] ${
                        errors.name ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="alex@example.com"
                        className={`w-full px-4 py-3 rounded-lg bg-[#09090B] border text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500] ${
                          errors.email ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="+1 (312) 555-0148"
                        className={`w-full px-4 py-3 rounded-lg bg-[#09090B] border text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500] ${
                          errors.phone ? 'border-red-500' : 'border-white/10'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us about your training goals or preferred tour time..."
                      className={`w-full px-4 py-3 rounded-lg bg-[#09090B] border text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500] resize-none ${
                        errors.message ? 'border-red-500' : 'border-white/10'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full py-3.5 px-6 rounded-lg bg-[#FF5500] hover:bg-[#FF6B1A] disabled:opacity-60 text-white text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Inquiry
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#18181E] border border-white/10 flex items-center justify-center text-[#FF5500] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Club Address</h3>
                    <p className="text-sm text-[#A1A1AA] mt-1 leading-relaxed">
                      742 Obsidian Way, Suite 100
                      <br />
                      Downtown District, Chicago, IL 60611
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#18181E] border border-white/10 flex items-center justify-center text-[#FF5500] shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Opening Hours</h3>
                    <p className="text-sm text-[#A1A1AA] mt-1 leading-relaxed tabular-nums">
                      Mon – Fri: 05:00 – 23:00
                      <br />
                      Sat – Sun: 06:30 – 21:00
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#18181E] border border-white/10 flex items-center justify-center text-[#FF5500] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Direct Phone</h3>
                    <a
                      href="tel:+13125550194"
                      className="text-sm text-[#A1A1AA] hover:text-white mt-1 inline-block tabular-nums transition-colors"
                    >
                      +1 (312) 555-0194
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#18181E] border border-white/10 flex items-center justify-center text-[#FF5500] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">Concierge Email</h3>
                    <a
                      href="mailto:concierge@ironcorefitness.com"
                      className="text-sm text-[#A1A1AA] hover:text-white mt-1 inline-block break-all transition-colors"
                    >
                      concierge@ironcorefitness.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="relative flex-1 min-h-[280px] rounded-2xl border border-white/10 bg-[#121216] overflow-hidden flex flex-col justify-between">
                <div className="absolute inset-0 overflow-hidden">
                  <svg
                    viewBox="0 0 600 340"
                    className="w-full h-full object-cover transition-transform duration-300"
                    style={{ transform: `scale(${mapZoom})` }}
                    aria-label="Architectural map of IRONCORE FITNESS at 742 Obsidian Way"
                  >
                    <rect width="600" height="340" fill="#0D0D11" />
                    <g stroke="#1E1E26" strokeWidth="1.5">
                      <line x1="0" y1="60" x2="600" y2="60" />
                      <line x1="0" y1="130" x2="600" y2="130" />
                      <line x1="0" y1="210" x2="600" y2="210" />
                      <line x1="0" y1="285" x2="600" y2="285" />
                      <line x1="90" y1="0" x2="90" y2="340" />
                      <line x1="210" y1="0" x2="210" y2="340" />
                      <line x1="340" y1="0" x2="340" y2="340" />
                      <line x1="470" y1="0" x2="470" y2="340" />
                    </g>
                    <path
                      d="M 0 175 Q 240 165 600 120"
                      fill="none"
                      stroke="#2A2A35"
                      strokeWidth="12"
                    />
                    <path
                      d="M 295 0 L 295 340"
                      fill="none"
                      stroke="#2A2A35"
                      strokeWidth="10"
                    />
                    <rect x="230" y="80" width="52" height="36" rx="4" fill="#16161D" />
                    <rect x="355" y="148" width="90" height="48" rx="4" fill="#16161D" />
                    <rect x="112" y="224" width="76" height="44" rx="4" fill="#16161D" />
                    <text
                      x="24"
                      y="165"
                      fill="#71717A"
                      fontSize="11"
                      fontFamily="sans-serif"
                    >
                      W. OBSIDIAN WAY
                    </text>
                    <text
                      x="306"
                      y="255"
                      fill="#71717A"
                      fontSize="11"
                      fontFamily="sans-serif"
                    >
                      N. FOUNDRY AVE
                    </text>
                    <circle cx="295" cy="158" r="24" fill="#FF5500" fillOpacity="0.16" />
                    <circle cx="295" cy="158" r="9" fill="#FF5500" stroke="#FFFFFF" strokeWidth="2.5" />
                  </svg>
                </div>

                <div className="relative z-10 p-4 flex items-center justify-between">
                  <div className="px-3.5 py-2 rounded-lg bg-[#09090B]/90 border border-white/10 backdrop-blur-md">
                    <p className="text-xs font-semibold text-white">IRONCORE Flagship Club</p>
                    <p className="text-[11px] text-[#A1A1AA]">
                      Valet & Garage Parking · Red Line 2 min walk
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      aria-label="Zoom in map"
                      onClick={() => setMapZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))))}
                      className="w-9 h-9 rounded-lg bg-[#09090B]/90 border border-white/10 text-white hover:border-[#FF5500]/60 flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      aria-label="Zoom out map"
                      onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.15).toFixed(2))))}
                      className="w-9 h-9 rounded-lg bg-[#09090B]/90 border border-white/10 text-white hover:border-[#FF5500]/60 flex items-center justify-center cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="relative z-10 p-4 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[#09090B]/95 to-transparent">
                  <div className="flex items-center gap-2">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="IRONCORE FITNESS Instagram"
                      className="w-9 h-9 rounded-lg border border-white/10 bg-[#121216] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#FF5500]/60 transition-colors"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="IRONCORE FITNESS LinkedIn"
                      className="w-9 h-9 rounded-lg border border-white/10 bg-[#121216] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#FF5500]/60 transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="IRONCORE FITNESS X"
                      className="w-9 h-9 rounded-lg border border-white/10 bg-[#121216] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#FF5500]/60 transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Chicago+IL+60611"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#18181E] hover:bg-[#FF5500] border border-white/10 hover:border-transparent text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Open In Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
