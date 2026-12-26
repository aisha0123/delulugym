import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MessageCircle,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, MEMBERSHIP_PLANS } from '../data/gymData';
import { FitnessProgram, GalleryItem, MembershipPlan, TrainerProfile } from '../types/gym';
import { SafeImage } from './SafeImage';

interface ProgramModalProps {
  program: FitnessProgram | null;
  onClose: () => void;
  onBookProgram: (programTitle: string) => void;
}

export const ProgramDetailModal: React.FC<ProgramModalProps> = ({
  program,
  onClose,
  onBookProgram,
}) => {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-white/15 bg-[#121216] overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-[#18181E]">
          <SafeImage
            src={program.image}
            alt={program.title}
            fallbackTitle={program.title}
            className="w-full h-full object-cover"
            style={{ objectPosition: program.imagePosition || 'center center' }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/35 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close program details"
            className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#09090B]/80 border border-white/15 text-white hover:border-[#FF5500] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#FF5500]">
              {program.category} · {program.duration} · {program.level}
            </p>
            <h3
              id="program-modal-title"
              className="font-display text-3xl sm:text-4xl font-bold text-white mt-1"
            >
              {program.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-[#D4D4D8] leading-relaxed">
              {program.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-white/10">
            <div>
              <p className="text-xs font-semibold text-[#A1A1AA]">Weekly Schedule</p>
              <p className="text-sm text-white mt-1">{program.schedule}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-[#A1A1AA]">Program Lead</p>
              <p className="text-sm text-white mt-1">{program.coachLead}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-white/10">
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                Key Outcomes
              </h4>
              <ul className="space-y-2">
                {program.outcomes.map((item) => (
                  <li key={item} className="text-sm text-[#A1A1AA] flex items-start gap-2">
                    <span className="text-[#FF5500] mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                Equipment Highlight
              </h4>
              <ul className="space-y-2">
                {program.equipment.map((eq) => (
                  <li key={eq} className="text-sm text-[#A1A1AA] flex items-start gap-2">
                    <span className="text-[#FF5500] mt-1">•</span>
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border border-white/15 text-sm font-semibold text-[#D4D4D8] hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onBookProgram(program.title)}
              className="px-6 py-2.5 rounded-lg bg-[#FF5500] hover:bg-[#FF6B1A] text-sm font-semibold text-white cursor-pointer"
            >
              Book Trial Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface JoinModalProps {
  isOpen: boolean;
  initialPlan: MembershipPlan | null;
  initialBilling: 'monthly' | 'annual';
  initialContext?: string;
  trainer?: TrainerProfile | null;
  onClose: () => void;
}

export const JoinMembershipModal: React.FC<JoinModalProps> = ({
  isOpen,
  initialPlan,
  initialBilling,
  initialContext,
  trainer,
  onClose,
}) => {
  const [selectedPlanId, setSelectedPlanId] = useState<'basic' | 'pro' | 'elite'>('pro');
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Strength & Muscle');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedPlanId(initialPlan?.id || 'pro');
      setBilling(initialBilling);
      setSubmitted(false);
      setError('');
    }
  }, [isOpen, initialPlan, initialBilling]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activePlan =
    MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanId) || MEMBERSHIP_PLANS[1];
  const price = billing === 'monthly' ? activePlan.monthlyPrice : activePlan.annualPrice;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    setError('');
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-white/15 bg-[#121216] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#FF5500]">
              {trainer
                ? `Coaching Consultation · ${trainer.name}`
                : initialContext
                ? `Trial Request · ${initialContext}`
                : 'IRONCORE Membership Onboarding'}
            </p>
            <h3
              id="join-modal-title"
              className="font-display text-3xl font-bold text-white mt-1"
            >
              {trainer ? `Train With ${trainer.name}` : 'Reserve Your Membership'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enrollment dialog"
            className="w-9 h-9 rounded-lg border border-white/10 bg-[#18181E] text-white hover:border-[#FF5500] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h4 className="font-display text-2xl font-bold text-white">
              Reservation Confirmed
            </h4>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Thank you, <span className="text-white font-medium">{fullName}</span>. Your{' '}
              <span className="text-white font-medium">{activePlan.name}</span> (${price}/mo ·{' '}
              {billing}) onboarding packet has been sent to{' '}
              <span className="text-white font-medium">{email}</span>.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded-lg bg-[#FF5500] hover:bg-[#FF6B1A] text-sm font-semibold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} className="space-y-4">
            {!trainer && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-[#D4D4D8]">Select Tier</span>
                  <button
                    type="button"
                    onClick={() =>
                      setBilling((b) => (b === 'monthly' ? 'annual' : 'monthly'))
                    }
                    className="text-xs font-semibold text-[#FF5500] hover:underline cursor-pointer"
                  >
                    Switch to {billing === 'monthly' ? 'Annual (Save 20%)' : 'Monthly'}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {MEMBERSHIP_PLANS.map((plan) => {
                    const pPrice =
                      billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
                    const active = selectedPlanId === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setSelectedPlanId(plan.id)}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#FF5500] bg-[#FF5500]/10'
                            : 'border-white/10 bg-[#09090B] hover:border-white/25'
                        }`}
                      >
                        <p className="text-[11px] font-bold text-white truncate">
                          {plan.name.replace(' PLAN', '')}
                        </p>
                        <p className="font-mono text-sm font-semibold text-[#FF5500] mt-1 tabular-nums">
                          ${pPrice}/mo
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="join-name"
                className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
              >
                Full Name
              </label>
              <input
                id="join-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Jordan Blake"
                className="w-full px-4 py-2.5 rounded-lg bg-[#09090B] border border-white/10 text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="join-email"
                  className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="join-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jordan@example.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#09090B] border border-white/10 text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500]"
                />
              </div>
              <div>
                <label
                  htmlFor="join-phone"
                  className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
                >
                  Phone
                </label>
                <input
                  id="join-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (312) 555-0182"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#09090B] border border-white/10 text-sm text-white placeholder:text-[#71717A] focus:outline-none focus:ring-2 focus:ring-[#FF5500]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="join-goal"
                className="block text-xs font-semibold text-[#D4D4D8] mb-1.5"
              >
                Primary Focus
              </label>
              <select
                id="join-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-[#09090B] border border-white/10 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FF5500]"
              >
                <option value="Strength & Muscle">Strength & Muscle</option>
                <option value="Fat Loss & Conditioning">Fat Loss & Conditioning</option>
                <option value="CrossFit Performance">CrossFit Performance</option>
                <option value="Mobility & Recovery">Mobility & Recovery</option>
              </select>
            </div>

            {error && <p className="text-xs text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 px-5 rounded-lg bg-[#FF5500] hover:bg-[#FF6B1A] disabled:opacity-60 text-sm font-semibold text-white inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Confirming...
                </>
              ) : trainer ? (
                'Request Consultation'
              ) : (
                `Continue With ${activePlan.name} ($${price}/mo)`
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

interface LightboxModalProps {
  item: GalleryItem | null;
  onSelect: (item: GalleryItem) => void;
  onClose: () => void;
}

export const GalleryLightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onSelect,
  onClose,
}) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  const currentIdx = GALLERY_ITEMS.findIndex((g) => g.id === item.id);
  const prevItem =
    GALLERY_ITEMS[(currentIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length];
  const nextItem = GALLERY_ITEMS[(currentIdx + 1) % GALLERY_ITEMS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-2xl border border-white/15 bg-[#121216] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] bg-[#09090B]">
          <SafeImage
            src={item.image}
            alt={item.title}
            fallbackTitle={item.title}
            className="w-full h-full object-cover"
            style={{ objectPosition: item.imagePosition || 'center center' }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-lg bg-[#09090B]/80 border border-white/15 text-white hover:border-[#FF5500] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelect(prevItem)}
            aria-label="Previous gallery photo"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#09090B]/80 border border-white/15 text-white hover:border-[#FF5500] flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onSelect(nextItem)}
            aria-label="Next gallery photo"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#09090B]/80 border border-white/15 text-white hover:border-[#FF5500] flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#FF5500]">{item.category}</p>
            <h3 className="font-display text-2xl font-bold text-white">{item.title}</h3>
            <p className="text-sm text-[#A1A1AA] mt-0.5">{item.caption}</p>
          </div>
          <span className="font-mono text-xs text-[#A1A1AA] tabular-nums shrink-0">
            {currentIdx + 1} / {GALLERY_ITEMS.length}
          </span>
        </div>
      </div>
    </div>
  );
};

export const FloatingUtilityControls: React.FC = () => {
  const [showBackTop, setShowBackTop] = useState(false);
  const [whatsappOpen, setWhatsappOpen] = useState(false);
  const [quickMessage, setQuickMessage] = useState(
    'Hi IRONCORE FITNESS, I would like to book a club tour and discuss membership options.'
  );

  useEffect(() => {
    const onScroll = () => {
      setShowBackTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = `https://wa.me/13125550194?text=${encodeURIComponent(quickMessage)}`;

  return (
    <>
      {whatsappOpen && (
        <div
          role="dialog"
          aria-label="WhatsApp Concierge"
          className="fixed bottom-20 right-4 sm:right-6 z-40 w-[300px] sm:w-[330px] rounded-2xl border border-white/15 bg-[#121216] p-5 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 mb-3">
            <div>
              <p className="text-sm font-semibold text-white">WhatsApp Concierge</p>
              <p className="text-xs text-[#A1A1AA]">Typical reply in 10 minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setWhatsappOpen(false)}
              aria-label="Close WhatsApp widget"
              className="w-8 h-8 rounded-lg bg-[#18181E] text-[#A1A1AA] hover:text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <textarea
            rows={3}
            value={quickMessage}
            onChange={(e) => setQuickMessage(e.target.value)}
            aria-label="WhatsApp message"
            className="w-full p-3 rounded-lg bg-[#09090B] border border-white/10 text-xs text-white focus:outline-none focus:ring-2 focus:ring-[#25D366] resize-none mb-3"
          />

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-lg bg-[#25D366] hover:bg-[#1FB858] text-[#052E16] text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Chat On WhatsApp
          </a>
        </div>
      )}

      <div className="fixed bottom-4 right-4 sm:right-6 z-40 flex items-center gap-2.5">
        {showBackTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#18181E] hover:bg-[#FF5500] border border-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setWhatsappOpen((prev) => !prev)}
          aria-label="Contact via WhatsApp"
          aria-expanded={whatsappOpen}
          className="h-11 px-4 rounded-full bg-[#25D366] hover:bg-[#1FB858] text-[#052E16] font-semibold text-xs inline-flex items-center gap-2 transition-colors cursor-pointer shadow-lg"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </div>
    </>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#09090B] border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-wider text-white"
          >
            IRONCORE <span className="text-[#FF5500]">FITNESS</span>
          </a>
          <p className="text-xs text-[#A1A1AA] mt-2">
            742 Obsidian Way, Chicago, IL 60611 · +1 (312) 555-0194
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#A1A1AA]">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#programs" className="hover:text-white transition-colors">
            Programs
          </a>
          <a href="#plans" className="hover:text-white transition-colors">
            Plans
          </a>
          <a href="#trainers" className="hover:text-white transition-colors">
            Trainers
          </a>
          <a href="#gallery" className="hover:text-white transition-colors">
            Gallery
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-[#71717A]">
          © {new Date().getFullYear()} IRONCORE FITNESS. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
