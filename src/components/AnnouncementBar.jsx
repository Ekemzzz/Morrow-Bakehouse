import { ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  return (
    <div className="bg-background-secondary px-4 py-2.5 text-center text-xs font-medium tracking-[0.06em] text-accent sm:text-sm">
      <div className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-3">
        <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>Weekend boxes are now open</span>
          <span className="hidden text-accent-secondary sm:inline" aria-hidden="true">·</span>
          <span>Complimentary Uyo delivery over ₦35,000</span>
        </p>
        <a href="#menu" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 transition-opacity hover:opacity-70">
          Explore the menu <ArrowRight aria-hidden="true" size={14} strokeWidth={1.8} />
        </a>
      </div>
    </div>
  );
}
