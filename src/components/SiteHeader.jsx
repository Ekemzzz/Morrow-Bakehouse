import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, ShoppingBag, Wheat, X, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { formatPrice } from '../data/homepage.js';
import { useCart } from '../context/CartContext.jsx';

const navigation = [
  { label: 'Home', href: '/', homeHref: '#home' },
  { label: 'Our Story', href: '/about', homeHref: '/about' },
  { label: 'Menu', href: '/menu', homeHref: '/menu' },
  { label: 'Gallery', href: '/gallery', homeHref: '/gallery' },
  { label: 'Contact', href: '/contact', homeHref: '/contact' },
];

export default function SiteHeader() {
  const { items, itemCount, subtotal, removeItem } = useCart();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const targetFor = (link) => (isHome ? link.homeHref : link.href);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setCartOpen(false);
      }
    }
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  function closeMenus() {
    setMobileOpen(false);
    setCartOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-accent/10 bg-background-primary/95 backdrop-blur-md">
      <div className="site-container relative flex h-[76px] items-center justify-between gap-4 lg:h-[88px]">
        <Link to="/" onClick={closeMenus} className="group inline-flex shrink-0 items-center gap-2.5" aria-label="Morrow Bakehouse home">
          <span className="grid size-10 place-items-center rounded-full border border-accent/20 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
            <Wheat aria-hidden="true" size={19} strokeWidth={1.5} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[1.3rem] font-semibold tracking-tight text-text-primary">Morrow</span>
            <span className="mt-1 text-[0.57rem] font-semibold uppercase tracking-[0.22em] text-accent">Bakehouse</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 xl:flex" aria-label="Main navigation">
          {navigation.map((link) => (
            <Link key={link.label} to={targetFor(link)} onClick={closeMenus} aria-current={location.pathname === '/menu' && link.label === 'Menu' ? 'page' : undefined} className={`text-sm transition-colors hover:text-accent ${location.pathname === '/menu' && link.label === 'Menu' ? 'font-semibold text-accent' : 'text-text-primary/70'}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/menu" className="hidden min-h-11 items-center gap-2 rounded-pill bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-text-primary lg:inline-flex">
            Order now <ArrowRight aria-hidden="true" size={16} />
          </Link>
          <div className="relative">
            <button
              type="button"
              onClick={() => { setCartOpen((open) => !open); setMobileOpen(false); }}
              className="relative grid size-11 place-items-center rounded-full border border-accent/20 text-accent transition-colors hover:bg-background-secondary focus-visible:outline-offset-2"
              aria-label={`Open shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
              aria-expanded={cartOpen}
              aria-controls="cart-panel"
            >
              <ShoppingBag aria-hidden="true" size={19} strokeWidth={1.7} />
              {itemCount > 0 ? (
                <span className="absolute -right-1 -top-1 grid size-5 place-items-center rounded-full bg-accent text-[0.65rem] font-bold text-white" aria-live="polite">
                  {itemCount}
                </span>
              ) : null}
            </button>

            <AnimatePresence>
              {cartOpen ? (
                <motion.div
                  id="cart-panel"
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-[calc(100%+1rem)] z-50 w-[min(21rem,calc(100vw-2rem))] rounded-card border border-accent/10 bg-white p-5 shadow-card"
                  role="region"
                  aria-label="Shopping bag contents"
                >
                  <div className="flex items-center justify-between border-b border-accent/10 pb-3">
                    <h2 className="font-heading text-xl font-semibold">Your bag</h2>
                    <button type="button" onClick={() => setCartOpen(false)} className="grid size-8 place-items-center rounded-full text-accent hover:bg-background-secondary" aria-label="Close shopping bag">
                      <X aria-hidden="true" size={17} />
                    </button>
                  </div>
                  {items.length ? (
                    <>
                      <ul className="max-h-64 divide-y divide-accent/10 overflow-auto">
                        {items.map((item) => (
                          <li key={item.cartLineId ?? item.id} className="flex items-center justify-between gap-3 py-3">
                            <div>
                              <p className="text-sm font-semibold">{item.name}</p>
                              <p className="mt-1 text-xs text-text-primary/60">{item.quantity} × {formatPrice(item.price)}</p>
                            </div>
                            <button type="button" onClick={() => removeItem(item.cartLineId ?? item.id)} className="grid size-8 shrink-0 place-items-center rounded-full text-accent/70 hover:bg-background-secondary" aria-label={`Remove ${item.name} from bag`}>
                              <Minus aria-hidden="true" size={15} />
                            </button>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between border-t border-accent/10 pt-3 text-sm font-semibold">
                        <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                      </div>
                      <Link to="/cart" onClick={() => setCartOpen(false)} className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-pill bg-accent px-4 text-sm font-semibold text-white hover:bg-text-primary">
                        View full cart <ArrowRight aria-hidden="true" size={15} />
                      </Link>
                      <p className="mt-2 text-center text-[0.68rem] text-text-primary/50">Your bag and subtotal stay in sync as you browse.</p>
                    </>
                  ) : (
                    <div className="py-6 text-center">
                      <p className="font-heading text-lg">A little room for something lovely.</p>
                      <Link to="/menu" onClick={() => setCartOpen(false)} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4">
                        Browse the menu <ArrowRight aria-hidden="true" size={15} />
                      </Link>
                    </div>
                  )}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
          <button
            type="button"
            onClick={() => { setMobileOpen((open) => !open); setCartOpen(false); }}
            className="grid size-11 place-items-center rounded-full border border-accent/20 text-accent xl:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            {mobileOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-accent/10 bg-background-primary xl:hidden"
            aria-label="Mobile navigation"
          >
            <div className="site-container grid grid-cols-2 gap-x-6 gap-y-1 py-4 sm:grid-cols-3">
              {navigation.map((link) => (
                <Link key={link.label} to={targetFor(link)} onClick={closeMenus} className="py-3 text-sm font-medium text-text-primary/75 hover:text-accent">
                  {link.label}
                </Link>
              ))}
              <Link to="/menu" onClick={closeMenus} className="py-3 text-sm font-semibold text-accent">Order now <span aria-hidden="true">→</span></Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
