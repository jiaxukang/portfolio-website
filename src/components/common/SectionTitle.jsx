const SectionTitle = ({ index, title, kicker }) => {
  return (
    <header className="mb-12 max-sm:mb-8">
      {kicker && (
        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-ink-muted">
          {kicker}
        </p>
      )}
      <div className="flex items-center gap-4 max-sm:gap-3">
        <span className="font-display text-sm font-medium tracking-[0.25em] text-cyan">
          {index}
        </span>
        <span className="h-4 w-px shrink-0 bg-cyan/40" aria-hidden="true" />
        <h2 className="shrink-0 font-display text-3xl font-semibold max-sm:text-2xl">
          {title}
        </h2>
        <span
          className="ml-1 h-px flex-1 bg-gradient-to-r from-cyan/45 via-violet/20 to-transparent shadow-glow-sm"
          aria-hidden="true"
        />
      </div>
    </header>
  );
};

export default SectionTitle;
