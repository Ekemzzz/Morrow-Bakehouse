import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function GalleryLightbox({ images, activeIndex, onClose, onChange }) {
  const activeImage = images[activeIndex];

  useEffect(() => {
    if (!activeImage) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((activeIndex + 1) % images.length);
      if (event.key === 'ArrowLeft') onChange((activeIndex - 1 + images.length) % images.length);
    }

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage, activeIndex, images.length, onChange, onClose]);

  return (
    <AnimatePresence>
      {activeImage ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-text-primary/95 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery ${activeImage.video ? 'video' : 'image'}: ${activeImage.title}`}
        >
          <button type="button" onClick={onClose} className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 sm:right-7 sm:top-7" aria-label={`Close ${activeImage.video ? 'video' : 'image'} viewer`}>
            <X aria-hidden="true" size={20} />
          </button>
          {images.length > 1 ? (
            <>
              <button type="button" onClick={() => onChange((activeIndex - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-text-primary/30 text-white transition-colors hover:bg-white/15 sm:left-7" aria-label="Previous gallery item">
                <ChevronLeft aria-hidden="true" size={22} />
              </button>
              <button type="button" onClick={() => onChange((activeIndex + 1) % images.length)} className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-text-primary/30 text-white transition-colors hover:bg-white/15 sm:right-7" aria-label="Next gallery item">
                <ChevronRight aria-hidden="true" size={22} />
              </button>
            </>
          ) : null}
          <motion.figure key={activeImage.id} initial={{ opacity: 0, scale: 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex max-h-full max-w-6xl flex-col items-center">
            {activeImage.video ? (
              <video src={activeImage.video} controls autoPlay playsInline className="max-h-[78vh] max-w-full rounded-card shadow-2xl" />
            ) : (
              <img src={activeImage.image} alt={activeImage.alt} className="max-h-[78vh] max-w-full rounded-card object-contain shadow-2xl" />
            )}
            <figcaption className="mt-4 text-center text-white">
              <p className="font-heading text-xl sm:text-2xl">{activeImage.title}</p>
              <p className="mt-1 text-sm text-white/60">{activeImage.note}</p>
              <p className="mt-2 text-xs text-white/45">{activeIndex + 1} / {images.length}</p>
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
