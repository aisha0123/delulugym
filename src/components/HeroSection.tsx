import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { HERO_IMAGE, HERO_STATS } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onJoinNow: () => void;
}

const AnimatedStatValue: React.FC<{ target: number; suffix: string; active: boolean }> = ({
  target,
  suffix,
  active,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    let frameId = 0;
    const duration = 1100;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target, active]);

  return (
    <span className="font-display text-3xl sm:text-4xl font-bold text-white tabular-nums tracking-tight">
      {count}
      <span className="text-[#FF5500]">{suffix}</span>
    </span>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onJoinNow }) => {
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-between pt-20 pb-8 overflow-hidden bg-[#09090B]"
    >
      <div className="absolute inset-0 z-0">
        <SafeImage
          src={HERO_IMAGE}
          alt="Athletes training inside IRONCORE FITNESS dark luxury strength club"
          fallbackTitle="IRONCORE FITNESS"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#09090B]/95 via-[#09090B]/75 to-[#09090B]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/60"
        />
      </div>

      <div className="relative z-10 flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="max-w-3xl">
          <p className="animate-fade-up text-sm font-medium tracking-wider text-[#FF5500] mb-4">
            Downtown Athletic Sanctuary · Est. 2021
          </p>

          <h1 className="animate-fade-up-delay-1 font-display font-bold tracking-tight text-white leading-[0.95] [text-wrap:balance] text-[clamp(2.75rem,6vw,5.25rem)]">
            BUILD YOUR STRONGER SELF.
          </h1>

          <p className="animate-fade-up-delay-2 mt-6 text-lg sm:text-xl text-[#D4D4D8] max-w-xl leading-relaxed font-normal">
            Transform your body. Strengthen your mind. Redefine your limits.
          </p>

          <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onJoinNow}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#FF5500] hover:bg-[#FF6B1A] text-white text-sm font-semibold tracking-wider transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              JOIN NOW
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="#programs"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/20 bg-[#121216]/75 hover:bg-[#18181E] hover:border-white/40 text-white text-sm font-semibold tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
            >
              EXPLORE PROGRAMS
            </a>
          </div>
        </div>
      </div>

      <div
        ref={statsRef}
        className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-xl border border-white/10 bg-[#121216]/85 backdrop-blur-md grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-6 py-5 flex flex-col gap-1">
              <AnimatedStatValue
                target={stat.value}
                suffix={stat.suffix}
                active={statsVisible}
              />
              <span className="text-xs sm:text-sm text-[#A1A1AA] font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div className="hidden sm:flex justify-center mt-5">
          <a
            href="#about"
            aria-label="Scroll to About Us section"
            className="inline-flex items-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white transition-colors"
          >
            <span>Scroll to explore</span>
            <ChevronDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
