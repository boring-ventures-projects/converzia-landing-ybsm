import Navbar from "@/components/Navbar";
import { ConverziaAuroraHero } from "@/components/ConverziaAuroraHero";
import Services from "@/components/Services";
import Metrics from "@/components/Metrics";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {

  return (
    <div className="min-h-screen pt-24 sm:pt-28 md:pt-32 bg-white dark:bg-converzia-dark" id="top">
      <Navbar />
      <ConverziaAuroraHero />
      <Services />
      <Metrics />
      <Benefits />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;