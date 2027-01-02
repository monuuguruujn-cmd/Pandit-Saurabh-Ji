
export default function About() {
  return (
    <section className="relative overflow-hidden bg-[#210A12] px-6 py-24 md:py-32">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#591B26]/40 blur-[120px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2 lg:gap-24 lg:px-12">

        {/* Image */}
        <div className="reveal relative mx-auto w-full max-w-[490px]">
          <div className="absolute -inset-3 rounded-t-[220px] border border-[#C6A15B]/40" />

          <div className="relative overflow-hidden rounded-t-[210px] border border-[#C6A15B]/30 bg-[#591B26] p-2">
            <img
              src="/images/pandit-ji.webp"
              alt="पंडित सौरभ जी"
              loading="lazy"
              width="700"
              height="900"
              className="aspect-[4/5] w-full rounded-t-[200px] object-cover transition-transform duration-1000 hover:scale-105"
            />
          </div>

          {/* Image label */}
          <div className="absolute -bottom-7 -right-3 rounded-sm border border-[#C6A15B]/50 bg-[#591B26] px-6 py-4 shadow-2xl md:-right-8">
            <p className="font-serif text-xl italic text-[#D6B477]">
              पंडित सौरभ जी
            </p>
            <p className="mt-1 text-[9px] tracking-[.25em] text-[#F7F2E9]/70">
              VEDIC PUJA & GUIDANCE
            </p>
          </div>

          {/* Decorative corner */}
          <div className="absolute -left-7 top-12 hidden h-20 w-20 border-l border-t border-[#C6A15B]/60 md:block" />
        </div>

        {/* Content */}
        <div className="reveal pt-8 lg:pt-0">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#C6A15B]" />
            <p className="text-[10px] font-semibold tracking-[.35em] text-[#D6B477] md:text-xs">
              ABOUT PANDIT SAURABH JI
            </p>
          </div>

          <h2 className="mt-8 text-4xl font-medium leading-[1.35] text-[#F7F2E9] md:text-5xl lg:text-[62px]">
            श्रद्धा और विधि के
            <br />
            <span className="font-serif italic text-[#C6A15B]">
              बीच सेतु
            </span>
          </h2>

          <div className="my-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]/70" />
            <span className="text-sm text-[#C6A15B]">✦</span>
            <span className="h-px w-10 bg-[#C6A15B]/70" />
          </div>

          <p className="max-w-xl text-base leading-9 text-[#E8DCCB]/80 md:text-lg">
            उज्जैन में वैदिक पूजा एवं कुंडली परामर्श के लिए पंडित सौरभ जी से
            संपर्क किया जा सकता है। परामर्श में पूजा की आवश्यकता, उपलब्ध
            विधि, संकल्प और संबंधित तैयारी की स्पष्ट जानकारी दी जाती है।
          </p>

          <p className="mt-6 max-w-xl text-base leading-9 text-[#E8DCCB]/80 md:text-lg">
            सटीक बुकिंग के लिए पूजा का प्रकार, नाम, गोत्र, जन्म विवरण और
            उपलब्ध तिथि पहले साझा करना उपयोगी होता है।
          </p>

          {/* Bottom details */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#C6A15B]/20 pt-8">
            <div>
              <p className="text-xs tracking-[.2em] text-[#C6A15B]">
                LOCATION
              </p>
              <p className="mt-2 text-sm text-[#F7F2E9]">
                उज्जैन, मध्य प्रदेश
              </p>
            </div>

            <div className="h-10 w-px bg-[#C6A15B]/30" />

            <div>
              <p className="text-xs tracking-[.2em] text-[#C6A15B]">
                GUIDANCE
              </p>
              <p className="mt-2 text-sm text-[#F7F2E9]">
                वैदिक पूजा एवं परामर्श
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
