import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PillBadge } from '@/components/ui/BrandPrimitives';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onOpenFlagship: (slug: string) => void;
}

export const HeroSection = ({ onExploreCollection, onOpenFlagship }: HeroSectionProps) => (
  <section className="relative overflow-hidden border-b border-[#171513]/8 bg-[#F7F4EF]">
    <div className="container-editorial py-10 md:py-16 lg:py-20">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Copy Column */}
        <div className="lg:col-span-5 animate-fade-up space-y-6">
          <PillBadge tone="accent">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B4532A] animate-pulse-dot" />
            Winter / Spring Harvest 2026
          </PillBadge>

          <h1 className="font-display text-[clamp(3rem,6vw,5.15rem)] font-normal leading-[0.98] tracking-[-0.025em] text-[#171513]">
            Quiet ritual,
            <br />
            <span className="italic text-[#B4532A]">precisely</span> poured.
          </h1>

          <p className="max-w-md text-[0.97rem] leading-[1.68] text-[#5C554E]">
            High-elevation single-origin lots roasted to order in Kyoto &amp; Portland,
            paired with architectural brewing hardware engineered for repeatable morning clarity.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={onExploreCollection}
              className="koro-btn-primary"
            >
              Shop Collection
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenFlagship('koro-arc-gooseneck-kettle')}
              className="koro-btn-secondary"
            >
              Explore Arc Kettle
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-[#171513]/10 pt-7 mt-4">
            <div>
              <dt className="eyebrow">Roast to Ship</dt>
              <dd className="mt-1 font-display text-[1.85rem] leading-none text-[#171513] font-tabular">
                18 hrs
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Cupping Score</dt>
              <dd className="mt-1 font-display text-[1.85rem] leading-none text-[#171513] font-tabular">
                89.5+
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Brewer Rating</dt>
              <dd className="mt-1 font-display text-[1.85rem] leading-none text-[#171513] font-tabular">
                4.9 / 5
              </dd>
            </div>
          </dl>
        </div>

        {/* Image Column */}
        <div className="lg:col-span-7 relative animate-fade-in">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EFEAE1] shadow-[0_24px_60px_rgba(23,21,19,0.08)]">
            <img
              src="/images/hero-pour-over.jpg"
              alt="Matte black gooseneck kettle pouring water over fluted ceramic dripper into borosilicate carafe"
              className="h-full w-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171513]/40 via-transparent to-transparent" />

            {/* Floating Editorial Feature Card */}
            <button
              type="button"
              onClick={() => onOpenFlagship('yirgacheffe-gedeb-lot-04')}
              className="group absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[310px] rounded-[3px] border border-white/30 bg-[#F7F4EF]/92 backdrop-blur-md p-3.5 text-left transition-all hover:bg-white cursor-pointer shadow-lg"
            >
              <div className="flex items-center gap-3">
                <img
                  src="/images/coffee-ethiopia.jpg"
                  alt="Yirgacheffe Gedeb Lot 04"
                  className="h-14 w-11 shrink-0 rounded-[2px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.12em] text-[#B4532A]">
                    Featured Micro-Lot
                  </p>
                  <p className="truncate text-[0.86rem] font-medium text-[#171513]">
                    Yirgacheffe Gedeb · 04
                  </p>
                  <p className="text-[0.72rem] text-[#6B645C]">
                    White peach · Bergamot · from $24
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#6B645C] transition-transform group-hover:translate-x-1 group-hover:text-[#B4532A]" />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);
