
import { useState } from "react";
import { Plus } from "lucide-react";

export default function FAQ() {
  const items = [
    [
      "पूजा बुक करने के लिए कौन-सी जानकारी चाहिए?",
      "अपना नाम, गोत्र, पूजा का प्रकार, जन्म विवरण यदि लागू हो, और उपलब्ध तिथि WhatsApp या फोन पर साझा करें।",
    ],
    [
      "क्या पूजा की विधि हर व्यक्ति के लिए समान होती है?",
      "नहीं। अंतिम विधि परंपरा, उपलब्धता, स्थान और व्यक्तिगत जानकारी के अनुसार तय और पुष्टि की जा सकती है।",
    ],
    [
      "क्या जन्म कुंडली विश्लेषण के लिए जन्म समय आवश्यक है?",
      "कुंडली विश्लेषण के लिए जन्म तिथि, समय और स्थान का सटीक विवरण उपयोगी होता है।",
    ],
    [
      "पूजा की सामग्री कौन उपलब्ध करता है?",
      "सामग्री और व्यवस्था की जिम्मेदारी पूजा के प्रकार और स्थान के अनुसार पहले स्पष्ट की जाती है।",
    ],
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-[#F7F2E9] px-6 py-24 md:py-32">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[130px]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 md:grid-cols-[0.85fr_1.15fr] lg:gap-24">

        {/* Heading */}
        <div className="reveal md:sticky md:top-32 md:h-fit">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[#A77B3D]" />
            <p className="text-xs font-bold tracking-[.3em] text-[#A77B3D]">
              FREQUENTLY ASKED QUESTIONS
            </p>
          </div>

          <h2 className="mt-8 text-4xl font-medium leading-[1.35] text-[#210A12] md:text-5xl lg:text-[62px]">
            पूजा से जुड़ी
            <br />
            <span className="font-serif italic text-[#A77B3D]">
              प्रमुख जानकारी
            </span>
          </h2>

          <div className="my-8 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A15B]/70" />
            <span className="text-sm text-[#C6A15B]">✦</span>
            <span className="h-px w-10 bg-[#C6A15B]/70" />
          </div>

          <p className="max-w-sm text-base leading-9 text-[#75666A]">
            पूजा की बुकिंग, आवश्यक जानकारी और तैयारी से जुड़े सामान्य
            सवालों के जवाब यहां पढ़ें।
          </p>

          <div className="mt-10 border-l-2 border-[#C6A15B] bg-[#210A12] px-6 py-6">
            <p className="text-xs tracking-[.2em] text-[#D6B477]">
              NEED MORE INFORMATION?
            </p>
            <p className="mt-3 text-sm leading-7 text-[#F7F2E9]/80">
              अपनी पूजा से संबंधित जानकारी के लिए सीधे संपर्क करें।
            </p>
          </div>
        </div>

        {/* Accordion */}
        <div className="reveal">
          {items.map(([question, answer], index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={question}
                className={`border-b border-[#C6A15B]/30 transition-colors duration-300 ${
                  isOpen ? "bg-white/50" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-7 text-left"
                >
                  <div className="flex items-start gap-5">
                    <span
                      className={`pt-1 text-xs tracking-widest transition-colors ${
                        isOpen ? "text-[#A77B3D]" : "text-[#A77B3D]/50"
                      }`}
                    >
                      0{index + 1}
                    </span>

                    <span
                      className={`text-base font-semibold leading-8 transition-colors md:text-lg ${
                        isOpen ? "text-[#591B26]" : "text-[#210A12]"
                      }`}
                    >
                      {question}
                    </span>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "rotate-45 border-[#A77B3D] bg-[#210A12] text-[#D6B477]"
                        : "border-[#C6A15B]/40 text-[#A77B3D]"
                    }`}
                  >
                    <Plus size={18} strokeWidth={1.5} />
                  </span>
                </button>

                <div
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-7 pl-10 pr-12 text-sm leading-8 text-[#75666A] md:pl-12 md:text-base">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
