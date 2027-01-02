import { useRef } from "react";
import { baseSchema, SEO } from "../seo/SEO";
import { site } from "../data/site";
import { useHomeAnimations } from "../hooks/useHomeAnimations";
import Hero from "../components/home/Hero";
import TrustStrip from "../components/home/TrustStrip";
import Intro from "../components/home/Intro";
import Services from "../components/home/Services";
import Astrology from "../components/home/Astrology";
import About from "../components/home/About";
import WhyChooseUs from "../components/home/WhyChooseUs";
import BookingSteps from "../components/home/BookingSteps";
import FAQ from "../components/home/FAQ";
import UjjainSection from "../components/home/UjjainSection";
import Gallery from "../components/home/Gallery";
import FinalCTA from "../components/home/FinalCTA";

export default function Home() {
  const mainRef = useRef(null);
  useHomeAnimations(mainRef);

  const schema = {
    ...baseSchema,
    "@graph": [
      ...baseSchema["@graph"],
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: "पंडित सौरभ जी उज्जैन",
        isPartOf: { "@id": `${site.url}/#website` },
      },
    ],
  };

  return (
    <>
      <SEO
        title="पंडित सौरभ जी उज्जैन | वैदिक पूजा और ज्योतिष परामर्श"
        description="उज्जैन में वैदिक पूजा, मंगल दोष भात पूजा, कालसर्प दोष पूजा और कुंडली परामर्श के लिए पंडित सौरभ जी से संपर्क करें।"
        schema={schema}
      />
      <main ref={mainRef} className="overflow-x-clip bg-[#F8F3E9] text-[#26151A]">
        <Hero />
        <TrustStrip />
        <Intro />
        <Services />
        <Astrology />
        <About />
        <BookingSteps />
        <WhyChooseUs />
        <FAQ />
        <UjjainSection />
        <Gallery />
        <FinalCTA />
      </main>
    </>
  );
}
