import { Link } from 'react-router-dom';

export default function CategoryCard({ category }) {
  const hasBackgroundImage = Boolean(category.image);

  return (
    <Link
      to={`/menu?category=${encodeURIComponent(category.name)}`}
      className={`group relative isolate flex min-h-60 flex-col justify-end overflow-hidden rounded-card border border-accent/10 p-5 transition-[background-color,transform,box-shadow] duration-standard ease-premium hover:-translate-y-1 hover:shadow-card sm:min-h-72 sm:p-6 ${hasBackgroundImage ? '' : 'bg-white/65 hover:bg-white'}`}
      aria-label={`Explore ${category.name}`}
    >
      {hasBackgroundImage && (
        <>
          <img
            src={category.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover transition-transform duration-standard group-hover:scale-105"
            loading="lazy"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
        </>
      )}
      <div className="relative z-10">
        <h3 className={`font-heading text-xl font-medium tracking-tight ${hasBackgroundImage ? 'text-white' : 'text-text-primary'}`}>{category.name}</h3>
        <p className={`mt-1.5 text-sm ${hasBackgroundImage ? 'text-white/85' : 'text-text-primary/60'}`}>{category.detail}</p>
      </div>
    </Link>
  );
}
