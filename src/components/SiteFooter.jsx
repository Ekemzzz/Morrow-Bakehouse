import { ArrowUpRight, Clock3, MapPin, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const footerLinks = [
  { label: 'Home', href: '/', homeHref: '#home' },
  { label: 'Our story', href: '/about', homeHref: '/about' },
  { label: 'Menu', href: '/menu', homeHref: '/menu' },
  { label: 'Gallery', href: '/gallery', homeHref: '/gallery' },
  { label: 'Contact', href: '/contact', homeHref: '/contact' },
];

export default function SiteFooter() {
  const isHome = useLocation().pathname === '/';

  return (
    <footer id="contact" className="bg-text-primary text-white">
      <div className="site-container grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr] lg:gap-10 lg:py-20">
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5" aria-label="Morrow Bakehouse home">
            <span className="grid size-10 place-items-center rounded-full border border-white/25 text-accent-secondary">
              <span className="font-heading text-xl">M</span>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-heading text-2xl font-semibold">Morrow</span>
              <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.22em] text-accent-secondary">Bakehouse</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/65">Small-batch bakes, made with a little more heart. Baked fresh in Uyo, and best shared.</p>
          <div className="mt-5 flex gap-4 text-sm">
            <a href="https://www.instagram.com/morrowbakehouse/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-accent-secondary">Instagram <ArrowUpRight aria-hidden="true" size={14} /></a>
            <a href="https://www.tiktok.com/@morrowbakehouse" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-accent-secondary">TikTok <ArrowUpRight aria-hidden="true" size={14} /></a>
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-secondary">Explore</h2>
          <ul className="mt-5 space-y-3">
            {footerLinks.map((link) => <li key={link.label}><Link to={isHome ? link.homeHref : link.href} className="text-sm text-white/70 transition-colors hover:text-white">{link.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-secondary">Find us</h2>
          <p className="mt-5 flex items-start gap-2.5 text-sm leading-relaxed text-white/70"><MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-accent-secondary" size={16} />Uyo, Akwa Ibom State, Nigeria</p>
          <a href="tel:+2348000000000" className="mt-3 inline-flex items-center gap-2.5 text-sm text-white/70 hover:text-white"><Phone aria-hidden="true" className="text-accent-secondary" size={15} />+234 800 000 0000</a>
          <a href="mailto:hello@morrowbakehouse.example" className="mt-3 block text-sm text-white/70 hover:text-white">hello@morrowbakehouse.example</a>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-secondary">Opening hours</h2>
          <p className="mt-5 flex items-center gap-2.5 text-sm text-white/70"><Clock3 aria-hidden="true" className="text-accent-secondary" size={16} />Come by for the morning bake.</p>
          <dl className="mt-3 space-y-2 text-sm text-white/70">
            <div className="flex justify-between gap-4"><dt>Mon – Sat</dt><dd>8:00 am – 7:00 pm</dd></div>
            <div className="flex justify-between gap-4"><dt>Sunday</dt><dd>9:00 am – 3:00 pm</dd></div>
          </dl>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="site-container flex flex-col justify-between gap-2 py-4 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Morrow Bakehouse. Baked with care in Uyo.</p>
          <p>Made slowly, enjoyed together.</p>
        </div>
      </div>
    </footer>
  );
}
