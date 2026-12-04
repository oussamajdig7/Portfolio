export function SectionShell({ id, title, eyebrow, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-28 py-16 sm:py-20">
      <div className="container mx-auto container-px">
        <div className="mb-8 flex items-end justify-between gap-6">
          <div>
            {eyebrow ? (
              <div className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--text-muted))]">
                {eyebrow}
              </div>
            ) : null}
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
            {subtitle ? (
              <p className="mt-2 max-w-2xl text-sm text-[hsl(var(--text-muted))]">{subtitle}</p>
            ) : null}
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}
