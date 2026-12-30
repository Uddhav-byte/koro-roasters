import { Leaf, Flame, Compass } from 'lucide-react';

export const CraftSection = () => (
  <section id="craft" className="py-16 md:py-24 scroll-mt-20">
    <div className="container-editorial">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#EFEAE1]">
            <img
              src="/images/editorial-roastery.jpg"
              alt="Minimalist pale oak coffee cupping and pour-over tasting bar in morning sunlight"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <p className="eyebrow">Direct Trade &amp; Craft</p>
          <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-normal leading-[1.06] text-[#171513]">
            One standard across farm, kiln, and cup.
          </h2>
          <p className="text-[0.94rem] leading-[1.7] text-[#5C554E]">
            We buy fewer than twelve micro-lots each year, paying an average of 3.4× the
            commodity benchmark directly to washing stations we revisit every harvest.
            Our brewing objects are produced in matching small runs with fourth-generation
            ceramists in Hasami and machinists in Nagano.
          </p>

          <div className="space-y-4 pt-3 border-t border-[#171513]/10">
            {[
              {
                icon: Compass,
                title: '100% Harvest Traceable',
                desc: 'Farm-gate pricing, lot elevation, and roast curves printed inside every shipment.',
              },
              {
                icon: Flame,
                title: 'Convection Small-Batch Roasting',
                desc: 'Zero scorching and balanced sweetness using closed-loop Loring air roasters.',
              },
              {
                icon: Leaf,
                title: 'Plastic-Free & Refillable',
                desc: 'Compostable degas pouches and airtight steel canisters built for decade-long reuse.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[#171513]/12 bg-[#EFEAE1]">
                  <Icon className="h-4 w-4 text-[#B4532A]" />
                </div>
                <div>
                  <h3 className="text-[0.88rem] font-medium text-[#171513]">{title}</h3>
                  <p className="mt-0.5 text-[0.82rem] leading-relaxed text-[#6B645C]">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);
