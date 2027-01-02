
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Astrology() {
  const features = [
    "जन्म कुंडली विश्लेषण",
    "दोष एवं योग की जानकारी",
    "पूजा मार्गदर्शन",
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F2E9] px-6 py-24 md:py-32">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2 md:gap-20 lg:px-12">

        {/* Image */}
        <div className="reveal relative mx-auto w-full max-w-[520px]">
          <div className="absolute -inset-3 border border-[#C6A15B]/50" />

          <div className="relative overflow-hidden bg-[#210A12] p-2">
            <img
              src="/images/kundali-chart.webp"
              alt="कुंडली विश्लेषण चार्ट"
              loading="lazy"
              width="700"
              height="700"
              className="aspect-square w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>

          {/* Image badge */}
          <div className="absolute -bottom-6 -left-3 flex items-center gap-3 border border-[#C6A15B]/40 bg-[#210A12] px-5 py-4 shadow-xl md:-left-7">
            <Sparkles className="text-[#D6B477]" size={21} />
            <div>
              <p className="text-xs tracking-[.2em] text-[#D6B477]">
                VEDIC ASTROLOGY
              </p>
              <p className="mt-1 text-sm text-[#F7F2E9]">
                कुंडली एवं ज्योतिष
              </p>
            </div>
          </div>

          <div className="absolute -right-7 top-10 hidden h-20 w-20 border-r border-t border-[#C6A15B]/60 md:block" />
        </div>

        {/* Content */}
        <div className="reveal pt-6 md:pt-0">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#A77B3D]" />
            <p className="text-xs font-bold tracking-[.3em] text-[#A77B3D]">
              KUNDALI & ASTROLOGY
            </p>
          </div>

          <h2 className="mt-8 text-4xl font-medium leading-[1.35] text-[#210A12] md:text-5xl lg:text-[62px]">
            व्यक्तिगत
            <br />
            <span className="font-serif italic text-[#A77B3D]">
              कुंडली परामर्श
            </span>
          </h2>

          <div className="my-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]/70" />
            <span className="text-sm text-[#C6A15B]">✦</span>
            <span className="h-px w-10 bg-[#C6A15B]/70" />
          </div>

          <p className="max-w-xl text-base leading-9 text-[#75666A] md:text-lg">
            जन्म तिथि, समय और स्थान के आधार पर कुंडली से संबंधित जानकारी
            साझा की जा सकती है। प्रत्येक परामर्श उपलब्ध विवरण और व्यक्ति
            की विशिष्ट स्थिति के अनुसार किया जाता है।
          </p>

          {/* Features */}
          <div className="mt-9 flex flex-wrap gap-3">
            {features.map((item) => (
              <span
                key={item}
                className="border border-[#C6A15B]/40 bg-white/50 px-4 py-3 text-xs font-medium text-[#755C45] transition-all duration-300 hover:border-[#A77B3D] hover:bg-[#210A12] hover:text-[#F7F2E9]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA */}
          <Link
            to="/kundali-vishleshan"
            className="group mt-10 inline-flex items-center gap-4 border border-[#210A12] bg-[#210A12] px-7 py-4 text-sm font-semibold tracking-wide text-[#F7F2E9] transition-all duration-300 hover:border-[#A77B3D] hover:bg-[#591B26]"
          >
            परामर्श विवरण
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
