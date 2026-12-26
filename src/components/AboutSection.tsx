import React from 'react';
import { ABOUT_INTERIOR_IMAGE } from '../data/gymData';
import { SafeImage } from './SafeImage';

const PILLARS = [
  {
    index: '01.',
    title: 'Calibrated Precision Equipment',
    description:
      'Eleiko competition barbells, custom matte-black racks, Woodway curved treadmills, and calibrated iron plates maintained daily.',
  },
  {
    index: '02.',
    title: 'Certified Performance Coaches',
    description:
      'Every coach holds nationally accredited strength, conditioning, or biomechanics credentials with proven track records.',
  },
  {
    index: '03.',
    title: 'Personalized Progression Tracking',
    description:
      'Structured onboarding assessments, movement diagnostics, and nutrition check-ins tailored to your exact physiology.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#09090B] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <p className="text-sm font-medium text-[#FF5500] mb-3">
                About IRONCORE FITNESS
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
                Engineered For Discipline. Built For Longevity.
              </h2>
              <p className="mt-5 text-[#A1A1AA] text-base sm:text-lg leading-relaxed">
                Born from the frustration with overcrowded commercial gyms and under-equipped boutique studios, IRONCORE FITNESS pairs industrial-grade athletic infrastructure with architectural calm. Every square meter is designed to eliminate distraction and sharpen focus.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
              <div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">
                  Our Mission
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  To deliver evidence-based strength coaching, immaculate equipment, and an unpretentious training culture where consistency turns into measurable capability.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white mb-2">
                  Our Vision
                </h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  To set the benchmark for urban performance clubs—bridging heavy athletic output with intelligent mobility and long-term physical resilience.
                </p>
              </div>
            </div>

            <div className="space-y-5 pt-6 border-t border-white/10">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="flex items-start gap-4">
                  <span className="font-mono text-sm font-semibold text-[#FF5500] pt-0.5 tabular-nums shrink-0">
                    {pillar.index}
                  </span>
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {pillar.title}
                    </h4>
                    <p className="text-sm text-[#A1A1AA] mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#121216] flex-1 min-h-[360px] lg:h-full">
              <SafeImage
                src={ABOUT_INTERIOR_IMAGE}
                alt="IRONCORE FITNESS luxury dark oak and concrete weight room interior"
                fallbackTitle="Architectural Weight Floor"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#FF5500]">
                    18,500 sq ft Performance Floor
                  </p>
                  <p className="font-display text-2xl font-bold text-white mt-1">
                    Zero Wait Times. Pure Focus.
                  </p>
                </div>
                <span className="font-mono text-xs text-[#D4D4D8] tabular-nums">
                  Open 05:00 – 23:00 Daily
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
