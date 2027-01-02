
import { Link } from "react-router-dom";
import { createWhatsAppUrl, site, services } from "../../data/site";
import {
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#210A12] text-[#F7F2E9]">

      {/* Ambient lighting */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#A77B3D]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-[#591B26]/50 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Top decorative line */}
        <div className="flex items-center gap-5 py-8">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C6A15B]/50" />
          <span className="font-serif text-2xl text-[#D6B477]">ॐ</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C6A15B]/50" />
        </div>

        {/* Footer grid */}
        <div className="grid gap-14 pb-16 pt-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">

          {/* Brand */}
          <div>
            <div className="flex h-16 w-16 items-center justify-center border border-[#C6A15B]/50 bg-[#591B26]">
              <span className="font-serif text-4xl text-[#D6B477]">ॐ</span>
            </div>

            <h2 className="mt-6 font-serif text-2xl font-semibold tracking-wide text-[#F7F2E9]">
              {site.name}
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-8 text-[#D4C4B9]">
              उज्जैन में वैदिक पूजा और कुंडली परामर्श की जानकारी एवं
              व्यक्तिगत बुकिंग सहायता।
            </p>

            <div className="mt-7 flex items-center gap-3 text-xs tracking-wider text-[#D6B477]">
              <MapPin size={15} strokeWidth={1.5} />
              <span>{site.city}, {site.state}</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-7 text-xs font-bold tracking-[.25em] text-[#D6B477]">
              पूजा सेवाएं
            </h3>

            <div className="flex flex-col gap-4">
              {services.slice(0, 6).map((item) => (
                <Link
                  key={item.slug}
                  to={`/${item.slug}`}
                  className="group flex w-fit items-center gap-2 text-sm text-[#D4C4B9] transition-colors duration-300 hover:text-[#D6B477]"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-xs font-bold tracking-[.25em] text-[#D6B477]">
              संपर्क करें
            </h3>

            <div className="flex flex-col gap-5">
              <a
                href={`tel:${site.phone}`}
                className="group flex items-start gap-3 text-sm text-[#D4C4B9] transition-colors hover:text-[#D6B477]"
              >
                <Phone size={17} className="mt-0.5 text-[#C6A15B]" />
                <span>{site.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${site.email}`}
                className="group flex items-start gap-3 break-all text-sm text-[#D4C4B9] transition-colors hover:text-[#D6B477]"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#C6A15B]" />
                <span>{site.email}</span>
              </a>

              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-3 border border-[#C6A15B]/50 px-5 py-3 text-xs font-semibold tracking-wider text-[#D6B477] transition-all duration-300 hover:bg-[#C6A15B] hover:text-[#210A12]"
              >
                <MessageCircle size={16} />
                WhatsApp पर संपर्क
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Information */}
          <div>
            <h3 className="mb-7 text-xs font-bold tracking-[.25em] text-[#D6B477]">
              महत्वपूर्ण जानकारी
            </h3>

            <div className="flex flex-col gap-4">
              {[
                ["/pujas", "सभी पूजा सेवाएं"],
                ["/gallery", "गैलरी"],
                ["/privacy-policy", "गोपनीयता नीति"],
                ["/terms", "सेवा की शर्तें"],
                ["/disclaimer", "अस्वीकरण"],
              ].map(([path, label]) => (
                <Link
                  key={path}
                  to={path}
                  className="w-fit text-sm text-[#D4C4B9] transition-colors duration-300 hover:translate-x-1 hover:text-[#D6B477]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C6A15B]/25 py-7">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-[#BBA9A0]">
              © {new Date().getFullYear()} {site.nameEn}. All rights reserved.
            </p>

            <div className="flex items-center gap-2 text-xs tracking-wider text-[#D6B477]">
              <MapPin size={13} />
              <span>{site.city}, {site.state}</span>
            </div>

            <p className="text-[10px] tracking-[.2em] text-[#9D8580]">
              श्रद्धा · परंपरा · मार्गदर्शन
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
