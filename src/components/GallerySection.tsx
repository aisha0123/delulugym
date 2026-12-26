import React, { useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { GalleryCategory, GalleryItem } from '../types/gym';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onSelectImage: (item: GalleryItem) => void;
}

const GALLERY_FILTERS: GalleryCategory[] = [
  'All',
  'Gym Interior',
  'Weight Area',
  'Cardio & Conditioning',
  'Group & Studio',
];

export const GallerySection: React.FC<GallerySectionProps> = ({ onSelectImage }) => {
  const [filter, setFilter] = useState<GalleryCategory>('All');

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#0C0C0F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#FF5500] mb-3">
              Inside The Club
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Architectural Zones Built For Every Training Mode
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gym gallery"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#121216] border border-white/10 self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[250px]">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectImage(item)}
              className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#121216] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                filter === 'All' && item.spanClass ? item.spanClass : ''
              }`}
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                fallbackTitle={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                style={{ objectPosition: item.imagePosition || 'center center' }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity"
              />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-[#09090B]/70 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="w-4 h-4" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                <p className="text-xs font-medium text-[#FF5500]">{item.category}</p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-[#D4D4D8] mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
