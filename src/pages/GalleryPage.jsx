import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import AnnouncementBar from '../components/AnnouncementBar.jsx';
import GalleryLightbox from '../components/GalleryLightbox.jsx';
import Reveal from '../components/Reveal.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { bakeryGallery, bakeryGalleryVideos, galleryCategories } from '../data/bakeryGallery.js';

const galleryItems = [...bakeryGallery, ...bakeryGalleryVideos];

const shapeClasses = {
  landscape: 'aspect-[4/3]',
  portrait: 'aspect-[3/4]',
  square: 'aspect-square',
};

const PAGE_SIZE = 9;

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxItemId, setLightboxItemId] = useState(null);
  const filteredItems = useMemo(
    () => galleryItems.filter((image) => activeCategory === 'all' || image.category === activeCategory),
    [activeCategory],
  );
  useEffect(() => setVisibleCount(PAGE_SIZE), [activeCategory]);
  const visibleItems = useMemo(() => filteredItems.slice(0, visibleCount), [filteredItems, visibleCount]);
  const hasMore = filteredItems.length > visibleItems.length;
  const canCollapse = visibleCount > PAGE_SIZE;
  const lightboxIndex = visibleItems.findIndex((image) => image.id === lightboxItemId);
  const closeLightbox = useCallback(() => setLightboxItemId(null), []);
  const changeLightbox = useCallback((index) => {
    const item = visibleItems[index];
    if (item) setLightboxItemId(item.id);
  }, [visibleItems]);

  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main>
        <section className="border-b border-accent/10 bg-white/35 py-12 sm:py-16 lg:py-20">
          <div className="site-container">
            <Reveal>
              <h1 className="max-w-3xl font-heading text-heading-xl font-medium leading-[1.04] tracking-editorial text-text-primary">A little look around <em className="font-normal text-accent">the kitchen.</em></h1>
              <p className="mt-5 max-w-2xl text-body-lg leading-relaxed text-text-primary/70">Flaky edges, flour-dusted mornings, and cakes made for the people gathered around them.</p>
            </Reveal>
          </div>
        </section>

        <section className="site-container pb-20 pt-9 sm:pb-28 sm:pt-12">
          <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-center sm:justify-between">
            <nav aria-label="Filter gallery by category" className="overflow-x-auto pb-1">
              <div className="flex min-w-max gap-2">
                {galleryCategories.map((category) => {
                  const selected = activeCategory === category.id;
                  const count = category.id === 'all' ? galleryItems.length : galleryItems.filter((image) => image.category === category.id).length;
                  return (
                    <button key={category.id} type="button" onClick={() => { setActiveCategory(category.id); setLightboxItemId(null); }} aria-pressed={selected} className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-medium transition-colors ${selected ? 'border-accent bg-accent text-white' : 'border-accent/15 bg-white/70 text-text-primary/70 hover:border-accent/40 hover:text-accent'}`}>
                      {category.label}<span className={`text-xs ${selected ? 'text-white/70' : 'text-text-primary/45'}`}>{count}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
            <p className="text-xs text-text-primary/50" aria-live="polite">Showing {visibleItems.length} of {filteredItems.length} {filteredItems.length === 1 ? 'moment' : 'moments'}</p>
          </div>

          {filteredItems.length ? (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
              {visibleItems.map((image, index) => (
                <Reveal key={image.id} delay={Math.min(index % 5, 4) * 0.045} className="mb-4 break-inside-avoid sm:mb-5">
                  <button type="button" onClick={() => setLightboxItemId(image.id)} className="group relative block w-full overflow-hidden rounded-card border border-accent/10 bg-background-secondary text-left shadow-card transition-shadow hover:shadow-card-hover" aria-label={`Open ${image.title} in ${image.video ? 'video' : 'image'} viewer`}>
                    {image.video ? (
                      <video src={image.video} muted playsInline preload="metadata" className={`w-full object-cover ${shapeClasses[image.shape] ?? shapeClasses.landscape}`} />
                    ) : (
                      <img src={image.image} alt={image.alt} loading="lazy" className={`w-full object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.035] ${shapeClasses[image.shape] ?? shapeClasses.landscape}`} />
                    )}
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-text-primary/80 via-text-primary/30 to-transparent px-5 pb-5 pt-16 text-white">
                      <span className="block font-heading text-xl sm:text-2xl">{image.title}</span>
                      <span className="mt-1 block text-xs text-white/75">{image.note}</span>
                    </span>
                    <span className="absolute right-4 top-4 rounded-pill bg-background-primary/90 px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{image.video ? 'Watch video' : 'View photo'}</span>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="rounded-card border border-dashed border-accent/20 bg-white/50 px-6 py-14 text-center text-sm text-text-primary/60">There are no moments in this collection just yet.</div>
          )}

          {filteredItems.length > PAGE_SIZE && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {hasMore && (
                <button type="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)} className="inline-flex min-h-12 items-center gap-2 rounded-pill bg-accent px-6 text-sm font-semibold text-white shadow-sm transition-colors duration-standard hover:bg-text-primary">
                  See more <ChevronDown aria-hidden="true" size={16} />
                </button>
              )}
              {canCollapse && (
                <button type="button" onClick={() => setVisibleCount(PAGE_SIZE)} className="inline-flex min-h-12 items-center gap-2 rounded-pill border border-accent/25 px-6 text-sm font-semibold text-accent transition-colors duration-standard hover:border-accent hover:bg-accent hover:text-white">
                  See less <ChevronUp aria-hidden="true" size={16} />
                </button>
              )}
            </div>
          )}
        </section>
      </main>
      <GalleryLightbox images={visibleItems} activeIndex={lightboxIndex} onClose={closeLightbox} onChange={changeLightbox} />
      <SiteFooter />
    </>
  );
}
