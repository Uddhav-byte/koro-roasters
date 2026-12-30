import { Check } from 'lucide-react';
import type { CheckoutStep } from '@/types/cart';

const STEPS: { id: CheckoutStep; label: string; short: string }[] = [
  { id: 1, label: 'Contact & Shipping', short: 'Shipping' },
  { id: 2, label: 'Delivery Method', short: 'Delivery' },
  { id: 3, label: 'Payment Details', short: 'Payment' },
  { id: 4, label: 'Review Order', short: 'Review' },
];

export const CheckoutStepper = ({
  currentStep,
  maxReachedStep,
  onSelectStep,
}: {
  currentStep: CheckoutStep;
  maxReachedStep: CheckoutStep;
  onSelectStep: (step: CheckoutStep) => void;
}) => (
  <nav aria-label="Checkout progress" className="mb-8">
    <ol className="flex items-center justify-between gap-2">
      {STEPS.map((step, index) => {
        const isCurrent = step.id === currentStep;
        const isComplete = step.id < currentStep;
        const canJump = step.id <= maxReachedStep && step.id !== currentStep;
        return (
          <li key={step.id} className="flex flex-1 items-center last:flex-none">
            <button
              type="button"
              disabled={!canJump}
              onClick={() => canJump && onSelectStep(step.id)}
              className={`group flex items-center gap-2.5 text-left transition-colors ${
                canJump ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[0.72rem] font-medium transition-all ${
                  isComplete
                    ? 'border-[#3E6045] bg-[#3E6045] text-white'
                    : isCurrent
                      ? 'border-[#171513] bg-[#171513] text-[#F7F4EF]'
                      : 'border-[#171513]/20 bg-white text-[#847C72]'
                }`}
              >
                {isComplete ? <Check className="h-3.5 w-3.5" /> : step.id}
              </span>
              <span className="hidden sm:block">
                <span
                  className={`block text-[0.76rem] font-medium uppercase tracking-[0.09em] ${
                    isCurrent
                      ? 'text-[#171513]'
                      : isComplete
                        ? 'text-[#2E4D34] group-hover:underline'
                        : 'text-[#847C72]'
                  }`}
                >
                  {step.label}
                </span>
              </span>
              <span
                className={`sm:hidden text-[0.68rem] font-medium uppercase tracking-[0.06em] ${
                  isCurrent ? 'text-[#171513]' : 'text-[#847C72]'
                }`}
              >
                {step.short}
              </span>
            </button>
            {index < STEPS.length - 1 && (
              <div
                className={`mx-2 sm:mx-4 h-[1px] flex-1 transition-colors ${
                  step.id < currentStep ? 'bg-[#3E6045]' : 'bg-[#171513]/12'
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
