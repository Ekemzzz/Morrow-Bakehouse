import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-card border border-accent/10 bg-white/70 p-6 sm:p-8">
      <div className="flex gap-1 text-accent-secondary" role="img" aria-label="Rated 5 out of 5 stars">
        {Array.from({ length: 5 }, (_, index) => (
          <Star key={index} aria-hidden="true" size={15} fill="currentColor" strokeWidth={1.4} />
        ))}
      </div>
      <blockquote className="mt-5 flex-1 font-heading text-xl leading-relaxed text-text-primary sm:text-2xl">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-7 border-t border-accent/10 pt-4">
        <span className="block text-sm font-semibold text-text-primary">{testimonial.name}</span>
      </figcaption>
    </figure>
  );
}
