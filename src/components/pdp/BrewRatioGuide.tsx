import { useState } from 'react';
import { Clock, Droplets, Scale, Thermometer } from 'lucide-react';

type BrewMethod = 'pour-over' | 'espresso' | 'immersion';

const METHOD_PRESETS: Record<
  BrewMethod,
  { label: string; ratio: number; waterPerCupMl: number; tempC: number; time: string; grind: string }
> = {
  'pour-over': {
    label: 'Pour Over',
    ratio: 16,
    waterPerCupMl: 250,
    tempC: 93,
    time: '2:55',
    grind: 'Medium-Fine (650 µm)',
  },
  espresso: {
    label: 'Espresso',
    ratio: 2.2,
    waterPerCupMl: 40,
    tempC: 93,
    time: '0:29',
    grind: 'Fine (240 µm)',
  },
  immersion: {
    label: 'French Press',
    ratio: 15,
    waterPerCupMl: 280,
    tempC: 95,
    time: '4:00',
    grind: 'Coarse (920 µm)',
  },
};

export const BrewRatioGuide = ({ availableGrams }: { availableGrams: number }) => {
  const [method, setMethod] = useState<BrewMethod>('pour-over');
  const [cups, setCups] = useState(2);

  const preset = METHOD_PRESETS[method];
  const waterMl = preset.waterPerCupMl * cups;
  const coffeeGrams =
    method === 'espresso'
      ? Math.round((waterMl / preset.ratio) * 2) / 2
      : Math.round(waterMl / preset.ratio);
  const estimatedCupsPerBag = Math.floor(availableGrams / Math.max(coffeeGrams / cups, 1));

  return (
    <div className="rounded-[4px] border border-[#171513]/10 bg-[#EFEAE1]/55 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow">Interactive Brew Ratio</p>
          <h3 className="font-display text-2xl text-[#171513]">Roaster&apos;s Recipe Calculator</h3>
        </div>
        <span className="font-mono text-[0.68rem] text-[#6B645C]">
          ~{estimatedCupsPerBag} cups per {availableGrams >= 1000 ? `${availableGrams / 1000} kg` : `${availableGrams} g`}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1.5">
          {(Object.keys(METHOD_PRESETS) as BrewMethod[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setMethod(key)}
              className={`rounded-[2px] border px-3 py-1.5 text-[0.72rem] font-medium transition-colors cursor-pointer ${
                method === key
                  ? 'border-[#171513] bg-[#171513] text-[#F7F4EF]'
                  : 'border-[#171513]/14 bg-white/70 text-[#4A433C] hover:border-[#171513]/35'
              }`}
            >
              {METHOD_PRESETS[key].label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[0.68rem] uppercase text-[#6B645C]">
            {method === 'espresso' ? 'Shots' : 'Cups'}:
          </span>
          {[1, 2, 3, 4].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setCups(num)}
              className={`h-7 w-7 rounded-[2px] border font-mono text-[0.76rem] cursor-pointer transition-colors ${
                cups === num
                  ? 'border-[#B4532A] bg-[#B4532A] text-white'
                  : 'border-[#171513]/14 bg-white text-[#171513] hover:border-[#171513]'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
        {[
          { icon: Scale, label: 'Dose', value: `${coffeeGrams} g` },
          { icon: Droplets, label: method === 'espresso' ? 'Yield' : 'Water', value: `${waterMl} ml` },
          { icon: Thermometer, label: 'Temp', value: `${preset.tempC}°C` },
          { icon: Clock, label: 'Target Time', value: preset.time },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-[3px] border border-[#171513]/8 bg-white/80 p-3">
            <div className="flex items-center gap-1.5 text-[#847C72]">
              <Icon className="h-3.5 w-3.5 text-[#B4532A]" />
              <span className="font-mono text-[0.62rem] uppercase tracking-[0.1em]">{label}</span>
            </div>
            <p className="mt-1 font-mono text-[1rem] font-medium font-tabular text-[#171513]">
              {value}
            </p>
          </div>
        ))}
      </div>
      <p className="text-[0.75rem] text-[#6B645C]">
        Ratio <span className="font-mono">1:{preset.ratio}</span> · Recommended grind:{' '}
        <span className="font-medium text-[#171513]">{preset.grind}</span>
      </p>
    </div>
  );
};
