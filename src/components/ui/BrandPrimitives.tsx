import { Star } from 'lucide-react';
import type { ReactNode } from 'react';

export const BrandLogo = ({ inverted = false }: { inverted?: boolean }) => (
  <span className="inline-flex items-center gap-2.5 select-none">
    <svg
      width="24"
      height="24"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle
        cx="16"
        cy="18"
        r="9.5"
        stroke={inverted ? '#F7F4EF' : '#171513'}
        strokeWidth="1.8"
      />
      <line
        x1="9"
        y1="5.5"
        x2="23"
        y2="5.5"
        stroke="#B4532A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="18" r="2.2" fill="#B4532A" />
    </svg>
    <span
      className={`text-[1.05rem] font-semibold tracking-[0.22em] uppercase ${
        inverted ? 'text-[#F7F4EF]' : 'text-[#171513]'
      }`}
    >
      KŌRO
    </span>
  </span>
);

export const RatingStars = ({
  rating,
  count,
  compact = false,
}: {
  rating: number;
  count?: number;
  compact?: boolean;
}) => (
  <div className="inline-flex items-center gap-1.5">
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'}
          fill={star <= Math.round(rating) ? '#B4532A' : 'transparent'}
          stroke={star <= Math.round(rating) ? '#B4532A' : '#C9C0B4'}
          strokeWidth={1.6}
        />
      ))}
    </div>
    <span className="font-mono text-[0.72rem] font-tabular text-[#5C554E]">
      {rating.toFixed(1)}
      {count !== undefined && <span className="text-[#847C72]"> ({count})</span>}
    </span>
  </div>
);

export const PillBadge = ({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'dark';
}) => {
  const toneClass = {
    neutral: 'bg-[#EFEAE1] text-[#3F3933] border-[#E0D7CA]',
    accent: 'bg-[#B4532A]/10 text-[#96421F] border-[#B4532A]/20',
    success: 'bg-[#3E6045]/10 text-[#2E4D34] border-[#3E6045]/20',
    warning: 'bg-[#996523]/12 text-[#7A4F16] border-[#996523]/20',
    danger: 'bg-[#9E342D]/10 text-[#862822] border-[#9E342D]/20',
    dark: 'bg-[#171513] text-[#F7F4EF] border-[#171513]',
  }[tone];

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-[2px] border px-2 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-[0.09em] ${toneClass}`}
    >
      {children}
    </span>
  );
};
