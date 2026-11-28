import { formatPrice } from '../../data/homepage.js';

export default function CheckoutOrderSummary({ items, subtotal, deliveryFee, finalTotal }) {
  return (
    <aside className="rounded-card border border-accent/10 bg-white p-5 shadow-card sm:p-6" aria-labelledby="checkout-summary-title">
      <h2 id="checkout-summary-title" className="font-heading text-2xl font-medium text-text-primary">Your order summary</h2>
      <ul className="mt-5 max-h-[23rem] divide-y divide-accent/10 overflow-y-auto border-b border-accent/10" aria-label="Selected products and quantities">
        {items.map((item) => (
          <li key={item.cartLineId ?? item.id} className="flex items-start justify-between gap-4 py-3.5 first:pt-0">
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug text-text-primary">{item.name}</p>
              <p className="mt-1 text-xs text-text-primary/55">Qty {item.quantity} · {formatPrice(item.price)} each</p>
            </div>
            <span className="shrink-0 pt-0.5 text-sm font-medium text-text-primary">{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="space-y-3 py-4 text-sm">
        <div className="flex items-center justify-between gap-4 text-text-primary/65"><dt>Subtotal</dt><dd className="font-medium text-text-primary">{formatPrice(subtotal)}</dd></div>
        <div className="flex items-center justify-between gap-4 text-text-primary/65"><dt>Delivery fee</dt><dd className="font-medium text-text-primary">{deliveryFee === 0 ? '₦0' : formatPrice(deliveryFee)}</dd></div>
      </dl>
      <div className="flex items-center justify-between gap-4 border-t border-accent/10 pt-4">
        <span className="text-sm font-semibold text-text-primary">Final total</span>
        <span className="text-xl font-semibold tracking-tight text-accent">{formatPrice(finalTotal)}</span>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-text-primary/45">All prices are shown in Nigerian naira.</p>
    </aside>
  );
}
