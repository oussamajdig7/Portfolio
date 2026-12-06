export function SectionShell({ id, index, title, eyebrow, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl container-px">
        <header
          className="mb-10 border-b pb-8"
          style={{ borderColor: "hsl(var(--border))" }}
        >
          {eyebrow ? (
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[hsl(var(--accent))]">
              {index ? <span>{index} /</span> : null}
              <span>{eyebrow}</span>
            </div>
          ) : null}
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[hsl(var(--text))] sm:text-4xl">
            {title}
          </h1>
          {subtitle ? (
            <p className="mt-3 max-w-[65ch] text-base text-[hsl(var(--text-muted))]">
              {subtitle}
            </p>
          ) : null}
        </header>

        {children}
      </div>
    </section>
  );
}
