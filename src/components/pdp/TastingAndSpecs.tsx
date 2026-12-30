import type { Product } from '@/types/product';

export const TastingAndSpecs = ({ product }: { product: Product }) => (
  <div className="space-y-8">
    {product.tastingProfile && (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#5C554E]">
            Sensory Profile
          </h3>
          {product.roastLevel && (
            <span className="font-mono text-[0.7rem] text-[#B4532A]">
              {product.roastLevel} Roast
            </span>
          )}
        </div>
        <div className="space-y-3">
          {(
            [
              ['Acidity', product.tastingProfile.acidity],
              ['Sweetness', product.tastingProfile.sweetness],
              ['Body', product.tastingProfile.body],
              ['Clarity', product.tastingProfile.clarity],
              ['Aromatics', product.tastingProfile.aromatics],
            ] as const
          ).map(([label, score]) => (
            <div key={label} className="grid grid-cols-[90px_1fr_32px] items-center gap-3">
              <span className="text-[0.8rem] text-[#4A433C]">{label}</span>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5DDD0]">
                <div
                  className="h-full rounded-full bg-[#B4532A] transition-all duration-500"
                  style={{ width: `${(score / 5) * 100}%` }}
                />
              </div>
              <span className="text-right font-mono text-[0.72rem] font-tabular text-[#6B645C]">
                {score}/5
              </span>
            </div>
          ))}
        </div>
      </div>
    )}

    <div>
      <h3 className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#5C554E]">
        Specifications
      </h3>
      <dl className="divide-y divide-[#171513]/8 border-y border-[#171513]/10">
        {product.specs.map((spec) => (
          <div key={spec.label} className="flex items-baseline justify-between gap-4 py-2.5 text-[0.84rem]">
            <dt className="text-[#6B645C]">{spec.label}</dt>
            <dd className="text-right font-medium text-[#171513]">{spec.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </div>
);
