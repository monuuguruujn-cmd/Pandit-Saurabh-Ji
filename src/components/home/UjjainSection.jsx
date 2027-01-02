
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function UjjainSection() {
  return (
    <section className="relative grid overflow-hidden bg-[#210A12] md:min-h-[680px] md:grid-cols-2">

      {/* Image */}
      <div className="reveal group relative min-h-[420px] overflow-hidden md:min-h-[680px]">
        <img
          src="/images/hero.png"
          alt="उज्जैन की आध्यात्मिक नगरी"
          loading="lazy"
          width="900"
          height="1100"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
        />

        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#210A12]/80 via-[#210A12]/10 to-[#210A12]/20" />

        {/* Gold frame */}
        <div className="pointer-events-none absolute inset-5 border border-[#D6B477]/40 md:inset-8" />

        {/* Image label */}
        <div className="absolute bottom-12 left-12 flex items-center gap-3 md:bottom-16 md:left-16">
          <MapPin size={17} className="text-[#D6B477]" />
          <span className="text-xs tracking-[.3em] text-[#F7F2E9]">
            UJJAIN · MADHYA PRADESH
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="reveal relative flex flex-col justify-center overflow-hidden px-8 py-20 md:px-14 lg:px-24">

        {/* Background glow */}
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[120px]" />

        <div className="relative">
          {/* Eyebrow */}
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#C6A15B]" />
            <p className="text-xs font-bold tracking-[.35em] text-[#D6B477]">
              THE SACRED CITY
            </p>
          </div>

          {/* Heading */}
          <h2 className="mt-9 text-4xl font-medium leading-[1.4] text-[#F7F2E9] md:text-5xl lg:text-[62px]">
            उज्जैन में
            <br />
            <span className="font-serif italic text-[#C6A15B]">
              परंपरा जीवित है।
            </span>
          </h2>

          {/* Divider */}
          <div className="my-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]/70" />
            <span className="text-sm text-[#C6A15B]">✦</span>
            <span className="h-px w-10 bg-[#C6A15B]/70" />
          </div>

          {/* Description */}
          <p className="max-w-lg text-base leading-9 text-[#E8DCCB]/75 md:text-lg">
            महाकालेश्वर ज्योतिर्लिंग, मंगलनाथ और वैदिक संस्कृति की
            उपस्थिति उज्जैन को आध्यात्मिक और ज्योतिषीय अध्ययन का
            महत्वपूर्ण केंद्र बनाती है।
          </p>

          {/* CTA */}
          <Link
            to="/importance-of-ujjain"
            className="group mt-10 inline-flex items-center gap-4 border-b border-[#C6A15B]/60 pb-3 text-sm font-semibold text-[#D6B477] transition-colors duration-300 hover:text-[#F7F2E9]"
          >
            उज्जैन के बारे में
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>

          {/* Bottom detail */}
          <div className="mt-16 border-t border-[#C6A15B]/20 pt-6">
            <p className="text-[10px] tracking-[.3em] text-[#D6B477]/60">
              SPIRITUAL HERITAGE · VEDIC TRADITION · UJJAIN
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
