import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { categories, formatPrice } from '../data/homepage.js';
import { getMenuProducts } from '../services/menuCatalog.js';

const ALL_CATEGORIES = 'all';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedCategory = searchParams.get('category');
  const validRequestedCategory = categories.some((category) => category.name === requestedCategory);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(() => (validRequestedCategory ? requestedCategory : ALL_CATEGORIES));
  const [minimumPrice, setMinimumPrice] = useState('');
  const [maximumPrice, setMaximumPrice] = useState('');
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadError(false);

    getMenuProducts()
      .then((catalogue) => {
        if (!cancelled) setProducts(Array.isArray(catalogue) ? catalogue : []);
      })
      .catch(() => {
        if (!cancelled) setLoadError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  useEffect(() => {
    setActiveCategory(validRequestedCategory ? requestedCategory : ALL_CATEGORIES);
  }, [requestedCategory, validRequestedCategory]);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Menu | Morrow Bakehouse';
    return () => {
      document.title = originalTitle;
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = { all: products.length };
    for (const product of products) {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    }
    return counts;
  }, [products]);

  const isPriceRangeInvalid = minimumPrice !== '' && maximumPrice !== '' && Number(minimumPrice) > Number(maximumPrice);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('en-NG');
    const min = minimumPrice === '' ? null : Number(minimumPrice);
    const max = maximumPrice === '' ? null : Number(maximumPrice);

    const matchingProducts = products.filter((product) => {
      const matchesCategory = activeCategory === ALL_CATEGORIES || product.category === activeCategory;
      const searchableText = `${product.name} ${product.description} ${product.category}`.toLocaleLowerCase('en-NG');
      const matchesSearch = !query || searchableText.includes(query);
      const matchesMinimum = min === null || product.price >= min;
      const matchesMaximum = max === null || product.price <= max;
      return matchesCategory && matchesSearch && matchesMinimum && matchesMaximum;
    });

    return matchingProducts.sort((first, second) => {
      if (sortBy === 'price-ascending') return first.price - second.price;
      if (sortBy === 'price-descending') return second.price - first.price;
      return second.popularity - first.popularity;
    });
  }, [activeCategory, maximumPrice, minimumPrice, products, search, sortBy]);

  function handleCategoryChange(category) {
    setActiveCategory(category);
    const nextParams = new URLSearchParams(searchParams);
    if (category === ALL_CATEGORIES) nextParams.delete('category');
    else nextParams.set('category', category);
    setSearchParams(nextParams, { replace: true });
  }

  function resetFilters() {
    setSearch('');
    setMinimumPrice('');
    setMaximumPrice('');
    setSortBy('popular');
    setActiveCategory(ALL_CATEGORIES);
    setSearchParams({}, { replace: true });
  }

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main id="menu">
        <section className="relative overflow-hidden border-b border-accent/10 bg-white/35 py-12 sm:py-16 lg:py-20">
          <div className="site-container grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
            <div className="max-w-3xl">
              <h1 className="font-heading text-heading-xl font-medium leading-[1.04] tracking-editorial text-text-primary">
                A menu worth <em className="font-normal text-accent">lingering over.</em>
              </h1>
              <p className="mt-5 max-w-2xl text-body-lg leading-relaxed text-text-primary/70">
                Everything is made in small runs and sold while it is at its best, including pastry that flakes properly, cakes that reach parties whole, and small chops that rarely make it home.
              </p>
            </div>
          </div>
        </section>

        <section className="site-container pb-20 pt-8 sm:pb-28 sm:pt-12" aria-label="Bakery product catalogue">
          <div className="mb-6 flex flex-col gap-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="mt-1 font-heading text-heading-md font-medium text-text-primary">Find your next favourite.</h2>
              </div>
              <Link to="/#home" className="inline-flex items-center gap-2 self-start text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-text-primary sm:self-auto">
                Back to home <ArrowRight aria-hidden="true" size={15} />
              </Link>
            </div>
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onChange={handleCategoryChange}
              counts={categoryCounts}
            />
          </div>

          <div className="rounded-card border border-accent/10 bg-white/70 p-4 shadow-sm sm:p-5">
            <div className="grid gap-4 lg:grid-cols-[minmax(14rem,1.25fr)_minmax(15rem,1fr)_minmax(12rem,0.8fr)] lg:items-end">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Search the menu</span>
                <span className="flex min-h-12 items-center gap-2.5 rounded-pill border border-accent/15 bg-white px-4 focus-within:border-accent/50">
                  <Search aria-hidden="true" className="shrink-0 text-accent/65" size={17} />
                  <input
                    type="search"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Try cake or pastry"
                    className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-text-primary/40"
                    aria-label="Search products by name, description, or category"
                  />
                  {search ? (
                    <button type="button" onClick={() => setSearch('')} className="grid size-7 place-items-center rounded-full text-text-primary/55 hover:bg-background-secondary" aria-label="Clear product search">
                      <X aria-hidden="true" size={15} />
                    </button>
                  ) : null}
                </span>
              </label>

              <fieldset className="min-w-0 border-0 p-0">
                <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Price range</legend>
                <div className="grid grid-cols-2 gap-2">
                  <label className="relative">
                    <span className="sr-only">Minimum price in naira</span>
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-text-primary/50">₦</span>
                    <input
                      type="number"
                      min="0"
                      step="500"
                      value={minimumPrice}
                      onChange={(event) => setMinimumPrice(event.target.value)}
                      placeholder="Min price"
                      className="min-h-12 w-full rounded-pill border border-accent/15 bg-white pl-8 pr-3 text-sm outline-none transition-colors focus:border-accent/50"
                    />
                  </label>
                  <label className="relative">
                    <span className="sr-only">Maximum price in naira</span>
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-text-primary/50">₦</span>
                    <input
                      type="number"
                      min="0"
                      step="500"
                      value={maximumPrice}
                      onChange={(event) => setMaximumPrice(event.target.value)}
                      placeholder="Max price"
                      className="min-h-12 w-full rounded-pill border border-accent/15 bg-white pl-8 pr-3 text-sm outline-none transition-colors focus:border-accent/50"
                    />
                  </label>
                </div>
              </fieldset>

              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Sort by</span>
                <span className="relative block">
                  <select
                    value={sortBy}
                    onChange={(event) => setSortBy(event.target.value)}
                    className="min-h-12 w-full appearance-none rounded-pill border border-accent/15 bg-white pl-4 pr-10 text-sm text-text-primary outline-none transition-colors focus:border-accent/50"
                    aria-label="Sort products"
                  >
                    <option value="popular">Most popular</option>
                    <option value="price-ascending">Price: low to high</option>
                    <option value="price-descending">Price: high to low</option>
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-accent/70" size={16} />
                </span>
              </label>
            </div>
            {isPriceRangeInvalid ? <p className="mt-3 text-sm text-accent" role="alert">Choose a minimum price that is lower than your maximum.</p> : null}
          </div>

          <div className="mb-5 mt-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-primary/60" role="status" aria-live="polite">
              {loading ? 'Gathering today’s bakes…' : `${filteredProducts.length} ${filteredProducts.length === 1 ? 'bake' : 'bakes'} to choose from`}
            </p>
            {(search || activeCategory !== ALL_CATEGORIES || minimumPrice || maximumPrice || sortBy !== 'popular') ? (
              <button type="button" onClick={resetFilters} className="inline-flex min-h-9 items-center gap-2 rounded-pill px-3 text-xs font-semibold text-accent transition-colors hover:bg-background-secondary">
                <RotateCcw aria-hidden="true" size={14} /> Clear filters
              </button>
            ) : null}
          </div>

          {loading ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading bakery products">
              {Array.from({ length: 6 }, (_, index) => (
                <div key={index} className="overflow-hidden rounded-card border border-accent/10 bg-white shadow-sm" aria-hidden="true">
                  <div className="aspect-[4/5] animate-pulse bg-background-secondary" />
                  <div className="space-y-3 p-5 sm:p-6">
                    <div className="h-3 w-1/4 animate-pulse rounded bg-background-secondary" />
                    <div className="h-6 w-3/4 animate-pulse rounded bg-background-secondary" />
                    <div className="h-4 w-full animate-pulse rounded bg-background-secondary" />
                    <div className="h-11 w-full animate-pulse rounded-pill bg-background-secondary" />
                  </div>
                </div>
              ))}
            </div>
          ) : loadError ? (
            <div className="rounded-card border border-accent/15 bg-white px-6 py-12 text-center shadow-sm" role="alert">
              <AlertCircle aria-hidden="true" className="mx-auto text-accent" size={30} strokeWidth={1.5} />
              <h3 className="mt-4 font-heading text-2xl text-text-primary">The menu is taking a little pause.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-primary/65">We could not bring the bakes to the counter just now. Please try again in a moment.</p>
              <button type="button" onClick={() => setReloadKey((key) => key + 1)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-pill bg-accent px-5 text-sm font-semibold text-white transition-colors hover:bg-text-primary">
                Try again <RotateCcw aria-hidden="true" size={15} />
              </button>
            </div>
          ) : filteredProducts.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {filteredProducts.map((product, index) => (
                <Reveal key={product.id} delay={Math.min(index, 5) * 0.045} className="h-full">
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-dashed border-accent/20 bg-white/55 px-6 py-14 text-center">
              <SlidersHorizontal aria-hidden="true" className="mx-auto text-accent/75" size={28} strokeWidth={1.5} />
              <h3 className="mt-4 font-heading text-2xl text-text-primary">Nothing on the counter just yet.</h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-text-primary/65">
                {isPriceRangeInvalid ? 'Your minimum price is higher than your maximum. Adjust the range or clear your filters.' : 'Try another search or loosen a filter to find something lovely.'}
              </p>
              <button type="button" onClick={resetFilters} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-pill border border-accent/25 px-5 text-sm font-semibold text-accent transition-colors hover:bg-background-secondary">
                Clear filters <RotateCcw aria-hidden="true" size={14} />
              </button>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
