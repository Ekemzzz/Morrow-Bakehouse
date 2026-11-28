export default function SectionHeading({ eyebrow, title, description, align = 'left', light = false, className = '' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';
  const titleColor = light ? 'text-white' : 'text-text-primary';
  const descriptionColor = light ? 'text-white/75' : 'text-text-primary/70';

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow ? (
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.2em] ${light ? 'text-accent-secondary' : 'text-accent'}`}>
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`text-heading-lg ${titleColor}`}>{title}</h2>
      {description ? <p className={`mt-4 text-body-lg ${descriptionColor}`}>{description}</p> : null}
    </div>
  );
}
