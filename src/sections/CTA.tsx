import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { company } from "@/lib/content";

/** Conversion banner between content and footer. */
export function CTA() {
  return (
    <section className="bg-white py-16">
      <div className="container">
        <Reveal className="relative overflow-hidden rounded-3xl bg-ink-900 px-8 py-14 text-center text-white sm:px-12">
          <div className="absolute inset-0 bg-hero-radial opacity-70" />
          <div className="bg-grid-faint absolute inset-0 [background-size:40px_40px] opacity-10" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              Ready to find your <span className="text-gradient">perfect plan?</span>
            </h2>
            <p className="mt-4 text-lg text-ink-200">
              Compare top providers in your area in minutes. Free, transparent, and no obligation.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button href="#packages" size="lg">
                Compare Plans Now <Icon name="arrow" className="transition-transform group-hover:translate-x-1" />
              </Button>
              <Button href={company.phoneHref} variant="white" size="lg">
                <Icon name="phone" /> {company.phone}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
