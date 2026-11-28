import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Leaf, Timer, Wheat } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { bakeryValues } from '../data/bakeryStory.js';

const philosophy = [
  { icon: Timer, title: 'Let it rest', text: 'Our pastry doughs get long, cool rests so flavour can deepen and texture can find its way.' },
  { icon: Leaf, title: 'Keep it honest', text: 'Good butter, proper vanilla, thoughtful chocolate, and ingredients we would use at our own table.' },
  { icon: Heart, title: 'Finish by hand', text: 'A careful fold, a generous filling, a last look before it leaves the kitchen. The small things matter.' },
];

export default function AboutPage() {
  const reduceMotion = useReducedMotion();
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <section className="overflow-hidden border-b border-accent/10 bg-white/35 py-12 sm:py-16 lg:py-20">
          <div className="site-container grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <h1 className="max-w-xl font-heading text-heading-xl font-medium leading-[1.04] tracking-editorial text-text-primary">Good baking makes room for <em className="font-normal text-accent">good things.</em></h1>
              <p className="mt-6 max-w-lg text-body-lg leading-relaxed text-text-primary/70">Morrow began with a loaf on a family table and a simple thought: the things we share around a table matter.</p>
            </Reveal>
            <Reveal delay={0.08} className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-card bg-background-secondary shadow-photo sm:rounded-[1.75rem]">
                <video src="/media/story-dough.mp4" aria-label="A baker's hands folding dough on a flour-dusted workbench" autoPlay={!reduceMotion} loop muted playsInline fetchPriority="high" className="h-full w-full object-cover" />
              </div>
              <div className="absolute -bottom-5 -right-3 w-32 overflow-hidden rounded-card shadow-card sm:w-40">
                <img src="/chocolate-slice.webp" alt="A slice of layered chocolate cake with ganache and chocolate shards" loading="lazy" className="aspect-square w-full object-cover object-bottom" />
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-space relative isolate overflow-hidden">
          <img src="/bakery-shop.webp" alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover object-[center_62%]" />
          <div className="site-container">
            <div className="grid gap-10 rounded-card border border-white/40 bg-white/30 p-8 shadow-card backdrop-blur-md sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:p-12">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Our story</p>
                <h2 className="mt-3 font-heading text-heading-lg font-medium leading-tight text-text-primary">A little bakery, built around a table.</h2>
              </Reveal>
              <Reveal delay={0.06} className="space-y-5 text-base leading-relaxed text-text-primary/70">
                <p>We started Morrow in a small Uyo kitchen with flour on the counter, music in the background, and more enthusiasm than equipment. The first batches were shared with neighbours; the first celebration cake was for a friend who needed a reason to gather everyone together.</p>
                <p>That feeling stayed with us. We bake for everyday pauses and once-in-a-lifetime tables: slow-made loaves, flaky morning pastries, and cakes that feel like they belong to the person being celebrated.</p>
                <p>Today, every batch is still made in small runs by a close-knit team. We work carefully, listen closely, and send each order out hoping it becomes part of a story worth keeping.</p>
                <Link to="/menu" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent underline underline-offset-4 hover:text-text-primary">Find your kind of lovely <ArrowRight aria-hidden="true" size={15} /></Link>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section-space bg-white/50">
          <div className="site-container">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
              <h2 className="mt-4 font-heading text-heading-lg font-medium text-text-primary">What we believe</h2>
              <p className="mt-10 text-base leading-relaxed text-text-primary/65 sm:mt-12">Our mission is to make thoughtful, generous baking that brings people closer and gives ordinary days a little occasion.</p>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-3">
              {bakeryValues.map((value, index) => (
                <Reveal key={value.number} delay={index * 0.06}>
                  <article className="h-full rounded-card border border-accent/10 bg-background-primary p-6 sm:p-7">
                    <p className="font-heading text-3xl italic text-accent-secondary">{value.number}</p>
                    <h3 className="mt-5 font-heading text-2xl font-medium text-text-primary">{value.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-primary/65">{value.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section-space">
          <div className="site-container grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal className="relative">
              <div className="aspect-[4/3] overflow-hidden rounded-card bg-background-secondary shadow-photo sm:rounded-[1.75rem]">
                <video src="/media/croissant-plate.mp4" aria-label="Fresh croissants resting on a ceramic plate" autoPlay={!reduceMotion} loop muted playsInline preload="lazy" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-heading text-heading-lg font-medium leading-tight text-text-primary">Our baking philosophy</h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-text-primary/65">We do not rush a good thing. Our process is simple: start with ingredients worth using, respect the quiet work of time, and finish every bake with care.</p>
              <div className="mt-7 space-y-5">
                {philosophy.map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><Icon aria-hidden="true" size={19} strokeWidth={1.6} /></span>
                    <div><h3 className="font-heading text-xl font-medium text-text-primary">{title}</h3><p className="mt-1 text-sm leading-relaxed text-text-primary/65">{text}</p></div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
