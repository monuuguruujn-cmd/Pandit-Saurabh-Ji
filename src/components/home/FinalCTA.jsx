
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { createWhatsAppUrl } from "../../data/site";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-[#210A12] px-6 py-28 text-center text-[#F7F2E9] md:py-40">

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-[#C6A15B]/10 blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#591B26]/50 blur-[140px]" />

      {/* Decorative Om */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <span className="select-none font-serif text-[19rem] text-[#C6A15B]/[0.045] md:text-[30rem]">
          ॐ
        </span>
      </div>

      {/* Decorative border */}
      <div className="pointer-events-none absolute inset-5 border border-[#C6A15B]/15 md:inset-10" />
      <div className="pointer-events-none absolute inset-7 border border-[#C6A15B]/10 md:inset-12" />

      <div className="reveal relative z-10 mx-auto max-w-4xl">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#C6A15B]" />
          <p className="text-[10px] font-bold tracking-[.4em] text-[#D6B477] md:text-xs">
            PUJA & CONSULTATION
          </p>
          <span className="h-px w-12 bg-[#C6A15B]" />
        </div>

        {/* Decorative symbol */}
        <div className="mx-auto mt-9 flex h-16 w-16 items-center justify-center rounded-full border border-[#C6A15B]/40 bg-[#591B26]/30">
          <Sparkles size={25} strokeWidth={1.2} className="text-[#D6B477]" />
        </div>

        {/* Heading */}
        <h2 className="mt-9 text-4xl font-medium leading-[1.4] md:text-6xl lg:text-7xl">
          अपनी आवश्यकता पर
          <br />
          <span className="font-serif italic text-[#D6B477]">
            व्यक्तिगत चर्चा करें
          </span>
        </h2>

        {/* Divider */}
        <div className="my-8 flex items-center justify-center gap-3">
          <span className="h-px w-12 bg-[#C6A15B]/50" />
          <span className="text-sm text-[#C6A15B]">✦</span>
          <span className="h-px w-12 bg-[#C6A15B]/50" />
        </div>

        {/* Description */}
        <p className="mx-auto max-w-xl text-sm leading-9 text-[#E8DCCB]/65 md:text-base">
          पूजा का प्रकार, नाम, गोत्र, जन्म विवरण और उपलब्ध तिथि
          WhatsApp पर साझा करें। आवश्यक जानकारी और तैयारी के
          संबंध में व्यक्तिगत रूप से चर्चा करें।
        </p>

        {/* CTA */}
        <div className="mt-11 flex justify-center">
          <a
            href={createWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 border border-[#D6B477] bg-[#C6A15B] px-8 py-5 text-sm font-bold text-[#210A12] shadow-[0_10px_40px_rgba(198,161,91,0.12)] transition-all duration-500 hover:-translate-y-1 hover:bg-[#E1C38C] hover:shadow-[0_15px_50px_rgba(198,161,91,0.25)] md:px-10"
          >
            <MessageCircle size={19} />
            WhatsApp पर संपर्क करें
            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </a>
        </div>

        {/* Bottom note */}
        <p className="mt-8 text-[10px] tracking-[.25em] text-[#D6B477]/50">
          UJJAIN · VEDIC PUJA · PERSONAL CONSULTATION
        </p>
      </div>
    </section>
  );
}
