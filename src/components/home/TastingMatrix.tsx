import { ArrowUpRight } from 'lucide-react';
import { COFFEE_PRODUCTS } from '@/data/coffees';
import { formatCurrency } from '@/utils/format';

interface TastingMatrixProps {
  onOpenProduct: (slug: string) => void;
}

const MeterDots = ({ value }: { value: number }) => (
  <div className="flex items-center gap-1" aria-label={`${value} out of 5`}>
    {[1, 2, 3, 4, 5].map((dot) => (
      <span
        key={dot}
        className={`h-2 w-2 rounded-full ${
          dot <= value ? 'bg-[#B4532A]' : 'bg-[#D8CFC2]'
        }`}
      />
    ))}
  </div>
);

export const TastingMatrix = ({ onOpenProduct }: TastingMatrixProps) => (
  <section id="tasting-matrix" className="border-y border-[#171513]/8 bg-[#EFEAE1]/65 py-16 md:py-24 scroll-mt-20">
    <div className="container-editorial">
      <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Cupping Table Comparison</p>
          <h2 className="mt-1.5 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-tight text-[#171513]">
            Find your single-origin profile
          </h2>
        </div>
        <p className="max-w-md text-[0.88rem] text-[#5C554E]">
          Every lot is cupped at 24 hours post-roast and scored on acidity, sweetness,
          and structural clarity.
        </p>
      </div>

      <div className="overflow-x-auto rounded-[4px] border border-[#171513]/10 bg-[#F7F4EF]">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#171513]/10 bg-[#EFEAE1]/70">
              <th className="px-5 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C]">
                Release / Origin
              </th>
              <th className="px-4 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C]">
                Process &amp; Elev.
              </th>
              <th className="px-4 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C]">
                Roast
              </th>
              <th className="px-4 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C]">
                Acidity
              </th>
              <th className="px-4 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C]">
                Body
              </th>
              <th className="px-4 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C]">
                Key Notes
              </th>
              <th className="px-5 py-3.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.12em] text-[#6B645C] text-right">
                250 g
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#171513]/8">
            {COFFEE_PRODUCTS.map((coffee) => (
              <tr
                key={coffee.id}
                onClick={() => onOpenProduct(coffee.slug)}
                className="group cursor-pointer transition-colors hover:bg-[#EFEAE1]/60"
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={coffee.image}
                      alt={coffee.imageAlt}
                      className="h-12 w-10 rounded-[2px] object-cover bg-[#EFEAE1]"
                    />
                    <div>
                      <p className="text-[0.9rem] font-medium text-[#171513] group-hover:text-[#B4532A] transition-colors inline-flex items-center gap-1">
                        {coffee.name}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </p>
                      <p className="text-[0.74rem] text-[#6B645C]">{coffee.originOrSeries}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <p className="text-[0.82rem] text-[#2B2723]">{coffee.process}</p>
                  <p className="font-mono text-[0.7rem] text-[#847C72]">{coffee.altitude}</p>
                </td>
                <td className="px-4 py-4">
                  <span className="rounded-[2px] border border-[#171513]/14 bg-white/80 px-2 py-0.5 text-[0.72rem] text-[#3F3933]">
                    {coffee.roastLevel}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <MeterDots value={coffee.tastingProfile?.acidity ?? 3} />
                </td>
                <td className="px-4 py-4">
                  <MeterDots value={coffee.tastingProfile?.body ?? 3} />
                </td>
                <td className="px-4 py-4 text-[0.8rem] text-[#5C554E]">
                  {coffee.tastingNotes?.slice(0, 3).join(', ')}
                </td>
                <td className="px-5 py-4 text-right font-mono text-[0.85rem] font-medium font-tabular text-[#171513]">
                  {formatCurrency(coffee.basePrice, false)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </section>
);
