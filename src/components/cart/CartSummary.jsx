import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatPrice } from '../../data/homepage.js';

export default function CartSummary({ itemCount, subtotal }) {
  return (
    <aside className="rounded-card border border-accent/10 bg-white p-5 shadow-card sm:p-6" aria-labelledby="cart-summary-title">
      <h2 id="cart-summary-title" className="font-heading text-2xl font-medium text-text-primary">A little summary</h2>
      <div className="mt-5 space-y-3 border-b border-accent/10 pb-5 text-sm">
        <div className="flex items-center justify-between gap-4 text-text-primary/65">
          <span>Items in your bag</span>
          <span className="font-semibold tabular-nums text-text-primary">{itemCount}</span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 py-5">
        <span className="text-sm font-semibold text-text-primary">Subtotal</span>
        <span className="text-lg font-semibold tracking-tight text-accent">{formatPrice(subtotal)}</span>
      </div>
      <p className="text-xs leading-relaxed text-text-primary/50">Subtotal is based on the items currently in your bag. Prices are shown in Nigerian naira.</p>
      <Link to="/checkout" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-text-primary focus-visible:outline-offset-4">
        Continue to checkout <ArrowRight aria-hidden="true" size={15} />
      </Link>
      <Link to="/menu" className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-pill border border-accent/25 px-5 text-sm font-semibold text-accent transition-colors hover:bg-background-secondary focus-visible:outline-offset-4">
        Continue browsing <ArrowRight aria-hidden="true" size={15} />
      </Link>
    </aside>
  );
}
