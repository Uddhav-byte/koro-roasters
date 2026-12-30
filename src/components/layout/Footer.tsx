import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandPrimitives';
import { STORE_CONFIG } from '@/data/store';
import type { ProductCategory } from '@/types/product';

interface FooterProps {
  onNavigate: (path: string) => void;
  onSelectCategory: (cat: ProductCategory | 'all') => void;
}

export const Footer = ({ onNavigate, onSelectCategory }: FooterProps) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  const goCategory = (cat: ProductCategory | 'all') => {
    onSelectCategory(cat);
    onNavigate('/');
    window.setTimeout(() => {
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  return (
    <footer className="no-print bg-[#171513] text-[#F7F4EF]">
      <div className="container-editorial py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-5">
            <BrandLogo inverted />
            <p className="max-w-sm text-[0.9rem] leading-relaxed text-[#BDB5AA]">
              Small-batch single-origin coffee roasted every {STORE_CONFIG.roastDays} in{' '}
              {STORE_CONFIG.roastLocations}. Precision brewing hardware designed to outlast trends.
            </p>

            <div className="pt-2">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9C9388] mb-2.5">
                Harvest Dispatch &amp; Early Lot Access
              </p>
              {status === 'success' ? (
                <div className="inline-flex items-center gap-2 rounded-[2px] border border-[#3E6045] bg-[#3E6045]/20 px-4 py-2.5 text-[0.82rem] text-[#B8D8BE]">
                  <Check className="h-4 w-4" />
                  Subscribed. Check your inbox for code ROAST15.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex max-w-md gap-2" noValidate>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="you@domain.com"
                    aria-label="Email address for newsletter"
                    className={`flex-1 rounded-[2px] border bg-[#221F1C] px-3.5 py-2.5 text-[0.86rem] text-[#F7F4EF] placeholder:text-[#847C72] focus:outline-none ${
                      status === 'error'
                        ? 'border-[#C95C52]'
                        : 'border-[#3A342E] focus:border-[#B4532A]'
                    }`}
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#F7F4EF] px-4 py-2.5 text-[0.74rem] font-medium uppercase tracking-[0.1em] text-[#171513] hover:bg-[#B4532A] hover:text-white transition-colors cursor-pointer"
                  >
                    Join
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
              {status === 'error' && (
                <p className="mt-1.5 text-[0.74rem] text-[#E08A80]">
                  Please enter a valid email address.
                </p>
              )}
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9C9388] mb-4">
                Shop
              </h3>
              <ul className="space-y-2.5 text-[0.86rem] text-[#D8D1C7]">
                <li>
                  <button onClick={() => goCategory('single-origin')} className="hover:text-white cursor-pointer">
                    Single-Origin Coffee
                  </button>
                </li>
                <li>
                  <button onClick={() => goCategory('hardware')} className="hover:text-white cursor-pointer">
                    Brewing Hardware
                  </button>
                </li>
                <li>
                  <button onClick={() => goCategory('ceramicware')} className="hover:text-white cursor-pointer">
                    Hasami Ceramicware
                  </button>
                </li>
                <li>
                  <button onClick={() => goCategory('bundles')} className="hover:text-white cursor-pointer">
                    Tasting Flight Sets
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9C9388] mb-4">
                Roastery
              </h3>
              <ul className="space-y-2.5 text-[0.86rem] text-[#D8D1C7]">
                <li>
                  <button
                    onClick={() => {
                      onNavigate('/');
                      window.setTimeout(() => document.getElementById('craft')?.scrollIntoView({ behavior: 'smooth' }), 80);
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Sourcing Philosophy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      onNavigate('/');
                      window.setTimeout(() => document.getElementById('tasting-matrix')?.scrollIntoView({ behavior: 'smooth' }), 80);
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Harvest Transparency
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => {
                      onNavigate('/');
                      window.setTimeout(() => document.getElementById('journal')?.scrollIntoView({ behavior: 'smooth' }), 80);
                    }}
                    className="hover:text-white cursor-pointer"
                  >
                    Brew Journal
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[#9C9388] mb-4">
                Support
              </h3>
              <ul className="space-y-2.5 text-[0.86rem] text-[#D8D1C7]">
                <li>
                  <button onClick={() => onNavigate('/orders')} className="hover:text-white cursor-pointer">
                    Order History
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate('/checkout')} className="hover:text-white cursor-pointer">
                    Checkout
                  </button>
                </li>
                <li className="text-[#9C9388] text-[0.8rem] pt-1">
                  Free shipping over $75
                </li>
                <li className="text-[#9C9388] text-[0.8rem]">
                  {STORE_CONFIG.supportEmail}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[0.74rem] text-[#9C9388]">
          <p>© {new Date().getFullYear()} Kōro Roasters. Demo single-brand storefront — no real payments processed.</p>
          <p className="font-mono text-[0.68rem] tracking-[0.06em]">
            KYOTO · PORTLAND · DIRECT TRADE
          </p>
        </div>
      </div>
    </footer>
  );
};
