const ALL_CATEGORIES = 'All bakes';

export default function CategoryFilter({ categories, activeCategory, onChange, counts = {} }) {
  const options = [
    { name: ALL_CATEGORIES, value: 'all' },
    ...categories.map((category) => ({ name: category.name, value: category.name })),
  ];

  return (
    <nav aria-label="Filter products by category" className="overflow-x-auto pb-1">
      <div className="flex min-w-max gap-2">
        {options.map((option) => {
          const selected = activeCategory === option.value;
          const count = option.value === 'all' ? counts.all : counts[option.value];

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              className={`inline-flex min-h-11 items-center gap-2 rounded-pill border px-4 text-sm font-medium transition-colors duration-standard focus-visible:outline-offset-2 ${
                selected
                  ? 'border-accent bg-accent text-white'
                  : 'border-accent/15 bg-white/70 text-text-primary/70 hover:border-accent/40 hover:bg-white hover:text-accent'
              }`}
            >
              <span>{option.name}</span>
              {Number.isFinite(count) ? (
                <span className={`text-xs ${selected ? 'text-white/70' : 'text-text-primary/45'}`}>{count}</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
