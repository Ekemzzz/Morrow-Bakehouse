import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import CartLineItem from '../components/cart/CartLineItem.jsx';
import CartSummary from '../components/cart/CartSummary.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function CartPage() {
  const { items, itemCount, subtotal, increaseQuantity, decreaseQuantity, removeItem } = useCart();

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Your bag | Morrow Bakehouse';
    return () => {
      document.title = originalTitle;
    };
  }, []);

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main id="cart" className="min-h-[55vh]">
        <section className="border-b border-accent/10 bg-white/35 py-10 sm:py-14">
          <div className="site-container">
            <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs text-text-primary/55 sm:text-sm">
              <Link to="/" className="transition-colors hover:text-accent">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-text-primary/80">Your bag</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Your selection</p>
            <h1 className="mt-2 font-heading text-heading-xl font-medium leading-[1.04] tracking-editorial text-text-primary">A little something <em className="font-normal text-accent">for the table.</em></h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-primary/65" aria-live="polite">
              {itemCount ? `${itemCount} ${itemCount === 1 ? 'item' : 'items'} in your bag, ready for a closer look.` : 'Take your time choosing something lovely from our counter.'}
            </p>
          </div>
        </section>

        <section className="site-container py-10 sm:py-14" aria-label="Shopping cart">
          {items.length ? (
            <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.65fr)_minmax(18rem,0.75fr)] lg:gap-10">
              <div className="space-y-4" aria-label="Cart items">
                {items.map((item, index) => (
                  <Reveal key={item.cartLineId ?? item.id} delay={Math.min(index, 4) * 0.04}>
                    <CartLineItem
                      item={item}
                      onIncrease={increaseQuantity}
                      onDecrease={decreaseQuantity}
                      onRemove={removeItem}
                    />
                  </Reveal>
                ))}
                <Link to="/menu" className="inline-flex min-h-11 items-center gap-2 px-1 text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-text-primary">
                  <ArrowLeft aria-hidden="true" size={15} /> Back to the menu
                </Link>
              </div>
              <Reveal delay={0.08} className="lg:sticky lg:top-28">
                <CartSummary itemCount={itemCount} subtotal={subtotal} />
              </Reveal>
            </div>
          ) : (
            <Reveal className="mx-auto max-w-2xl rounded-card border border-dashed border-accent/20 bg-white/70 px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-background-secondary text-accent">
                <ShoppingBag aria-hidden="true" size={25} strokeWidth={1.5} />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Nothing in the bag just yet</p>
              <h2 className="mt-3 font-heading text-heading-md font-medium text-text-primary">There is room for something lovely.</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-primary/65">Browse our small-batch cakes, pastries, and treats, then add your favourites here.</p>
              <Link to="/menu" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary focus-visible:outline-offset-4">
                Explore the menu <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </Reveal>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
