import { CheckCircle2, Printer, ArrowRight, Package } from 'lucide-react';
import type { PlacedOrder } from '@/types/cart';
import { formatCurrency } from '@/utils/format';

export const OrderConfirmation = ({
  order,
  onContinueShopping,
  onViewOrders,
}: {
  order: PlacedOrder;
  onContinueShopping: () => void;
  onViewOrders: () => void;
}) => (
  <div className="container-editorial py-14 md:py-20 animate-fade-up">
    <div className="mx-auto max-w-2xl rounded-[4px] border border-[#171513]/12 bg-white p-6 md:p-10 shadow-[var(--shadow-sm)]">
      <div className="text-center space-y-3 border-b border-[#171513]/10 pb-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3E6045]/12 text-[#2E4D34]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <p className="eyebrow text-[#2E4D34]">Order Confirmed · Simulated Receipt</p>
        <h1 className="font-display text-4xl md:text-5xl text-[#171513]">
          Thank you, {order.contact.firstName}.
        </h1>
        <p className="mx-auto max-w-md text-[0.9rem] text-[#5C554E]">
          Your small-batch order is queued for roasting. A confirmation receipt has been
          saved to your browser&apos;s order history.
        </p>

        <div className="inline-flex flex-wrap items-center justify-center gap-4 pt-2 font-mono text-[0.76rem]">
          <span className="rounded-[2px] border border-[#171513]/14 bg-[#F7F4EF] px-3 py-1 text-[#171513]">
            {order.orderNumber}
          </span>
          <span className="text-[#6B645C]">
            Est. dispatch: <strong className="text-[#171513]">{order.estimatedDispatch}</strong>
          </span>
        </div>
      </div>

      {/* Items */}
      <div className="py-6 border-b border-[#171513]/10 space-y-3">
        <p className="eyebrow">Order Items</p>
        {order.items.map((item) => (
          <div key={item.key} className="flex items-center justify-between gap-3 text-[0.86rem]">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={item.image}
                alt={item.name}
                className="h-12 w-10 rounded-[2px] object-cover bg-[#EFEAE1]"
              />
              <div className="min-w-0">
                <p className="truncate font-medium text-[#171513]">
                  {item.quantity} × {item.name}
                </p>
                <p className="truncate text-[0.74rem] text-[#6B645C]">
                  {item.colorLabel} · {item.sizeLabel} · {item.weightLabel}
                </p>
              </div>
            </div>
            <span className="font-mono font-tabular text-[#171513]">
              {formatCurrency(item.unitPrice * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Address & Payment */}
      <div className="grid gap-6 py-6 border-b border-[#171513]/10 sm:grid-cols-2 text-[0.84rem]">
        <div>
          <p className="eyebrow mb-1.5">Shipping To</p>
          <p className="font-medium text-[#171513]">
            {order.contact.firstName} {order.contact.lastName}
          </p>
          <p className="text-[#5C554E]">
            {order.contact.address}
            {order.contact.apartment ? `, ${order.contact.apartment}` : ''}
          </p>
          <p className="text-[#5C554E]">
            {order.contact.city}, {order.contact.region} {order.contact.postalCode}
          </p>
          <p className="text-[#5C554E]">{order.contact.country}</p>
        </div>

        <div>
          <p className="eyebrow mb-1.5">Delivery &amp; Payment</p>
          <p className="font-medium text-[#171513]">
            {order.shippingOption.name} ({order.shippingOption.eta})
          </p>
          <p className="text-[#5C554E]">
            {order.paymentSummary.method === 'card'
              ? `${order.paymentSummary.brand ?? 'Card'} •••• ${order.paymentSummary.last4 ?? '4242'}`
              : order.paymentSummary.method === 'express-wallet'
                ? 'Express Wallet (Demo)'
                : 'Bank / UPI Transfer (Demo)'}
          </p>
          <p className="mt-1 font-mono text-[0.72rem] text-[#847C72]">{order.contact.email}</p>
        </div>
      </div>

      {/* Totals */}
      <dl className="py-6 space-y-2 text-[0.86rem] font-tabular">
        <div className="flex justify-between text-[#5C554E]">
          <dt>Subtotal</dt>
          <dd className="font-mono text-[#171513]">{formatCurrency(order.totals.subtotal)}</dd>
        </div>
        {order.totals.promoDiscount > 0 && (
          <div className="flex justify-between text-[#2E4D34]">
            <dt>Promo ({order.appliedPromoCode})</dt>
            <dd className="font-mono">−{formatCurrency(order.totals.promoDiscount)}</dd>
          </div>
        )}
        <div className="flex justify-between text-[#5C554E]">
          <dt>Shipping</dt>
          <dd className="font-mono text-[#171513]">
            {order.totals.shippingCost === 0 ? 'FREE' : formatCurrency(order.totals.shippingCost)}
          </dd>
        </div>
        <div className="flex justify-between text-[#5C554E]">
          <dt>Tax</dt>
          <dd className="font-mono text-[#171513]">{formatCurrency(order.totals.tax)}</dd>
        </div>
        <div className="flex justify-between border-t border-[#171513]/12 pt-3 text-[1.05rem] font-medium text-[#171513]">
          <dt>Total Paid (Simulated)</dt>
          <dd className="font-mono">{formatCurrency(order.totals.grandTotal)}</dd>
        </div>
      </dl>

      <div className="no-print flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={() => window.print()}
          className="koro-btn-secondary"
        >
          <Printer className="h-4 w-4" />
          Print Receipt
        </button>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={onViewOrders} className="koro-btn-secondary">
            <Package className="h-4 w-4" />
            All Orders
          </button>
          <button type="button" onClick={onContinueShopping} className="koro-btn-primary">
            Continue Shopping
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  </div>
);
