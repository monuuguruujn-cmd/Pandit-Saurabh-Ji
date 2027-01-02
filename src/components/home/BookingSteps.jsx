
import { ArrowRight, MessageCircle, CalendarCheck, Flame } from "lucide-react";

export default function BookingSteps() {
  const items = [
    {
      number: "01",
      title: "आवश्यकता बताएं",
      description:
        "पूजा का नाम और अपना संदेश WhatsApp या फोन से साझा करें।",
      icon: MessageCircle,
    },
    {
      number: "02",
      title: "तिथि की पुष्टि",
      description:
        "उपलब्धता, स्थान और आवश्यक विवरण की व्यक्तिगत पुष्टि करें।",
      icon: CalendarCheck,
    },
    {
      number: "03",
      title: "तैयारी करें",
      description:
        "संकल्प, सामग्री और यजमान की तैयारी की जानकारी प्राप्त करें।",
      icon: Flame,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#210A12] px-6 py-24 text-[#F7F2E9] md:py-32">

      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#591B26]/40 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="reveal mb-20 text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-10 bg-[#C6A15B]" />
            <p className="text-xs font-bold tracking-[.35em] text-[#D6B477]">
              BOOKING PROCESS
            </p>
            <span className="h-px w-10 bg-[#C6A15B]" />
          </div>

          <h2 className="mt-8 text-4xl font-medium leading-tight md:text-6xl">
            पूजा के लिए
            <br />
            <span className="font-serif italic text-[#C6A15B]">
              तीन सरल चरण
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-[#E8DCCB]/60 md:text-base">
            पूजा की जानकारी से लेकर आवश्यक तैयारी तक,
            पूरी प्रक्रिया को सरल और स्पष्ट रखें।
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-8 md:grid-cols-3 md:gap-7">

          {/* Connecting line */}
          <div className="absolute left-[16%] right-[16%] top-[43px] hidden h-px bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent md:block" />

          {items.map(({ number, title, description, icon: Icon }) => (
            <article
              key={number}
              className="reveal group relative border border-[#C6A15B]/20 bg-[#591B26]/20 px-7 pb-9 pt-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#C6A15B]/70 hover:bg-[#591B26]/40 md:px-8"
            >
              {/* Number and icon */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex h-[86px] w-[86px] items-center justify-center rounded-full border border-[#C6A15B]/50 bg-[#210A12] transition-all duration-500 group-hover:border-[#D6B477] group-hover:bg-[#591B26]">
                  <Icon
                    size={30}
                    strokeWidth={1.3}
                    className="text-[#D6B477] transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <span className="font-serif text-5xl font-light text-[#C6A15B]/35 transition-colors duration-500 group-hover:text-[#C6A15B]">
                  {number}
                </span>
              </div>

              {/* Content */}
              <div className="mt-10">
                <span className="text-[10px] font-semibold tracking-[.3em] text-[#C6A15B]">
                  STEP {number}
                </span>

                <h3 className="mt-4 text-2xl font-semibold text-[#F7F2E9]">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#E8DCCB]/65">
                  {description}
                </p>
              </div>

              {/* Bottom decoration */}
              <div className="mt-9 flex items-center justify-between border-t border-[#C6A15B]/20 pt-5">
                <span className="text-[10px] tracking-[.25em] text-[#C6A15B]/70">
                  UJJAIN PUJA BOOKING
                </span>
                <ArrowRight
                  size={17}
                  className="text-[#C6A15B] transition-transform duration-300 group-hover:translate-x-2"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Footer detail */}
        <div className="reveal mt-16 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#C6A15B]/40" />
          <p className="text-center text-xs tracking-[.15em] text-[#D6B477]/70">
            सरल प्रक्रिया · स्पष्ट जानकारी · व्यक्तिगत पुष्टि
          </p>
          <span className="h-px w-12 bg-[#C6A15B]/40" />
        </div>
      </div>
    </section>
  );
}
