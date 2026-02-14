import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import Work from "./sections/Work";
import Team from "./sections/Team";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Services />
      <Work />
      <Team />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
