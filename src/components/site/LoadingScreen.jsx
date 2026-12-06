import { m, useReducedMotion } from "framer-motion";

export function LoadingScreen({ label }) {
  const reduce = useReducedMotion();

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-[hsl(var(--bg))]">
      <div className="flex flex-col items-center gap-4">
        <m.div
          className="flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-xs font-semibold text-[hsl(var(--accent))]"
          style={{
            borderColor: "hsl(var(--border))",
            backgroundColor: "hsl(var(--surface))",
          }}
          animate={reduce ? { opacity: 1 } : { scale: [1, 1.06, 1] }}
          transition={reduce ? { duration: 0 } : { duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        >
          &lt;/&gt;
        </m.div>
        <div className="font-mono text-xs uppercase tracking-wider text-[hsl(var(--text-muted))]">
          {label ?? "Loading…"}
        </div>
      </div>
    </div>
  );
}
