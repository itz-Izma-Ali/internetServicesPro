import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { company, nav, services, disclaimer } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink-900 text-ink-200">
      <div className="pointer-events-none absolute inset-0 bg-hero-radial opacity-40" />
      <div className="container relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              {company.tagline}. Independent comparisons, transparent pricing and real human support.
            </p>
            <div className="mt-5 flex gap-3">
              {["globe", "mail", "phone"].map((i) => (
                <span key={i} className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-cyan-300">
                  <Icon name={i} />
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-ink-300 transition-colors hover:text-cyan-300">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="text-ink-300 transition-colors hover:text-cyan-300">{s.title}</a>
                </li>
              ))}
              <li><a href="#packages" className="text-ink-300 transition-colors hover:text-cyan-300">Internet Packages</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <Icon name="phone" className="text-cyan-300" />
                <a href={company.phoneHref} className="hover:text-cyan-300">{company.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="mail" className="text-cyan-300" />
                <a href={company.emailHref} className="hover:text-cyan-300">{company.email}</a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="clock" className="text-cyan-300" />
                <span>{company.hours}</span>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="pin" className="text-cyan-300" />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5 text-xs leading-relaxed text-ink-400">
          <strong className="font-semibold text-ink-200">Disclaimer: </strong>
          {disclaimer}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm text-ink-400 md:flex-row">
          <p>© {year} {company.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-cyan-300">Privacy Policy</a>
            <a href="#" className="hover:text-cyan-300">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
