import { partners } from "@/lib/content";

/** Infinite marquee of provider brand names (trust strip). */
export function Partners() {
  const loop = [...partners, ...partners];
  return (
    <section aria-label="Featured providers" className="border-b border-ink-100 bg-white py-8">
      <div className="container">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-ink-400">
          Compare plans from the providers people trust
        </p>
        <div className="mask-fade-x mt-6 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-12">
            {loop.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="select-none whitespace-nowrap text-xl font-bold text-ink-300 transition-colors hover:text-brand-600 md:text-2xl"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
