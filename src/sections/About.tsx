import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";

const points = [
  { icon: "compare", title: "One place to compare", desc: "Every major provider, ranked for your needs." },
  { icon: "tag", title: "Honest, upfront pricing", desc: "Real monthly costs — no surprises at checkout." },
  { icon: "headset", title: "Real human guidance", desc: "Specialists help from comparison to activation." },
];

export function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="container grid items-center gap-14 lg:grid-cols-2">
        <Reveal direction="right" className="relative">
          <div className="relative overflow-hidden rounded-3xl shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
              alt="Network operations and data center infrastructure"
              width={1200} height={900}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
          </div>
          {/* floating stat card */}
          <div className="absolute -bottom-6 -right-2 rounded-2xl border border-ink-100 bg-white p-5 shadow-card-hover sm:-right-6">
            <p className="text-3xl font-extrabold text-gradient">120+</p>
            <p className="text-sm text-ink-500">plans compared daily</p>
          </div>
          <div className="absolute -left-3 top-6 grid h-16 w-16 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow sm:-left-6">
            <Icon name="globe" size={28} />
          </div>
        </Reveal>

        <div>
          <SectionHeading
            align="left"
            eyebrow="About Us"
            title={<>Making the right connection <span className="text-gradient">simple</span></>}
            subtitle="At Internet Services Pro, we make it easy to find the best Internet and Cable TV plans available in your area. We're an independent marketing partner — so our focus is matching you with the right plan, not pushing one brand."
          />
          <div className="mt-8 space-y-5">
            {points.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon name={p.icon} size={20} />
                </span>
                <div>
                  <h3 className="font-bold text-ink-900">{p.title}</h3>
                  <p className="text-sm text-ink-500">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Button href="#packages">Explore plans <Icon name="arrow" className="transition-transform group-hover:translate-x-1" /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
