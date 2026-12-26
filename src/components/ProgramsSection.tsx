import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FITNESS_PROGRAMS } from '../data/gymData';
import { FitnessProgram, ProgramCategory } from '../types/gym';
import { SafeImage } from './SafeImage';

interface ProgramsSectionProps {
  onSelectProgram: (program: FitnessProgram) => void;
}

const CATEGORIES: ProgramCategory[] = [
  'All',
  'Strength',
  'Conditioning',
  'Mobility & Coaching',
];

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onSelectProgram }) => {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('All');

  const filteredPrograms =
    activeCategory === 'All'
      ? FITNESS_PROGRAMS
      : FITNESS_PROGRAMS.filter((program) => program.category === activeCategory);

  return (
    <section id="programs" className="py-20 lg:py-28 bg-[#0C0C0F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF5500] mb-3">
              Training Disciplines
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Seven Specialized Programs Built Around Measurable Results
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter fitness programs"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#121216] border border-white/10 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF5500] text-white'
                      : 'text-[#A1A1AA] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program, idx) => (
            <article
              key={program.id}
              className={`group rounded-2xl border border-white/10 bg-[#121216] overflow-hidden flex flex-col transition-all duration-200 hover:border-[#FF5500]/50 hover:-translate-y-1 ${
                activeCategory === 'All' && idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-[#18181E] ${
                  activeCategory === 'All' && idx === 0 ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[4/3]'
                }`}
              >
                <SafeImage
                  src={program.image}
                  alt={`${program.title} training session at IRONCORE FITNESS`}
                  fallbackTitle={program.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ objectPosition: program.imagePosition || 'center center' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/20 to-transparent"
                />
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-2.5">
                    <span className="text-[#FF5500] font-medium">{program.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{program.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span>{program.level}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    {program.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#A1A1AA] leading-relaxed">
                    {program.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-[#A1A1AA] truncate">
                    Lead Coach: <span className="text-white font-medium">{program.coachLead}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProgram(program)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF5500] hover:text-[#FF6B1A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] rounded-sm"
                  >
                    Learn More
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
