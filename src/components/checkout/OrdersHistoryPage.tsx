import { ArrowLeft, Package } from 'lucide-react';
import { useCheckout } from '@/context/CheckoutContext';
import { formatCurrency, formatDateShort } from '@/utils/format';

export const OrdersHistoryPage = ({ onBackToStore }: { onBackToStore: () => void }) => {
  const { orders } = useCheckout();

  return (
    <div className="container-editorial py-12 md:py-16 animate-fade-in">
      <div className="mb-8 flex items-center justify-between border-b border-[#171513]/10 pb-5">
        <div>
          <p className="eyebrow">Local Archive</p>
          <h1 className="mt-1 font-display text-4xl text-[#171513]">Order History</h1>
        </div>
        <button type="button" onClick={onBackToStore} className="koro-btn-secondary">
          <ArrowLeft className="h-4 w-4" />
          Back to Store
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="py-20 text-center">
          <Package className="mx-auto h-10 w-10 text-[#9A9186]" />
          <p className="mt-4 font-display text-3xl text-[#171513]">No orders placed yet</p>
          <p className="mt-1.5 text-[0.9rem] text-[#6B645C]">
            Completed demo checkouts are saved here automatically.
          </p>
          <button type="button" onClick={onBackToStore} className="mt-6 koro-btn-primary">
            Shop Releases
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {orders.map((order) => (
            <article
              key={order.orderNumber}
              className="rounded-[4px] border border-[#171513]/12 bg-white p-5 md:p-6 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171513]/8 pb-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-[0.84rem] font-medium text-[#171513]">
                    {order.orderNumber}
                  </span>
                  <span className="rounded-[2px] bg-[#3E6045]/12 px-2 py-0.5 font-mono text-[0.64rem] uppercase tracking-[0.08em] text-[#2E4D34]">
                    Queued for Roast
                  </span>
                  <span className="text-[0.8rem] text-[#6B645C]">
                    Placed {formatDateShort(new Date(order.placedAt))}
                  </span>
                </div>
                <span className="font-mono text-[0.95rem] font-medium font-tabular text-[#171513]">
                  {formatCurrency(order.totals.grandTotal)}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {order.items.map((item) => (
                  <div key={item.key} className="flex items-center gap-3 rounded-[3px] bg-[#F7F4EF] p-2.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-12 w-10 rounded-[2px] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[0.82rem] font-medium text-[#171513]">
                        {item.quantity} × {item.name}
                      </p>
                      <p className="truncate text-[0.7rem] text-[#6B645C]">
                        {item.colorLabel} · {item.weightLabel}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[0.76rem] text-[#6B645C]">
                Shipping to {order.contact.city}, {order.contact.region} · Est. dispatch{' '}
                {order.estimatedDispatch}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
