import { BookOpen, MapPin, Phone } from "lucide-react";
import { site } from "../../data/site";

const details = [
  {
    label: "स्थान",
    value: `${site.city}, ${site.state}`,
    Icon: MapPin,
  },
  {
    label: "पूजा एवं परामर्श",
    value: "वैदिक अनुष्ठान · ज्योतिष",
    Icon: BookOpen,
  },
  {
    label: "सीधा संपर्क",
    value: site.phoneDisplay,
    href: `tel:${site.phone}`,
    Icon: Phone,
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="स्थान, सेवाएं और संपर्क जानकारी"
      className="border-y border-[#C6A15B]/20 bg-[#F8F3E9] px-5"
    >
      <div className="mx-auto grid max-w-7xl divide-y divide-[#C6A15B]/20 md:grid-cols-3 md:divide-x md:divide-y-0">
        {details.map(({ label, value, href, Icon }) => (
          <div
            key={label}
            className="flex min-h-20 items-center gap-4 py-4 md:justify-center md:px-6 md:py-5"
          >
            <Icon
              aria-hidden="true"
              size={20}
              strokeWidth={1.5}
              className="shrink-0 text-[#A77B3D]"
            />
            <span className="grid gap-1">
              <span className="text-[9px] font-bold tracking-[.18em] text-[#A77B3D]">
                {label}
              </span>
              {href ? (
                <a
                  href={href}
                  className="text-sm font-medium text-[#351B20] hover:text-[#956D32]"
                >
                  {value}
                </a>
              ) : (
                <span className="text-sm font-medium text-[#351B20]">
                  {value}
                </span>
              )}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
