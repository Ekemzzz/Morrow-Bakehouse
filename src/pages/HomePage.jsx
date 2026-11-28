import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Check, Heart, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import CategoryCard from '../components/CategoryCard.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import TestimonialCard from '../components/TestimonialCard.jsx';
import { categories, products, testimonials } from '../data/homepage.js';

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const [newsletterMessage, setNewsletterMessage] = useState('');

  function handleNewsletterSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const email = new FormData(form).get('email');
    setNewsletterMessage(`Thank you${email ? `, ${email}` : ''}. Newsletter sign-up will be connected in a later phase.`);
    form.reset();
  }

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <section id="home" className="relative isolate overflow-hidden">
          <div className="relative min-h-[34rem] sm:min-h-[40rem] lg:min-h-[44rem]">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1, ease: [0.2, 0.7, 0.25, 1] }}
              className="absolute inset-0"
              aria-hidden="true"
            >
              <video
                src="/media/hero-bakery.mp4"
                poster="/cakes-category.webp"
                autoPlay={!reduceMotion}
                loop
                muted
                playsInline
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 bg-text-primary/30" />
              <span className="absolute inset-0 bg-gradient-to-b from-text-primary/45 via-transparent to-text-primary/45" />
            </motion.div>

            <div className="site-container relative z-10 flex min-h-[34rem] items-center py-20 sm:min-h-[40rem] sm:py-24 lg:min-h-[44rem]">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.2, 0.7, 0.25, 1] }}
                className="mx-auto max-w-xl text-center"
              >
                <h1 className="mx-auto max-w-[12ch] font-heading text-heading-xl font-medium leading-[1.03] tracking-editorial text-white">
                  A little sweetness, <em className="font-normal text-accent-secondary">made to stay.</em>
                </h1>
                <p className="mx-auto mt-6 max-w-md text-body-lg leading-relaxed text-white/75">
                  Thoughtful cakes, flaky pastries, and little treats for everyday pauses and once-in-a-lifetime tables
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <a href="/menu" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white shadow-sm transition-[background-color,transform] duration-standard hover:-translate-y-0.5 hover:bg-accent-secondary">
                    Explore Our Menu <ArrowRight aria-hidden="true" size={16} />
                  </a>
                  <a href="#gallery" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-pill border border-white/40 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20">
                    Order Now <ArrowDownRight aria-hidden="true" size={16} />
                  </a>
                </div>
                <div className="mt-9 flex flex-col items-center justify-center gap-3 text-xs font-medium tracking-wide text-white/70">
                  <span className="flex -space-x-2" aria-hidden="true">
                    <span className="grid size-8 place-items-center rounded-full border-2 border-white/25 bg-white/15 text-white"><Heart size={13} /></span>
                    <span className="grid size-8 place-items-center rounded-full border-2 border-white/25 bg-accent/40 text-white"><WheatMark /></span>
                    <span className="grid size-8 place-items-center rounded-full border-2 border-white/25 bg-accent-secondary/40 text-white"><Sparkles size={13} /></span>
                  </span>
                  <span>Handmade each morning, shared all day.</span>
                </div>
              </motion.div>
            </div>

            <img
              src="/akwa-ibom-map.png"
              alt="Map of Akwa Ibom State, Nigeria, with Uyo highlighted"
              loading="lazy"
              className="absolute bottom-16 right-6 z-10 hidden size-24 overflow-hidden rounded-card border border-white/25 bg-background-primary shadow-card sm:bottom-20 sm:right-10 sm:block sm:size-28"
            />
          </div>
        </section>

        <section id="menu" className="section-space bg-white/45">
          <div className="site-container">
            <Reveal>
              <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
                <div className="min-w-0 flex-1">
                  <SectionHeading title="Find your kind of lovely." description="Something to share around the table, grab on the go, or enjoy just because." className="lg:max-w-3xl" />
                </div>
                <a href="#gallery" className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-text-primary">See the favourites <ArrowRight aria-hidden="true" size={15} /></a>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
              {categories.map((category, index) => (
                <Reveal key={category.name} delay={index * 0.045} className={index === categories.length - 1 && categories.length % 2 === 1 ? 'col-span-2 sm:col-span-1' : ''}>
                  <CategoryCard category={category} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="section-space">
          <div className="site-container">
            <Reveal>
              <div className="mb-9 flex flex-col justify-between gap-5 sm:mb-12 sm:flex-row sm:items-end">
                <SectionHeading title="The ones you come back for." description="A few Morrow favourites, baked in small batches and ready for your table." />
                <a href="/menu" className="inline-flex shrink-0 items-center gap-2 pb-1 text-sm font-semibold text-accent transition-colors hover:text-text-primary">View all categories <ArrowUpRight aria-hidden="true" size={16} /></a>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {products.map((product, index) => (
                <Reveal key={product.id} delay={index * 0.08}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section-space overflow-hidden bg-background-secondary/60">
          <div className="site-container grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <Reveal className="order-2 lg:order-1">
              <div className="relative mx-auto max-w-xl">
                <div className="aspect-[4/5] overflow-hidden rounded-card bg-background-secondary shadow-photo sm:rounded-[2rem]">
                  <video
                    src="/media/story-dough.mp4"
                    aria-label="A baker's hands folding dough on a flour-dusted workbench"
                    autoPlay={!reduceMotion}
                    loop
                    muted
                    playsInline
                    preload="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 -right-3 w-32 overflow-hidden rounded-card shadow-card sm:-right-6 sm:w-40">
                  <img src="/chocolate-slice.webp" alt="A slice of layered chocolate cake with ganache and chocolate shards" loading="lazy" className="aspect-square w-full object-cover object-bottom" />
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="order-1 lg:order-2">
              <div className="max-w-xl py-4 lg:py-0">
                <h2 className="font-heading text-heading-lg font-medium leading-tight tracking-editorial text-text-primary">Good baking makes an ordinary day feel like <em className="text-accent">something.</em></h2>
                <p className="mt-5 text-base leading-relaxed text-text-primary/70">Morrow began with a simple thought: the things we share around a table matter. So we work slowly, use ingredients we believe in, and bake the kind of treats that make you pause before the first bite.</p>
                <p className="mt-4 text-base leading-relaxed text-text-primary/70">From our first loaf to your favourite celebration cake, every batch is made by hand in our Uyo kitchen.</p>
                <a href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent underline underline-offset-4 transition-colors hover:text-text-primary">More about our story <ArrowRight aria-hidden="true" size={16} /></a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="special-orders" className="section-space">
          <div className="site-container">
            <Reveal>
              <div className="relative overflow-hidden rounded-[1.75rem] bg-accent px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-16 lg:py-16">
                <div className="pointer-events-none absolute -right-16 -top-24 size-72 rounded-full border border-white/10 sm:size-96" aria-hidden="true" />
                <div className="pointer-events-none absolute -right-2 top-10 size-44 rounded-full border border-white/10 sm:right-16 sm:top-12 sm:size-60" aria-hidden="true" />
                <div className="relative z-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]">
                  <div className="max-w-2xl">
                    <h2 className="font-heading text-heading-lg font-medium leading-tight tracking-editorial">A cake with your story<br className="hidden sm:block" /> written all over it.</h2>
                    <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">Birthdays, weddings, new beginnings, or a table full of friends. Tell us what you are celebrating and we will make something lovely for it.</p>
                  </div>
                  <a href="mailto:hello@morrowbakehouse.example?subject=Custom%20order%20enquiry" className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-pill bg-background-primary px-6 text-sm font-semibold text-accent transition-colors hover:bg-white lg:self-end">
                    Order Now <ArrowUpRight aria-hidden="true" size={17} />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-space bg-white/45">
          <div className="site-container">
            <Reveal>
              <div className="mb-9 sm:mb-12">
                <SectionHeading align="center" title="A little note from our table." description="The best part of baking is hearing where it ends up." />
              </div>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-3 md:gap-5">
              {testimonials.map((testimonial, index) => (
                <Reveal key={testimonial.name} delay={index * 0.07}>
                  <TestimonialCard testimonial={testimonial} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-container">
            <Reveal>
              <div className="grid gap-8 overflow-hidden rounded-[1.75rem] bg-background-secondary px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-14">
                <div className="max-w-lg">
                  <h2 className="font-heading text-heading-lg font-medium leading-tight tracking-editorial text-text-primary">Notes from the oven.</h2>
                  <p className="mt-3 text-base leading-relaxed text-text-primary/70">Seasonal bakes, first tastes, and the occasional excuse to put the kettle on.</p>
                </div>
                <form onSubmit={handleNewsletterSubmit} className="w-full" aria-label="Newsletter sign-up">
                  <label htmlFor="newsletter-email" className="mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-text-primary/65">Your email address</label>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder="Enter your email" className="min-h-12 min-w-0 flex-1 rounded-pill border border-accent/20 bg-white px-5 text-sm text-text-primary placeholder:text-text-primary/40 focus-visible:outline-offset-2" />
                    <button type="submit" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary">Count me in <ArrowRight aria-hidden="true" size={16} /></button>
                  </div>
                  {newsletterMessage ? <p role="status" className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-accent"><Check aria-hidden="true" className="mt-0.5 shrink-0" size={14} />{newsletterMessage}</p> : null}
                </form>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function WheatMark() {
  return <span className="font-heading text-sm" aria-hidden="true">M</span>;
}
