import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Minus, Plus, ShieldCheck, Star } from 'lucide-react';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/homepage.js';
import { getProductDetails } from '../data/productDetails.js';
import { getMenuProductById, getMenuProducts } from '../services/menuCatalog.js';
import { isUnavailableProduct } from '../utils/cart.js';

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [catalogue, setCatalogue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariationId, setSelectedVariationId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setProduct(null);
    setSelectedImage(0);
    setSelectedVariationId('');
    setQuantity(1);
    setAdded(false);

    Promise.all([getMenuProductById(productId), getMenuProducts()])
      .then(([foundProduct, allProducts]) => {
        if (cancelled) return;
        setProduct(foundProduct);
        setCatalogue(allProducts);
      })
      .catch(() => {
        if (cancelled) return;
        setProduct(null);
        setCatalogue([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [productId]);

  const details = getProductDetails(productId);
  const gallery = useMemo(() => {
    if (!product) return [];
    const suppliedGallery = Array.isArray(product.gallery) ? product.gallery : [];
    const images = suppliedGallery.length ? suppliedGallery : [{ src: product.image, alt: product.imageAlt }];
    return images.map((image) => (typeof image === 'string' ? { src: image, alt: product.imageAlt } : image));
  }, [product]);

  const variations = details?.variations ?? [];
  const selectedVariation = variations.find((variation) => variation.id === selectedVariationId) ?? variations[0] ?? null;
  const displayedPrice = product ? product.price + (selectedVariation?.price ?? 0) : 0;
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    const sameCategory = catalogue.filter((item) => item.id !== product.id && item.category === product.category);
    const otherCategories = catalogue.filter((item) => item.id !== product.id && item.category !== product.category);
    return [...sameCategory, ...otherCategories].slice(0, 3);
  }, [catalogue, product]);

  useEffect(() => {
    if (!product) return undefined;
    const originalTitle = document.title;
    document.title = `${product.name} | Morrow Bakehouse`;
    return () => {
      document.title = originalTitle;
    };
  }, [product]);

  function handleAddToBag() {
    if (!product || isUnavailableProduct(product)) return;
    const variationLabel = selectedVariation?.label;
    const cartProduct = {
      ...product,
      name: variationLabel ? `${product.name} — ${variationLabel}` : product.name,
      price: displayedPrice,
      cartLineId: selectedVariation ? `${product.id}:${selectedVariation.id}` : product.id,
      selectedVariation: variationLabel ?? null,
    };
    if (!addItem(cartProduct, quantity)) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  }

  if (loading) {
    return (
      <>
        <AnnouncementBar />
        <SiteHeader />
        <main className="site-container min-h-[60vh] py-12 sm:py-16" aria-label="Loading product details" role="status">
          <div className="grid animate-pulse gap-10 lg:grid-cols-2">
            <div className="aspect-[4/5] rounded-card bg-background-secondary" />
            <div className="space-y-5 py-5">
              <div className="h-4 w-1/4 rounded bg-background-secondary" />
              <div className="h-10 w-3/4 rounded bg-background-secondary" />
              <div className="h-5 w-1/3 rounded bg-background-secondary" />
              <div className="h-24 rounded bg-background-secondary" />
              <div className="h-12 rounded-pill bg-background-secondary" />
            </div>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <AnnouncementBar />
        <SiteHeader />
        <main className="site-container grid min-h-[60vh] place-items-center py-16 text-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">A little detour</p>
            <h1 className="mt-3 font-heading text-heading-lg text-text-primary">We could not find that bake.</h1>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-primary/65">It may have left the counter for the day. Have a look at the rest of our menu.</p>
            <Link to="/menu" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary">
              <ArrowLeft aria-hidden="true" size={16} /> Back to the menu
            </Link>
          </div>
        </main>
        <SiteFooter />
      </>
    );
  }

  const soldOut = isUnavailableProduct(product);
  const currentImage = gallery[Math.min(selectedImage, Math.max(gallery.length - 1, 0))];

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <div className="site-container pt-5 sm:pt-7">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-text-primary/55 sm:text-sm">
            <Link to="/" className="transition-colors hover:text-accent">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/menu" className="transition-colors hover:text-accent">Menu</Link>
            <span aria-hidden="true">/</span>
            <Link to={`/menu?category=${encodeURIComponent(product.category)}`} className="transition-colors hover:text-accent">{product.category}</Link>
            <span aria-hidden="true">/</span>
            <span className="max-w-[12rem] truncate text-text-primary/80" aria-current="page">{product.name}</span>
          </nav>
        </div>

        <section className="site-container grid gap-8 pb-14 pt-7 sm:gap-12 sm:pb-20 sm:pt-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-16">
          <Reveal className="min-w-0">
            <div className="overflow-hidden rounded-card border border-accent/10 bg-white shadow-photo sm:rounded-[1.75rem]">
              <div className="relative aspect-[4/5] overflow-hidden bg-background-secondary">
                <img src={currentImage?.src} alt={currentImage?.alt || product.imageAlt} className="h-full w-full object-cover object-top" fetchPriority="high" />
                <span className="absolute left-4 top-4 rounded-pill bg-background-primary/90 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-accent backdrop-blur-sm sm:left-5 sm:top-5">
                  {product.category}
                </span>
              </div>
              {gallery.length > 1 ? (
                <div className="flex gap-3 overflow-x-auto p-3 sm:gap-4 sm:p-4" aria-label="Product photo gallery">
                  {gallery.map((image, index) => (
                    <button
                      key={`${image.src}-${index}`}
                      type="button"
                      onClick={() => setSelectedImage(index)}
                      aria-label={`View product photo ${index + 1}`}
                      aria-pressed={selectedImage === index}
                      className={`size-20 shrink-0 overflow-hidden rounded-xl border-2 transition-colors sm:size-24 ${selectedImage === index ? 'border-accent' : 'border-transparent opacity-75 hover:opacity-100'}`}
                    >
                      <img src={image.src} alt="" className="h-full w-full object-cover" loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : (
                <p className="px-4 py-3 text-center text-xs text-text-primary/45 sm:px-5">A closer look at this small-batch favourite.</p>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:sticky lg:top-28">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{product.category}</span>
              <span className="h-1 w-1 rounded-full bg-accent-secondary" aria-hidden="true" />
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${soldOut ? 'text-text-primary/50' : 'text-accent'}`}>
                <span className={`size-1.5 rounded-full ${soldOut ? 'bg-text-primary/35' : product.availability === 'Pre-order' ? 'bg-accent-secondary' : 'bg-emerald-700'}`} aria-hidden="true" />
                {product.availability}
              </span>
            </div>
            <h1 className="mt-4 font-heading text-heading-lg font-medium leading-tight tracking-editorial text-text-primary">{product.name}</h1>
            <p className="mt-4 text-2xl font-semibold tracking-tight text-accent">{formatPrice(displayedPrice)}</p>

            <div className="mt-5 flex items-center gap-2" aria-label={`${details?.reviews?.[0]?.rating ?? 5} out of 5 stars from ${details?.reviews?.length ?? 0} reviews`}>
              <span className="flex items-center gap-0.5 text-accent" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={15} fill="currentColor" strokeWidth={1.2} />)}</span>
              <a href="#reviews" className="text-sm text-text-primary/60 underline underline-offset-4 hover:text-accent">{details?.reviews?.length ?? 0} customer notes</a>
            </div>

            <p className="mt-6 text-base leading-relaxed text-text-primary/70">{details?.description ?? product.description}</p>
            {details?.notes ? <p className="mt-4 rounded-xl bg-background-secondary/70 px-4 py-3 text-sm leading-relaxed text-text-primary/70">{details.notes}</p> : null}

            {variations.length ? (
              <fieldset className="mt-7 border-0 p-0">
                <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-primary/65">Choose your size or box</legend>
                <div className="relative">
                  <select
                    value={selectedVariation?.id ?? ''}
                    onChange={(event) => setSelectedVariationId(event.target.value)}
                    className="min-h-12 w-full appearance-none rounded-xl border border-accent/20 bg-white px-4 pr-11 text-sm text-text-primary outline-none transition-colors focus:border-accent/60"
                    aria-label={`Choose a size or variation for ${product.name}`}
                  >
                    {variations.map((variation) => (
                      <option key={variation.id} value={variation.id}>{variation.label}{variation.price ? ` · +${formatPrice(variation.price)}` : ''}</option>
                    ))}
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-accent/70" size={17} />
                </div>
              </fieldset>
            ) : null}

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-end">
              <div>
                <label htmlFor="product-quantity" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-text-primary/65">Quantity</label>
                <div className="flex min-h-12 w-fit items-center rounded-pill border border-accent/20 bg-white">
                  <button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1} className="grid size-12 place-items-center rounded-full text-accent transition-colors hover:bg-background-secondary disabled:cursor-not-allowed disabled:opacity-40" aria-label="Decrease quantity">
                    <Minus aria-hidden="true" size={16} />
                  </button>
                  <input id="product-quantity" type="number" inputMode="numeric" min="1" max="99" value={quantity} onChange={(event) => setQuantity(Math.min(99, Math.max(1, Number(event.target.value) || 1)))} className="w-12 border-0 bg-transparent text-center text-sm font-semibold text-text-primary outline-none" aria-label="Product quantity" />
                  <button type="button" onClick={() => setQuantity((value) => Math.min(99, value + 1))} disabled={quantity >= 99} className="grid size-12 place-items-center rounded-full text-accent transition-colors hover:bg-background-secondary disabled:cursor-not-allowed disabled:opacity-40" aria-label="Increase quantity">
                    <Plus aria-hidden="true" size={16} />
                  </button>
                </div>
              </div>
              <button
                type="button"
                onClick={handleAddToBag}
                disabled={soldOut}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white shadow-sm transition-[background-color,transform] duration-standard hover:-translate-y-0.5 hover:bg-text-primary focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:bg-text-primary/35 disabled:hover:translate-y-0"
                aria-live="polite"
              >
                {added ? <Check aria-hidden="true" size={17} /> : <Plus aria-hidden="true" size={17} />}
                {soldOut ? 'Currently unavailable' : added ? 'Added to your bag' : 'Add to bag'}
              </button>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-text-primary/55"><ShieldCheck aria-hidden="true" className="text-accent/75" size={15} />Every order is prepared with care in our Uyo kitchen.</p>
          </Reveal>
        </section>

        {details?.reviews?.length ? (
          <section id="reviews" className="scroll-mt-28 bg-white/50 py-14 sm:py-20">
            <div className="site-container">
              <Reveal>
                <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Notes from the table</p>
                    <h2 className="mt-2 font-heading text-heading-md font-medium text-text-primary">A few kind words.</h2>
                  </div>
                  <p className="flex items-center gap-2 text-sm text-text-primary/60"><Star aria-hidden="true" className="text-accent" fill="currentColor" size={16} /> Sample customer reviews</p>
                </div>
              </Reveal>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {details.reviews.map((review) => (
                  <Reveal key={`${review.name}-${review.date}`}>
                    <article className="h-full rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-6">
                      <div className="flex items-center gap-0.5 text-accent" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }, (_, index) => <Star key={index} aria-hidden="true" size={14} fill={index < review.rating ? 'currentColor' : 'none'} strokeWidth={1.4} />)}
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-medium text-text-primary">{review.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-text-primary/65">“{review.comment}”</p>
                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-accent/10 pt-4 text-xs">
                        <span className="font-semibold text-text-primary/80">{review.name}</span>
                        <span className="text-text-primary/45">{review.date}</span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
              <p className="mt-5 text-center text-xs text-text-primary/45">Reviews are sample content for this preview.</p>
            </div>
          </section>
        ) : null}

        {relatedProducts.length ? (
          <section className="site-container section-space">
            <Reveal>
              <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">A little more to love</p>
                  <h2 className="mt-2 font-heading text-heading-md font-medium text-text-primary">You might also like.</h2>
                </div>
                <Link to={`/menu?category=${encodeURIComponent(product.category)}`} className="inline-flex items-center gap-2 self-start text-sm font-semibold text-accent underline underline-offset-4 hover:text-text-primary sm:self-auto">
                  More from the menu <ArrowRight aria-hidden="true" size={15} />
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <Reveal key={relatedProduct.id} delay={index * 0.06} className="h-full">
                  <ProductCard product={relatedProduct} />
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
