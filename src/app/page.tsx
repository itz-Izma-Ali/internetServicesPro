import { Hero } from "@/sections/Hero";
import { Partners } from "@/sections/Partners";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { Packages } from "@/sections/Packages";
import { WhyUs } from "@/sections/WhyUs";
import { Coverage } from "@/sections/Coverage";
import { Testimonials } from "@/sections/Testimonials";
import { FAQ } from "@/sections/FAQ";
import { CTA } from "@/sections/CTA";
import { Contact } from "@/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Partners />
      <About />
      <Services />
      <Packages />
      <WhyUs />
      <Coverage />
      <Testimonials />
      <FAQ />
      <CTA />
      <Contact />
    </>
  );
}
