
import {
  MessageCircle,
  ClipboardCheck,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

export default function WhyChooseUs() {
  const items = [
    {
      number: "01",
      title: "व्यक्तिगत संवाद",
      description:
        "पूजा से पहले आवश्यकता, उपलब्धता और प्रक्रिया पर सीधे संवाद।",
      Icon: MessageCircle,
    },
    {
      number: "02",
      title: "स्पष्ट तैयारी",
      description:
        "सामग्री, यजमान की तैयारी, स्थान और समय की पुष्टि।",
      Icon: ClipboardCheck,
    },
    {
      number: "03",
      title: "स्थानीय मार्गदर्शन",
      description:
        "उज्जैन की स्थानीय पूजा व्यवस्था और मंदिर प्रक्रिया की सहायता।",
      Icon: MapPin,
    },
    {
      number: "04",
      title: "सीधा बुकिंग माध्यम",
      description:
        "फोन और WhatsApp से सरल संपर्क और प्रश्न समाधान।",
      Icon: Phone,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F7F2E9] px-6 py-24 md:py-32">

      {/* Ambient background */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#C6A15B]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#591B26]/5 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="reveal mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#A77B3D]" />
              <p className="text-xs font-bold tracking-[.35em] text-[#A77B3D]">
                WHY CHOOSE US
              </p>
            </div>

            <h2 className="mt-7 text-4xl font-medium leading-tight text-[#210A12] md:text-5xl lg:text-6xl">
              हमारी सेवाएं
              <br />
              <span className="font-serif italic text-[#A77B3D]">
                क्यों चुनें
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-[#75666A] md:text-base">
            पूजा की आवश्यकता से लेकर तैयारी तक, स्पष्ट जानकारी और
            व्यक्तिगत संवाद के साथ प्रक्रिया को सरल बनाने का प्रयास।
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ number, title, description, Icon }) => (
            <article
              key={number}
              className="reveal group relative flex min-h-[330px] flex-col overflow-hidden border border-[#C6A15B]/25 bg-white/60 p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#A77B3D]/70 hover:bg-[#EFE7DA] md:p-8"
            >
              {/* Background number */}
              <span className="pointer-events-none absolute -right-3 -top-8 font-serif text-[130px] font-light leading-none text-[#C6A15B]/[0.07] transition-transform duration-700 group-hover:translate-x-2 group-hover:translate-y-2">
                {number}
              </span>

              {/* Top row */}
              <div className="relative flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center border border-[#C6A15B]/40 bg-[#210A12] transition-all duration-500 group-hover:bg-[#591B26]">
                  <Icon
                    size={23}
                    strokeWidth={1.4}
                    className="text-[#D6B477] transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                <span className="font-serif text-2xl text-[#A77B3D]/70">
                  {number}
                </span>
              </div>

              {/* Content */}
              <div className="relative mt-auto pt-12">
                <span className="mb-4 block h-px w-10 bg-[#C6A15B] transition-all duration-500 group-hover:w-16" />

                <h3 className="text-xl font-semibold leading-relaxed text-[#210A12]">
                  {title}
                </h3>

                <p className="mt-4 text-sm leading-8 text-[#75666A]">
                  {description}
                </p>
              </div>

              {/* Hover detail */}
              <ArrowUpRight
                size={19}
                className="absolute bottom-8 right-7 text-[#A77B3D] opacity-0 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
              />
            </article>
          ))}
        </div>

        {/* Bottom detail */}
        <div className="mt-14 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#C6A15B]/50" />
          <p className="text-[10px] tracking-[.3em] text-[#A77B3D]">
            PERSONAL ATTENTION · CLEAR GUIDANCE · DIRECT CONTACT
          </p>
          <span className="h-px w-12 bg-[#C6A15B]/50" />
        </div>
      </div>
    </section>
  );
}
