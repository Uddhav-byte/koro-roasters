import { ArrowRight, Sparkles } from 'lucide-react';
import { COUNTRIES } from '@/data/store';
import type { ContactAndShipping } from '@/types/cart';
import type { FieldErrors } from '@/utils/validation';

interface ContactShippingStepProps {
  data: ContactAndShipping;
  errors: FieldErrors<keyof ContactAndShipping>;
  onChange: (patch: Partial<ContactAndShipping>) => void;
  onContinue: () => void;
}

export const ContactShippingStep = ({
  data,
  errors,
  onChange,
  onContinue,
}: ContactShippingStepProps) => {
  const fillDemoAddress = () => {
    onChange({
      email: 'kenji.sato@example.com',
      firstName: 'Kenji',
      lastName: 'Sato',
      address: '742 NW Flanders St',
      apartment: 'Suite 4B',
      city: 'Portland',
      region: 'OR',
      postalCode: '97209',
      country: 'United States',
      phone: '+1 (503) 555-0194',
    });
  };

  const field = (
    name: keyof ContactAndShipping,
    label: string,
    props: { type?: string; placeholder?: string; autoComplete?: string; required?: boolean },
  ) => (
    <div className="space-y-1.5">
      <label
        htmlFor={`chk-${name}`}
        className="block font-mono text-[0.66rem] font-medium uppercase tracking-[0.11em] text-[#5C554E]"
      >
        {label}
        {props.required !== false && <span className="text-[#B4532A]"> *</span>}
      </label>
      <input
        id={`chk-${name}`}
        type={props.type ?? 'text'}
        value={String(data[name] ?? '')}
        autoComplete={props.autoComplete}
        placeholder={props.placeholder}
        onChange={(e) => onChange({ [name]: e.target.value })}
        className={`koro-input ${errors[name] ? 'koro-input-error' : ''}`}
      />
      {errors[name] && (
        <p className="text-[0.73rem] text-[#9E342D]">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onContinue();
      }}
      noValidate
      className="space-y-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl text-[#171513]">Contact &amp; Shipping</h2>
          <p className="mt-1 text-[0.86rem] text-[#6B645C]">
            Where should we roast and dispatch your parcel?
          </p>
        </div>
        <button
          type="button"
          onClick={fillDemoAddress}
          className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#B4532A]/30 bg-[#B4532A]/8 px-3 py-1.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.09em] text-[#96421F] hover:bg-[#B4532A]/16 transition-colors cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Fill Demo Address
        </button>
      </div>

      {/* Contact */}
      <div className="space-y-4 rounded-[4px] border border-[#171513]/10 bg-white/65 p-5">
        <p className="eyebrow">01 · Contact</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {field('email', 'Email Address', {
            type: 'email',
            placeholder: 'you@domain.com',
            autoComplete: 'email',
          })}
          {field('phone', 'Phone Number', {
            type: 'tel',
            placeholder: '+1 (503) 555-0194',
            autoComplete: 'tel',
          })}
        </div>
        <label className="inline-flex items-center gap-2.5 text-[0.82rem] text-[#4A433C] cursor-pointer">
          <input
            type="checkbox"
            checked={data.newsletterOptIn}
            onChange={(e) => onChange({ newsletterOptIn: e.target.checked })}
            className="h-4 w-4 accent-[#171513]"
          />
          Email me cupping notes and early access to seasonal micro-lots
        </label>
      </div>

      {/* Shipping address */}
      <div className="space-y-4 rounded-[4px] border border-[#171513]/10 bg-white/65 p-5">
        <p className="eyebrow">02 · Shipping Destination</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {field('firstName', 'First Name', { placeholder: 'Kenji', autoComplete: 'given-name' })}
          {field('lastName', 'Last Name', { placeholder: 'Sato', autoComplete: 'family-name' })}
        </div>
        {field('address', 'Street Address', {
          placeholder: '742 NW Flanders St',
          autoComplete: 'street-address',
        })}
        <div className="grid gap-4 sm:grid-cols-2">
          {field('apartment', 'Apt / Suite / Floor', {
            placeholder: 'Optional',
            required: false,
            autoComplete: 'address-line2',
          })}
          <div className="space-y-1.5">
            <label
              htmlFor="chk-country"
              className="block font-mono text-[0.66rem] font-medium uppercase tracking-[0.11em] text-[#5C554E]"
            >
              Country / Region <span className="text-[#B4532A]">*</span>
            </label>
            <select
              id="chk-country"
              value={data.country}
              onChange={(e) => onChange({ country: e.target.value })}
              className="koro-input"
            >
              {COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {field('city', 'City', { placeholder: 'Portland', autoComplete: 'address-level2' })}
          {field('region', 'State / Province', { placeholder: 'OR', autoComplete: 'address-level1' })}
          {field('postalCode', 'Postal Code', { placeholder: '97209', autoComplete: 'postal-code' })}
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button type="submit" className="koro-btn-primary">
          Continue to Delivery
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
};
