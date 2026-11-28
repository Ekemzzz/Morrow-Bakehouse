import { useState } from 'react';
import { ArrowRight, Camera, Clock3, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';

const address = 'Uyo, Akwa Ibom State, Nigeria';
const phone = '+234 800 000 0000';
const phoneDigits = '2348000000000';
const email = 'hello@morrowbakehouse.example';

export default function ContactPage() {
  const [formMessage, setFormMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = new FormData(form).get('name');
    setFormMessage(`Thank you, ${name}. This demo form is not connected yet; please contact us directly by phone or WhatsApp.`);
    form.reset();
  }

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <section className="border-b border-accent/10 bg-white/35 py-12 sm:py-16 lg:py-20">
          <div className="site-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <Reveal>
              <h1 className="max-w-3xl font-heading text-heading-xl font-medium leading-[1.04] tracking-editorial text-text-primary">Tell us what you are <em className="font-normal text-accent">gathering for.</em></h1>
              <p className="mt-5 max-w-2xl text-body-lg leading-relaxed text-text-primary/70">Planning a celebration, choosing a box to share, or curious about today’s fresh bake? We would love to hear from you.</p>
            </Reveal>
            <a href={`https://wa.me/${phoneDigits}`} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary lg:mb-1">
              <MessageCircle aria-hidden="true" size={17} /> Chat on WhatsApp
            </a>
          </div>
        </section>

        <section className="site-container grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <h2 className="mt-3 font-heading text-heading-md font-medium text-text-primary">We are just around the corner.</h2>
            <div className="mt-7 space-y-6">
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><MapPin aria-hidden="true" size={19} /></span>
                <div><h3 className="font-semibold text-text-primary">Find the bakery</h3><p className="mt-1 text-sm leading-relaxed text-text-primary/65">{address}</p><a href={`https://maps.google.com/?q=${encodeURIComponent(address)}`} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent underline underline-offset-4">Get directions <ArrowRight aria-hidden="true" size={13} /></a></div>
              </div>
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><Phone aria-hidden="true" size={18} /></span>
                <div><h3 className="font-semibold text-text-primary">Call or write</h3><a href="tel:+2348000000000" className="mt-1 block text-sm text-text-primary/65 hover:text-accent">{phone}</a><a href={`mailto:${email}`} className="mt-1 block text-sm text-text-primary/65 hover:text-accent">{email}</a></div>
              </div>
              <div className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-background-secondary text-accent"><Clock3 aria-hidden="true" size={18} /></span>
                <div><h3 className="font-semibold text-text-primary">When the oven is on</h3><dl className="mt-2 space-y-1.5 text-sm text-text-primary/65"><div className="flex gap-7"><dt className="w-20">Mon – Sat</dt><dd>8:00 am – 7:00 pm</dd></div><div className="flex gap-7"><dt className="w-20">Sunday</dt><dd>9:00 am – 3:00 pm</dd></div></dl></div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <a href="https://www.instagram.com/morrowbakehouse/" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-accent/15 bg-white px-4 text-sm text-accent transition-colors hover:bg-background-secondary"><Camera aria-hidden="true" size={16} /> Instagram</a>
                <a href="https://www.tiktok.com/@morrowbakehouse" target="_blank" rel="noreferrer" className="inline-flex min-h-10 items-center gap-2 rounded-pill border border-accent/15 bg-white px-4 text-sm text-accent transition-colors hover:bg-background-secondary"><span aria-hidden="true" className="font-semibold">♪</span> TikTok</a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={handleSubmit} className="rounded-card border border-accent/10 bg-white p-5 shadow-card sm:p-8" aria-label="Contact form">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Send us a note</p>
              <h2 className="mt-2 font-heading text-2xl font-medium text-text-primary">What can we bake for you?</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-text-primary/65">Your name</span><input name="name" type="text" autoComplete="name" required className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 text-sm outline-none transition-colors focus:border-accent/50" placeholder="Enter your name" /></label>
                <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-text-primary/65">Email address</span><input name="email" type="email" autoComplete="email" required className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 text-sm outline-none transition-colors focus:border-accent/50" placeholder="Enter your email" /></label>
              </div>
              <label className="mt-4 block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-text-primary/65">What are you planning?</span><select name="enquiry" defaultValue="" required className="min-h-12 w-full rounded-xl border border-accent/15 bg-background-primary/45 px-4 text-sm text-text-primary outline-none transition-colors focus:border-accent/50"><option value="" disabled>Select an option</option><option>Cakes and celebration orders</option><option>Pastries, cookies and desserts</option><option>Small chops and gift boxes</option></select></label>
              <label className="mt-4 block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.1em] text-text-primary/65">Your message</span><textarea name="message" required rows="5" className="w-full resize-y rounded-xl border border-accent/15 bg-background-primary/45 px-4 py-3 text-sm outline-none transition-colors focus:border-accent/50" placeholder="Tell us a little about it…" /></label>
              <button type="submit" className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white transition-colors hover:bg-text-primary sm:w-auto"><Send aria-hidden="true" size={15} /> Send your note</button>
              {formMessage ? <p role="status" className="mt-4 rounded-xl bg-background-secondary/70 p-3 text-sm leading-relaxed text-accent">{formMessage}</p> : null}
            </form>
          </Reveal>
        </section>

        <section className="site-container pb-16 sm:pb-24">
          <Reveal>
            <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Find your way to us</p><h2 className="mt-2 font-heading text-heading-md font-medium text-text-primary">A little corner of Uyo.</h2></div>
              <p className="text-sm text-text-primary/55">{address}</p>
            </div>
            <div className="overflow-hidden rounded-card border border-accent/10 bg-background-secondary shadow-photo">
              <iframe title={`Map showing ${address}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=13&output=embed`} className="h-[300px] w-full border-0 sm:h-[380px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
