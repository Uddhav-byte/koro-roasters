import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export const AnnouncementBar = () => {
  const [dismissed, setDismissed] = useState(false);
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  if (dismissed) return null;

  const handleCopyCode = () => {
    navigator.clipboard?.writeText('ROAST15').catch(() => {});
    setCopied(true);
    pushToast({
      title: 'Promo code copied',
      description: 'Apply ROAST15 inside your bag for 15% off.',
      tone: 'success',
    });
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="no-print relative bg-[#171513] text-[#F7F4EF] px-4 py-2 text-center">
      <p className="mx-auto max-w-4xl text-[0.72rem] tracking-[0.06em] text-[#EAE4DA]">
        Complimentary carbon-neutral shipping over $75 &nbsp;·&nbsp; First roast 15% off with code{' '}
        <button
          type="button"
          onClick={handleCopyCode}
          className="inline-flex items-center gap-1 border-b border-[#C97B55] pb-0.5 font-mono font-medium text-[#F7F4EF] hover:text-[#E5B89E] transition-colors cursor-pointer"
        >
          ROAST15
          {copied && <Check className="h-3 w-3 text-[#7FB086]" />}
        </button>
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#A49B90] hover:text-[#F7F4EF] transition-colors cursor-pointer"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
