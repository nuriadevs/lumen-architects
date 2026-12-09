import Hero from "@/components/sections/hero-section";
import AboutUs from "@/components/sections/about-us-section";
import Services from "@/components/sections/services-section";
import Projects from "@/components/sections/projects-section";
import Testimonials from "@/components/sections/testimonials-section";
import CallToAction from "@/components/sections/call-to-action-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutUs />
      <Services />
      <Projects />
      <Testimonials />
      <CallToAction />
    </>
  );
}
