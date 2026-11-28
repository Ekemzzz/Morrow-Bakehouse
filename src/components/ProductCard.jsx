import { useState } from 'react';
import { Check, Minus, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/homepage.js';
import { isUnavailableProduct } from '../utils/cart.js';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const soldOut = isUnavailableProduct(product);
  const imageBadge = product.tag || product.availability;

  function handleAdd() {
    if (soldOut) return;
    if (!addItem(product)) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="design-card group flex h-full flex-col">
      <Link to={`/products/${encodeURIComponent(product.id)}`} className="relative block aspect-[4/5] overflow-hidden bg-background-secondary" aria-label={`View details for ${product.name}`}>
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-premium group-hover:scale-[1.035]"
        />
        {imageBadge ? (
          <span className={`absolute left-4 top-4 rounded-pill px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] backdrop-blur-sm ${product.availability === 'Sold out' ? 'bg-text-primary/85 text-white' : 'bg-background-primary/90 text-accent'}`}>
            {imageBadge}
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-accent/75">{product.category}</p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-heading text-2xl font-medium leading-tight tracking-tight text-text-primary"><Link to={`/products/${encodeURIComponent(product.id)}`} className="rounded-sm transition-colors hover:text-accent focus-visible:outline-offset-4">{product.name}</Link></h3>
          <p className="shrink-0 pt-1 text-sm font-semibold text-accent">{formatPrice(product.price)}</p>
        </div>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-text-primary/65">{product.description}</p>
        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut}
          className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-accent/25 px-5 text-sm font-semibold text-accent transition-colors duration-standard hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:border-text-primary/10 disabled:bg-background-secondary/70 disabled:text-text-primary/45 disabled:hover:border-text-primary/10 disabled:hover:bg-background-secondary/70 disabled:hover:text-text-primary/45"
          aria-label={soldOut ? `${product.name} is sold out` : `${added ? 'Added' : 'Add'} ${product.name} to your bag`}
        >
          {soldOut ? <Minus aria-hidden="true" size={16} /> : added ? <Check aria-hidden="true" size={16} /> : <Plus aria-hidden="true" size={16} />}
          <span aria-live="polite">{soldOut ? 'Sold out' : added ? 'Added to bag' : 'Add to bag'}</span>
        </button>
      </div>
    </article>
  );
}
