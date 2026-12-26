import React from 'react';
import { Calendar, Instagram, Linkedin, Twitter } from 'lucide-react';
import { TRAINERS } from '../data/gymData';
import { TrainerProfile } from '../types/gym';
import { SafeImage } from './SafeImage';

interface TrainersSectionProps {
  onBookTrainer: (trainer: TrainerProfile) => void;
}

export const TrainersSection: React.FC<TrainersSectionProps> = ({ onBookTrainer }) => {
  return (
    <section id="trainers" className="py-20 lg:py-28 bg-[#0C0C0F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-medium text-[#FF5500] mb-3">
            Coaching Roster
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
            Certified Specialists Dedicated To Your Progression
          </h2>
          <p className="mt-4 text-[#A1A1AA] text-base leading-relaxed">
            Work directly with coaches who combine competitive athletic backgrounds, biomechanics education, and practical real-world programming.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="group rounded-2xl border border-white/10 bg-[#121216] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-[#FF5500]/50 hover:-translate-y-1"
            >
              <div>
                <div className="relative aspect-[3/4] overflow-hidden bg-[#18181E]">
                  <SafeImage
                    src={trainer.image}
                    alt={`${trainer.name} — ${trainer.role}`}
                    fallbackTitle={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ objectPosition: trainer.imagePosition || 'center top' }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#121216] via-[#121216]/25 to-transparent"
                  />
                  <div className="absolute bottom-4 inset-x-5">
                    <p className="text-xs font-medium text-[#FF5500]">
                      {trainer.experienceYears} Years Experience · {trainer.certifications}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white mt-0.5">
                      {trainer.name}
                    </h3>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-sm font-medium text-white">
                    {trainer.specialization}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                    {trainer.bio}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <a
                    href={trainer.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${trainer.name} on Instagram`}
                    className="w-9 h-9 rounded-lg border border-white/10 bg-[#18181E] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#FF5500]/60 transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={trainer.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${trainer.name} on LinkedIn`}
                    className="w-9 h-9 rounded-lg border border-white/10 bg-[#18181E] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#FF5500]/60 transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={trainer.socials.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${trainer.name} on X`}
                    className="w-9 h-9 rounded-lg border border-white/10 bg-[#18181E] flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-[#FF5500]/60 transition-colors"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onBookTrainer(trainer)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#18181E] hover:bg-[#FF5500] text-xs font-semibold text-white border border-white/10 hover:border-transparent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  Book
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
