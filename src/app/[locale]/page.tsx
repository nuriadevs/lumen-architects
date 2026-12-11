import AboutUs from "@/components/sections/about-us-section";
import CallToAction from "@/components/sections/call-to-action-section";
import Hero from "@/components/sections/hero-section";
import Projects from "@/components/sections/projects-section";
import Services from "@/components/sections/services-section";
import Testimonials from "@/components/sections/testimonials-section";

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
