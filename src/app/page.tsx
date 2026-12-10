import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Products from "@/components/Products";
import WhyUs from "@/components/WhyUs";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Process />
      <Products />
      <WhyUs />
      <Faq />
      <CtaBand />
    </>
  );
}
