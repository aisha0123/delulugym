import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS, TRANSFORMATIONS } from '../data/gymData';

export const TransformationsSection: React.FC = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedStage, setSelectedStage] = useState<Record<string, 'before' | 'after'>>({
    t1: 'after',
    t2: 'after',
    t3: 'after',
  });

  const activeTestimonial = TESTIMONIALS[slideIndex];

  const prevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const toggleStage = (id: string, stage: 'before' | 'after') => {
    setSelectedStage((prev) => ({ ...prev, [id]: stage }));
  };

  return (
    <section
      id="transformations"
      className="py-20 lg:py-28 bg-[#09090B] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#FF5500] mb-3">
            Transformations & Proof
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            Real Members. Verified Strength & Conditioning Outcomes.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {TRANSFORMATIONS.map((story) => {
            const stage = selectedStage[story.id] || 'after';

            return (
              <article
                key={story.id}
                className="rounded-2xl border border-white/10 bg-[#121216] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {story.memberName}
                      </h3>
                      <p className="text-xs text-[#A1A1AA]">
                        {story.program} · {story.timeframe}
                      </p>
                    </div>
                    <div
                      className="inline-flex items-center gap-0.5 text-[#FF5500]"
                      aria-label={`${story.rating} out of 5 stars`}
                    >
                      {Array.from({ length: story.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                  </div>

                  <div
                    role="group"
                    aria-label={`Before and after comparison for ${story.memberName}`}
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#09090B] border border-white/10 mb-5"
                  >
                    <button
                      type="button"
                      onClick={() => toggleStage(story.id, 'before')}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        stage === 'before'
                          ? 'bg-[#27272A] text-white'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      Day 01 · Before
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleStage(story.id, 'after')}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        stage === 'after'
                          ? 'bg-[#FF5500] text-white'
                          : 'text-[#A1A1AA] hover:text-white'
                      }`}
                    >
                      {story.timeframe} · After
                    </button>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#18181E] p-5 min-h-[138px] flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-xs text-[#FF5500] uppercase tracking-wider mb-1.5 tabular-nums">
                        {stage === 'before' ? story.beforeStat : story.afterStat}
                      </p>
                      <p className="text-sm text-white leading-relaxed">
                        {stage === 'before' ? story.beforeSummary : story.afterSummary}
                      </p>
                    </div>
                    <p className="mt-4 pt-3 border-t border-white/10 text-xs font-semibold text-[#D4D4D8] tabular-nums">
                      Outcome: {story.metricOutcome}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#A1A1AA] italic leading-relaxed">
                  &ldquo;{story.quote}&rdquo;
                </p>
              </article>
            );
          })}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#121216] p-7 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <p className="text-xs font-medium text-[#FF5500] mb-1.5">
                Member Reviews
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                What Our Community Says
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-lg border border-white/10 bg-[#18181E] hover:border-[#FF5500]/60 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-lg border border-white/10 bg-[#18181E] hover:border-[#FF5500]/60 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-1 text-[#FF5500] mb-4">
                {Array.from({ length: activeTestimonial.rating }).map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <blockquote className="text-lg sm:text-2xl text-white font-medium leading-relaxed">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>
            </div>

            <div className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-white/10 flex flex-col gap-2">
              <p className="font-display text-2xl font-bold text-white">
                {activeTestimonial.name}
              </p>
              <p className="text-sm text-[#A1A1AA]">{activeTestimonial.role}</p>
              <p className="text-xs font-mono text-[#FF5500] mt-1 tabular-nums">
                {activeTestimonial.plan} · {activeTestimonial.outcomeMetric}
              </p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`View review from ${item.name}`}
                onClick={() => setSlideIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  slideIndex === idx
                    ? 'w-8 bg-[#FF5500]'
                    : 'w-2.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
