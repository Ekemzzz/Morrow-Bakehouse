import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatPrice } from '../../data/homepage.js';
import { isUnavailableProduct, MAX_CART_QUANTITY } from '../../utils/cart.js';

export default function CartLineItem({ item, onIncrease, onDecrease, onRemove }) {
  const lineId = item.cartLineId ?? item.id;
  const unavailable = isUnavailableProduct(item);

  return (
    <article className="rounded-card border border-accent/10 bg-white p-4 shadow-sm sm:p-5">
      <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-4 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-5">
        <Link
          to={`/products/${encodeURIComponent(item.id)}`}
          className="aspect-square overflow-hidden rounded-xl bg-background-secondary"
          aria-label={`View ${item.name}`}
        >
          <img src={item.image} alt={item.imageAlt || item.name} className="h-full w-full object-cover" loading="lazy" />
        </Link>

        <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-accent/75">{item.category || 'Bakery favourite'}</p>
            <h2 className="mt-1 font-heading text-xl font-medium leading-snug text-text-primary sm:text-2xl">
              <Link to={`/products/${encodeURIComponent(item.id)}`} className="rounded-sm transition-colors hover:text-accent focus-visible:outline-offset-2">{item.name}</Link>
            </h2>
            <p className="mt-1 text-sm text-text-primary/60">{formatPrice(item.price)} each</p>
            {item.availability === 'Pre-order' ? <p className="mt-2 text-xs font-medium text-accent">Made to order</p> : null}
            {unavailable ? <p className="mt-2 text-xs font-semibold text-red-800" role="status">Currently unavailable. You can remove this item.</p> : null}
          </div>

          <div className="flex items-center justify-between gap-3 sm:justify-end sm:gap-5">
            <div className="inline-flex min-h-10 items-center rounded-pill border border-accent/20 bg-background-primary" aria-label={`Quantity controls for ${item.name}`}>
              <button
                type="button"
                onClick={() => onDecrease(lineId)}
                disabled={item.quantity <= 1}
                className="grid size-10 place-items-center rounded-full text-accent transition-colors hover:bg-background-secondary disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={`Decrease ${item.name} quantity`}
              >
                <Minus aria-hidden="true" size={15} />
              </button>
              <span className="min-w-8 text-center text-sm font-semibold tabular-nums text-text-primary" aria-live="polite" aria-label={`${item.quantity} in bag`}>{item.quantity}</span>
              <button
                type="button"
                onClick={() => onIncrease(lineId)}
                disabled={unavailable || item.quantity >= MAX_CART_QUANTITY}
                className="grid size-10 place-items-center rounded-full text-accent transition-colors hover:bg-background-secondary disabled:cursor-not-allowed disabled:opacity-40"
                aria-label={`Increase ${item.name} quantity`}
              >
                <Plus aria-hidden="true" size={15} />
              </button>
            </div>
            <div className="min-w-24 text-right">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-text-primary/45">Line total</p>
              <p className="mt-1 text-sm font-semibold text-accent">{formatPrice(item.price * item.quantity)}</p>
            </div>
            <button
              type="button"
              onClick={() => onRemove(lineId)}
              className="grid size-10 shrink-0 place-items-center rounded-full text-text-primary/50 transition-colors hover:bg-red-50 hover:text-red-800"
              aria-label={`Remove ${item.name} from your bag`}
            >
              <Trash2 aria-hidden="true" size={17} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
