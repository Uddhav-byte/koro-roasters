import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { JOURNAL_ENTRIES } from '@/data/reviewsAndJournal';
import { useBodyScrollLock, useEscapeKey } from '@/hooks/useKeyShortcuts';
import type { JournalEntry } from '@/types/product';

export const JournalSection = () => {
  const [activeEntry, setActiveEntry] = useState<JournalEntry | null>(null);
  useEscapeKey(Boolean(activeEntry), () => setActiveEntry(null));
  useBodyScrollLock(Boolean(activeEntry));

  return (
    <section id="journal" className="border-t border-[#171513]/8 bg-[#EFEAE1]/40 py-16 md:py-24 scroll-mt-20">
      <div className="container-editorial">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">The Brew Journal</p>
            <h2 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight text-[#171513]">
              Notes on water, time &amp; origin
            </h2>
          </div>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {JOURNAL_ENTRIES.map((entry) => (
            <article
              key={entry.id}
              onClick={() => setActiveEntry(entry)}
              className="group flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#E5DDD0]">
                <img
                  src={entry.image}
                  alt={entry.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-4 flex items-center justify-between font-mono text-[0.66rem] uppercase tracking-[0.11em] text-[#847C72]">
                <span>
                  {entry.issue} · {entry.category}
                </span>
                <span>{entry.readTime}</span>
              </div>
              <h3 className="mt-2 font-display text-[1.55rem] leading-snug text-[#171513] group-hover:text-[#B4532A] transition-colors">
                {entry.title}
              </h3>
              <p className="mt-1.5 text-[0.85rem] leading-relaxed text-[#5C554E]">
                {entry.excerpt}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#171513] group-hover:text-[#B4532A]">
                Read dispatch
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </article>
          ))}
        </div>
      </div>

      {/* Lightweight article reader modal */}
      {activeEntry && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171513]/50 backdrop-blur-[3px] p-4 animate-fade-in"
          onClick={() => setActiveEntry(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-[4px] bg-[#F7F4EF] shadow-2xl animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] bg-[#EFEAE1]">
              <img src={activeEntry.image} alt={activeEntry.title} className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => setActiveEntry(null)}
                aria-label="Close article"
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F4EF]/90 text-[#171513] hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6 md:p-8 space-y-4">
              <p className="eyebrow">
                {activeEntry.issue} · {activeEntry.category} · {activeEntry.readTime}
              </p>
              <h3 className="font-display text-3xl leading-tight text-[#171513]">
                {activeEntry.title}
              </h3>
              <p className="text-[0.94rem] leading-[1.78] text-[#4A433C]">
                {activeEntry.body}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
