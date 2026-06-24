import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { SpeedTest } from "@/components/widgets/SpeedTest";
import { coverageAreas } from "@/lib/content";

export function Coverage() {
  return (
    <section id="coverage" className="section bg-white">
      <div className="container">
        <SectionHeading
          eyebrow="Coverage & Speed"
          title={<>Nationwide coverage, <span className="text-gradient">blazing speeds</span></>}
          subtitle="We compare plans across all 50 states. Test your current connection, then see how much faster you could be."
        />

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          {/* Speed test widget */}
          <Reveal direction="right">
            <div className="rounded-3xl border border-ink-100 bg-gradient-to-b from-white to-ink-50 p-8 shadow-card">
              <h3 className="text-center text-lg font-bold text-ink-900">Test your internet speed</h3>
              <p className="mb-2 text-center text-sm text-ink-500">See where you stand right now</p>
              <SpeedTest />
            </div>
          </Reveal>

          {/* Coverage map / areas */}
          <Reveal direction="left">
            <div className="relative overflow-hidden rounded-3xl bg-ink-900 p-8 text-white">
              <div className="absolute inset-0 bg-hero-radial opacity-70" />
              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gradient">
                    <Icon name="pin" size={20} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">Service availability</h3>
                    <p className="text-sm text-ink-300">Plans available in these states and more</p>
                  </div>
                </div>

                {/* abstract animated coverage dots map */}
                <div className="relative mt-6 h-40 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <div className="bg-grid-faint absolute inset-0 [background-size:24px_24px] opacity-30" />
                  {dots.map((d, i) => (
                    <span
                      key={i}
                      className="absolute h-2.5 w-2.5 rounded-full bg-cyan-400"
                      style={{ left: `${d.x}%`, top: `${d.y}%` }}
                    >
                      <span
                        className="absolute inset-0 animate-pulse-ring rounded-full bg-cyan-400"
                        style={{ animationDelay: `${(i % 5) * 0.4}s` }}
                      />
                    </span>
                  ))}
                </div>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {coverageAreas.map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-ink-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                    >
                      {c}
                    </li>
                  ))}
                  <li className="rounded-full bg-brand-gradient px-3 py-1.5 text-xs font-bold">+ 34 more</li>
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const dots = [
  { x: 12, y: 30 }, { x: 22, y: 60 }, { x: 30, y: 25 }, { x: 38, y: 70 },
  { x: 46, y: 40 }, { x: 54, y: 65 }, { x: 60, y: 28 }, { x: 68, y: 55 },
  { x: 75, y: 38 }, { x: 82, y: 68 }, { x: 88, y: 30 }, { x: 18, y: 80 },
  { x: 50, y: 18 }, { x: 70, y: 80 },
];
