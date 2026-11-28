import { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, CalendarDays, Check, MapPin, ShoppingBag, Store, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import CheckoutOrderSummary from '../components/checkout/CheckoutOrderSummary.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../data/homepage.js';
import { createMockOrder } from '../services/orderService.js';
import { getCheckoutFieldError } from '../utils/checkoutValidation.js';

const MOCK_DELIVERY_FEE = 2500;

const initialCustomerDetails = {
  fullName: '',
  email: '',
  phone: '',
  fulfillment: 'delivery',
  preferredDate: '',
  deliveryAddress: '',
  additionalInstructions: '',
};

function getTodayDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function isCake(item) {
  return `${item.category ?? ''} ${item.name ?? ''}`.toLocaleLowerCase('en-NG').includes('cake');
}

function formatDate(dateString) {
  if (!dateString) return 'Not selected';
  return new Intl.DateTimeFormat('en-NG', { dateStyle: 'long' }).format(new Date(`${dateString}T00:00:00`));
}

function validateCheckoutInput(input) {
  input.setCustomValidity(getCheckoutFieldError(input.name, input.value));
}

function DetailRow({ label, children }) {
  return (
    <div className="grid gap-1 border-b border-accent/10 py-3 last:border-b-0 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-4">
      <dt className="text-xs font-semibold uppercase tracking-[0.11em] text-text-primary/50">{label}</dt>
      <dd className="min-w-0 text-sm leading-relaxed text-text-primary/80">{children}</dd>
    </div>
  );
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [customer, setCustomer] = useState(initialCustomerDetails);
  const [cakeInstructions, setCakeInstructions] = useState({});
  const [orderDraft, setOrderDraft] = useState(null);
  const [stage, setStage] = useState('details');
  const [mockOrder, setMockOrder] = useState(null);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const deliveryFee = customer.fulfillment === 'delivery' ? MOCK_DELIVERY_FEE : 0;
  const finalTotal = subtotal + deliveryFee;
  const cartFingerprint = JSON.stringify(items.map((item) => [item.cartLineId ?? item.id, item.name, item.price, item.quantity]));
  const previousCartFingerprint = useRef(cartFingerprint);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = 'Checkout | Morrow Bakehouse';
    return () => {
      document.title = originalTitle;
    };
  }, []);

  useEffect(() => {
    if (previousCartFingerprint.current === cartFingerprint) return;
    previousCartFingerprint.current = cartFingerprint;
    if (stage === 'review') {
      setOrderDraft(null);
      setStage('details');
    }
  }, [cartFingerprint, stage]);

  function updateCustomer(event) {
    const { name, value } = event.target;
    if (['fullName', 'phone', 'deliveryAddress'].includes(name)) validateCheckoutInput(event.target);
    setCustomer((current) => ({ ...current, [name]: value }));
  }

  function updateCakeInstructions(lineId, value) {
    setCakeInstructions((current) => ({ ...current, [lineId]: value }));
  }

  function makeOrderDraft() {
    return {
      customer: {
        fullName: customer.fullName.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
      },
      items: items.map((item) => {
        const lineId = String(item.cartLineId ?? item.id);
        return {
          productId: item.id,
          name: item.name,
          category: item.category ?? '',
          selectedVariation: item.selectedVariation ?? null,
          quantity: item.quantity,
          unitPrice: item.price,
          lineTotal: item.price * item.quantity,
          customCakeInstructions: isCake(item) ? (cakeInstructions[lineId] ?? '').trim() : null,
        };
      }),
      fulfillment: {
        method: customer.fulfillment,
        preferredDate: customer.preferredDate,
        deliveryAddress: customer.fulfillment === 'delivery' ? customer.deliveryAddress.trim() : null,
      },
      additionalInstructions: customer.additionalInstructions.trim(),
      pricing: {
        currency: 'NGN',
        subtotal,
        deliveryFee,
        total: finalTotal,
      },
    };
  }

  function handleReview(event) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const fieldName of ['fullName', 'phone', 'deliveryAddress']) {
      const input = form.elements.namedItem(fieldName);
      if (input) validateCheckoutInput(input);
    }
    if (!form.reportValidity()) return;
    setOrderDraft(makeOrderDraft());
    setSubmitError('');
    setStage('review');
  }

  async function handleConfirmOrder() {
    if (!orderDraft || isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const result = await createMockOrder(orderDraft);
      setMockOrder(result);
      setStage('complete');
      clearCart();
    } catch {
      setSubmitError('We could not prepare that preview just now. Please review your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  const summary = (
    <CheckoutOrderSummary
      items={items}
      subtotal={subtotal}
      deliveryFee={deliveryFee}
      finalTotal={finalTotal}
    />
  );

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main id="checkout" className="min-h-[55vh]">
        <section className="border-b border-accent/10 bg-white/35 py-10 sm:py-14">
          <div className="site-container">
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-text-primary/55 sm:text-sm">
              <Link to="/" className="transition-colors hover:text-accent">Home</Link>
              <span aria-hidden="true">/</span>
              <Link to="/cart" className="transition-colors hover:text-accent">Your bag</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="text-text-primary/80">Checkout</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">A little more about your order</p>
            <h1 className="mt-2 font-heading text-heading-xl font-medium leading-[1.04] tracking-editorial text-text-primary">Let’s make it <em className="font-normal text-accent">a lovely one.</em></h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/50" aria-label="Checkout progress">
              <span className={stage === 'details' ? 'text-accent' : ''}>01 Details</span>
              <span aria-hidden="true">/</span>
              <span className={stage === 'review' ? 'text-accent' : ''}>02 Review</span>
              {stage === 'complete' ? <><span aria-hidden="true">/</span><span className="text-accent">03 Confirmation</span></> : null}
            </div>
          </div>
        </section>

        <section className="site-container py-9 sm:py-12" aria-label="Checkout details">
          {stage === 'complete' && mockOrder ? (
            <Reveal className="mx-auto max-w-2xl rounded-card border border-accent/15 bg-white px-6 py-10 text-center shadow-card sm:px-10 sm:py-14">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-background-secondary text-accent">
                <Check aria-hidden="true" size={28} strokeWidth={1.7} />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Preview order prepared</p>
              <h2 className="mt-3 font-heading text-heading-lg font-medium text-text-primary">Thank you, {mockOrder.customerName}.</h2>
              <p className="mt-4 text-sm leading-relaxed text-text-primary/65">Your mock order reference is <span className="font-semibold text-text-primary">{mockOrder.reference}</span>.</p>
              <p className="mt-4 rounded-xl bg-background-secondary/65 px-4 py-3 text-sm leading-relaxed text-text-primary/70">This is a frontend preview only. No real order was sent, no payment was collected, and the details were not saved to Supabase.</p>
              <Link to="/menu" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary">
                Return to the menu <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </Reveal>
          ) : items.length === 0 ? (
            <Reveal className="mx-auto max-w-2xl rounded-card border border-dashed border-accent/20 bg-white/70 px-6 py-12 text-center shadow-sm sm:px-10 sm:py-16">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-background-secondary text-accent"><ShoppingBag aria-hidden="true" size={25} strokeWidth={1.5} /></span>
              <h2 className="mt-5 font-heading text-heading-md font-medium text-text-primary">Your bag is waiting for something lovely.</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-text-primary/65">Add a few favourites before continuing to checkout.</p>
              <Link to="/menu" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary">Explore the menu <ArrowRight aria-hidden="true" size={16} /></Link>
            </Reveal>
          ) : (
            <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:gap-10">
              <div className="min-w-0">
                {stage === 'details' ? (
                  <form onSubmit={handleReview} className="space-y-6">
                    <section className="rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="customer-details-title">
                      <div className="mb-5 flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><span className="font-heading text-lg">01</span></span>
                        <div><h2 id="customer-details-title" className="font-heading text-2xl font-medium text-text-primary">Who are we baking for?</h2><p className="mt-1 text-sm text-text-primary/60">We’ll use these details to coordinate your order.</p></div>
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block sm:col-span-2">
                          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Full name <span aria-hidden="true" className="text-accent">*</span></span>
                          <input name="fullName" value={customer.fullName} onChange={updateCustomer} required minLength={2} autoComplete="name" placeholder="Your full name" className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 text-sm outline-none transition-colors placeholder:text-text-primary/35 focus:border-accent/55" />
                        </label>
                        <label className="block">
                          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Email address <span aria-hidden="true" className="text-accent">*</span></span>
                          <input name="email" type="email" value={customer.email} onChange={updateCustomer} required autoComplete="email" placeholder="Enter your email" className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 text-sm outline-none transition-colors placeholder:text-text-primary/35 focus:border-accent/55" />
                        </label>
                        <label className="block">
                          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Phone number <span aria-hidden="true" className="text-accent">*</span></span>
                          <input name="phone" type="tel" value={customer.phone} onChange={updateCustomer} required minLength={7} maxLength={20} pattern="[+]?[0-9(). -]{7,20}" title="Enter a phone number using digits, spaces, or + ( ) - symbols." autoComplete="tel" placeholder="+234 800 000 0000" className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 text-sm outline-none transition-colors placeholder:text-text-primary/35 focus:border-accent/55" />
                        </label>
                      </div>
                    </section>

                    <section className="rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="fulfillment-title">
                      <div className="mb-5 flex items-start gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><span className="font-heading text-lg">02</span></span>
                        <div><h2 id="fulfillment-title" className="font-heading text-2xl font-medium text-text-primary">How shall it arrive?</h2><p className="mt-1 text-sm text-text-primary/60">Choose delivery or pick up from our Uyo kitchen.</p></div>
                      </div>
                      <fieldset className="border-0 p-0">
                        <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Delivery or pickup <span aria-hidden="true" className="text-accent">*</span></legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {[{ value: 'delivery', label: 'Local delivery', detail: `Mock fee ${formatPrice(MOCK_DELIVERY_FEE)}`, Icon: Truck }, { value: 'pickup', label: 'Pick up in person', detail: 'No delivery fee', Icon: Store }].map(({ value, label, detail, Icon }) => (
                            <label key={value} className={`flex min-h-20 cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${customer.fulfillment === value ? 'border-accent bg-background-secondary/55' : 'border-accent/15 hover:border-accent/35'}`}>
                              <input type="radio" name="fulfillment" value={value} checked={customer.fulfillment === value} onChange={updateCustomer} required className="accent-[var(--color-accent)]" />
                              <Icon aria-hidden="true" className="shrink-0 text-accent" size={19} />
                              <span className="min-w-0"><span className="block text-sm font-semibold text-text-primary">{label}</span><span className="mt-0.5 block text-xs text-text-primary/55">{detail}</span></span>
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <div className="mt-5 grid gap-4">
                        <label className="block">
                          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Preferred delivery or pickup date <span aria-hidden="true" className="text-accent">*</span></span>
                          <span className="relative block">
                            <CalendarDays aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-accent/70" size={17} />
                            <input name="preferredDate" type="date" value={customer.preferredDate} onChange={updateCustomer} min={getTodayDate()} required className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 pl-11 pr-4 text-sm text-text-primary outline-none transition-colors focus:border-accent/55" />
                          </span>
                        </label>
                        {customer.fulfillment === 'delivery' ? (
                          <label className="block">
                            <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Delivery address <span aria-hidden="true" className="text-accent">*</span></span>
                            <span className="relative block">
                              <MapPin aria-hidden="true" className="pointer-events-none absolute left-4 top-4 text-accent/70" size={17} />
                              <textarea name="deliveryAddress" value={customer.deliveryAddress} onChange={updateCustomer} required minLength={8} autoComplete="street-address" rows={3} placeholder="Street, area, city, and any helpful directions" className="w-full rounded-xl border border-accent/15 bg-background-primary/45 py-3 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-text-primary/35 focus:border-accent/55" />
                            </span>
                          </label>
                        ) : null}
                      </div>
                    </section>

                    {items.some(isCake) ? (
                      <section className="rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="cake-instructions-title">
                        <div className="mb-5 flex items-start gap-3">
                          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><span className="font-heading text-lg">03</span></span>
                          <div><h2 id="cake-instructions-title" className="font-heading text-2xl font-medium text-text-primary">A note for the cake maker</h2><p className="mt-1 text-sm text-text-primary/60">Share any custom details for the cakes in your bag.</p></div>
                        </div>
                        <div className="space-y-4">
                          {items.filter(isCake).map((item) => {
                            const lineId = String(item.cartLineId ?? item.id);
                            return (
                              <label key={lineId} className="block">
                                <span className="mb-2 block text-sm font-semibold text-text-primary">{item.name}</span>
                                <textarea value={cakeInstructions[lineId] ?? ''} onChange={(event) => updateCakeInstructions(lineId, event.target.value)} maxLength={500} rows={3} placeholder="Flavour, message, colours, or other details (optional)" className="w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 py-3 text-sm outline-none transition-colors placeholder:text-text-primary/35 focus:border-accent/55" />
                              </label>
                            );
                          })}
                        </div>
                      </section>
                    ) : null}

                    <section className="rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="additional-instructions-title">
                      <h2 id="additional-instructions-title" className="font-heading text-2xl font-medium text-text-primary">Anything else we should know?</h2>
                      <p className="mt-1 text-sm text-text-primary/60">Optional notes for the bakery team.</p>
                      <label className="mt-4 block">
                        <span className="sr-only">Additional instructions</span>
                        <textarea name="additionalInstructions" value={customer.additionalInstructions} onChange={updateCustomer} maxLength={1000} rows={4} placeholder="A helpful note about your order…" className="w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 py-3 text-sm outline-none transition-colors placeholder:text-text-primary/35 focus:border-accent/55" />
                      </label>
                    </section>

                    <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-text-primary focus-visible:outline-offset-4 sm:w-auto">
                      Review your order <ArrowRight aria-hidden="true" size={16} />
                    </button>
                  </form>
                ) : (
                  <div className="space-y-6">
                    <section className="rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="review-details-title">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">One last look</p><h2 id="review-details-title" className="mt-2 font-heading text-2xl font-medium text-text-primary">Please check your details.</h2></div>
                        <button type="button" onClick={() => setStage('details')} className="min-h-10 self-start rounded-pill border border-accent/20 px-4 text-xs font-semibold text-accent transition-colors hover:bg-background-secondary">Edit details</button>
                      </div>
                      <dl className="mt-5">
                        <DetailRow label="Customer">{orderDraft?.customer.fullName}<br />{orderDraft?.customer.email}<br />{orderDraft?.customer.phone}</DetailRow>
                        <DetailRow label="Fulfilment">{orderDraft?.fulfillment.method === 'delivery' ? 'Local delivery' : 'Pickup'} · {formatDate(orderDraft?.fulfillment.preferredDate)}</DetailRow>
                        {orderDraft?.fulfillment.method === 'delivery' ? <DetailRow label="Delivery address">{orderDraft.fulfillment.deliveryAddress}</DetailRow> : <DetailRow label="Pickup location">Morrow Bakehouse, Uyo, Akwa Ibom State</DetailRow>}
                        {orderDraft?.additionalInstructions ? <DetailRow label="Additional notes">{orderDraft.additionalInstructions}</DetailRow> : null}
                      </dl>
                    </section>

                    {orderDraft?.items.some((item) => item.customCakeInstructions) ? (
                      <section className="rounded-card border border-accent/10 bg-white p-5 shadow-sm sm:p-7" aria-labelledby="review-cake-title">
                        <h2 id="review-cake-title" className="font-heading text-xl font-medium text-text-primary">Cake instructions</h2>
                        <dl className="mt-3">
                          {orderDraft.items.filter((item) => item.customCakeInstructions).map((item) => <DetailRow key={`${item.productId}-${item.selectedVariation}`} label={item.name}>{item.customCakeInstructions}</DetailRow>)}
                        </dl>
                      </section>
                    ) : null}

                    {submitError ? <p className="rounded-xl border border-red-900/15 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">{submitError}</p> : null}
                    <p className="rounded-xl border border-accent/10 bg-background-secondary/55 px-4 py-3 text-xs leading-relaxed text-text-primary/65">This is a preview order. Confirming will not send a real order or collect payment; Supabase submission will be connected in a later phase.</p>
                    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <button type="button" onClick={() => setStage('details')} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-accent/20 px-5 text-sm font-semibold text-accent transition-colors hover:bg-background-secondary"><ArrowLeft aria-hidden="true" size={15} /> Back to details</button>
                      <button type="button" onClick={handleConfirmOrder} disabled={isSubmitting} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary disabled:cursor-wait disabled:opacity-65">
                        {isSubmitting ? 'Preparing preview…' : 'Confirm preview order'} <Check aria-hidden="true" size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <Reveal delay={0.06} className="lg:sticky lg:top-28">
                {summary}
                <p className="mt-3 flex items-start gap-2 px-1 text-xs leading-relaxed text-text-primary/50"><AlertCircle aria-hidden="true" className="mt-0.5 shrink-0 text-accent/70" size={14} />Delivery pricing is a mock estimate for this frontend preview.</p>
              </Reveal>
            </div>
          )}
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
