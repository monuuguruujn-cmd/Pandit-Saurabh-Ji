
import { ArrowUpRight, ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Intro() {
  return (
    <section className="relative overflow-hidden bg-[#F7F2E9] px-5 py-20 sm:px-8 sm:py-28 lg:px-12 lg:py-36">

      <style>{`
        @keyframes introReveal {
          from {
            opacity: 0;
            transform: translateY(28px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes introFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .intro-reveal {
          animation: introReveal .9s cubic-bezier(.2,.7,.2,1) both;
        }

        .intro-delay-1 { animation-delay: .15s; }
        .intro-delay-2 { animation-delay: .3s; }
        .intro-delay-3 { animation-delay: .45s; }

        .intro-symbol {
          animation: introFloat 5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .intro-reveal,
          .intro-symbol {
            animation: none !important;
          }
        }
      `}</style>

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#591B26]/5 blur-[110px]" />

      <div className="relative mx-auto max-w-[1400px]">

        {/* TOP LABEL */}
        <div className="intro-reveal mb-12 flex items-center gap-4 sm:mb-16">
          <span className="h-px w-10 bg-[#C6A15B] sm:w-14" />

          <span className="text-[9px] font-bold uppercase tracking-[.3em] text-[#947344] sm:text-[10px]">
            Our Philosophy
          </span>

          <Sparkles size={13} className="text-[#A77B3D]" />
        </div>

        {/* MAIN GRID */}
        <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-20">

          {/* LEFT CONTENT */}
          <div className="intro-reveal intro-delay-1 relative">

            {/* DECORATIVE SYMBOL */}
            <div className="intro-symbol pointer-events-none absolute -right-2 -top-14 font-serif text-8xl text-[#C6A15B]/10 sm:-right-5 sm:-top-20 sm:text-[150px] lg:right-0">
              ॐ
            </div>

            <p className="relative text-xs font-bold tracking-[.25em] text-[#A77C39] sm:text-sm">
              पंडित सौरभ जी के साथ
            </p>

            <h2 className="relative mt-6 max-w-3xl font-serif text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[1.2] tracking-tight text-[#351B20]">
              परंपरा का सम्मान,
              <span className="mt-2 block italic text-[#A77B3D]">
                व्यक्तिगत मार्गदर्शन।
              </span>
            </h2>

            {/* GOLD ORNAMENT */}
            <div className="mt-8 flex items-center gap-3 sm:mt-10">
              <span className="h-px w-12 bg-[#C6A15B] sm:w-16" />
              <span className="font-serif text-xl text-[#A77B3D]">✦</span>
              <span className="h-px w-12 bg-[#C6A15B] sm:w-16" />
            </div>

            <p className="mt-7 max-w-lg font-serif text-lg italic leading-relaxed text-[#947344] sm:text-xl">
              श्रद्धा और स्पष्टता के साथ, हर धार्मिक प्रक्रिया को समझने का अवसर।
            </p>
          </div>

          {/* RIGHT CONTENT */}
          <div className="intro-reveal intro-delay-2 relative">

            <div className="relative border-l border-[#C6A15B]/50 pl-6 sm:pl-9">

              {/* SMALL HEADING */}
              <div className="mb-6 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#A77B3D]" />

                <p className="text-[9px] font-bold uppercase tracking-[.25em] text-[#947344] sm:text-[10px]">
                  A Personal Approach
                </p>
              </div>

              {/* DESCRIPTION */}
              <p className="text-sm leading-8 text-[#75666A] sm:text-base sm:leading-9">
                हर पूजा और परामर्श की प्रकृति व्यक्ति की आवश्यकता,
                उपलब्ध जानकारी और पारंपरिक विधि के अनुसार अलग हो सकती है।
                तिथि, सामग्री, स्थान और प्रक्रिया की स्पष्ट पुष्टि
                बुकिंग से पहले व्यक्तिगत संवाद में की जाती है।
              </p>

              {/* INFORMATION POINTS */}
              <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-[#DED3C2] pt-7">

                <div>
                  <span className="font-serif text-xl text-[#A77B3D]">
                    01
                  </span>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.13em] text-[#75666A] sm:text-xs">
                    व्यक्तिगत संवाद
                  </p>
                </div>

                <div>
                  <span className="font-serif text-xl text-[#A77B3D]">
                    02
                  </span>
                  <p className="mt-2 text-[10px] font-semibold uppercase tracking-[.13em] text-[#75666A] sm:text-xs">
                    विधि की स्पष्टता
                  </p>
                </div>
              </div>

              {/* CTA */}
              <Link
                to="/pujas"
                className="group mt-9 inline-flex items-center gap-4 text-xs font-bold uppercase tracking-[.16em] text-[#591B26] transition-colors hover:text-[#A77B3D] sm:text-sm"
              >
                सभी सेवाएं देखें

                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C6A15B]/60 transition-all duration-300 group-hover:border-[#591B26] group-hover:bg-[#591B26] group-hover:text-white">
                  <ArrowUpRight size={18} />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM SIGNATURE */}
        <div className="intro-reveal intro-delay-3 mt-16 flex flex-col gap-4 border-t border-[#DED3C2] pt-6 sm:mt-24 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[9px] font-semibold uppercase tracking-[.22em] text-[#947344]">
            Faith · Tradition · Guidance
          </p>

          <p className="font-serif text-sm italic text-[#947344]">
            ॥ हर हर महादेव ॥
          </p>
        </div>
      </div>
    </section>
  );
}
