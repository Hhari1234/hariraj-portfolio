type Props = { index: string; label: string; id: string; children: React.ReactNode };

// Simplefolio's section opener: a small numbered caption on the left, one large sentence on the right.
export function SectionHeader({ index, label, id, children }: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8" data-reveal-group>
      <h2 id={id} className="text-caption font-medium uppercase lg:col-span-3" data-reveal>
        <span className="text-muted">({index})</span> {label}
      </h2>
      <p className="text-heading font-medium text-balance lg:col-span-9" data-reveal>
        {children}
      </p>
    </div>
  );
}
