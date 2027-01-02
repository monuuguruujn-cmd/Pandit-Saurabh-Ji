
import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Sparkles,
  Phone,
  Flower2,
} from "lucide-react";

import { Link } from "react-router-dom";
import { createWhatsAppUrl, site } from "../../data/site";

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const imageWrapRef = useRef(null);

  const [imageLoaded, setImageLoaded] = useState(false);

  const phoneNumber = site.phone;

  // Image loading with fallback
  useEffect(() => {
    const image = imageRef.current;

    if (!image) return;

    if (image.complete) {
      setImageLoaded(true);
    }

    const fallback = window.setTimeout(() => {
      setImageLoaded(true);
    }, 5000);

    return () => window.clearTimeout(fallback);
  }, []);

  // Desktop mouse parallax
  useEffect(() => {
    const hero = heroRef.current;
    const image = imageRef.current;
    const imageWrap = imageWrapRef.current;

    if (!hero || !image || !imageWrap) return;

    const desktop = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!desktop.matches || reducedMotion.matches) return;

    let animationFrame;

    const handleMove = (event) => {
      const rect = imageWrap.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      cancelAnimationFrame(animationFrame);

      animationFrame = requestAnimationFrame(() => {
        image.style.transform = `
          scale(1.08)
          translate3d(${x * -16}px, ${y * -16}px, 0)
        `;

        imageWrap.style.setProperty(
          "--mouse-x",
          `${event.clientX - rect.left}px`
        );

        imageWrap.style.setProperty(
          "--mouse-y",
          `${event.clientY - rect.top}px`
        );
      });
    };

    const resetImage = () => {
      cancelAnimationFrame(animationFrame);
      image.style.transform = "scale(1.04) translate3d(0, 0, 0)";
    };

    imageWrap.addEventListener("mousemove", handleMove);
    imageWrap.addEventListener("mouseleave", resetImage);

    return () => {
      cancelAnimationFrame(animationFrame);
      imageWrap.removeEventListener("mousemove", handleMove);
      imageWrap.removeEventListener("mouseleave", resetImage);
    };
  }, []);

  const scrollDown = () => {
    const nextSection = heroRef.current?.nextElementSibling;

    if (nextSection) {
      nextSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      className={`sacred-hero relative overflow-hidden bg-[#F7F2E9] text-[#29151A] ${
        imageLoaded ? "is-loaded" : ""
      }`}
    >
      <style>{`
        .sacred-hero {
          --gold: #C6A15B;
          --maroon: #591B26;
        }

        /* LOADER */
        .sacred-loader {
          transition: opacity .8s ease, visibility .8s ease;
        }

        .is-loaded .sacred-loader {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }

        .loader-ring {
          animation: loaderRotate 2.8s linear infinite;
        }

        .loader-om {
          animation: loaderPulse 1.7s ease-in-out infinite;
        }

        /* IMAGE REVEAL */
        .sacred-image {
          opacity: 0;
          transform: scale(1.15);
          transition:
            opacity 1.2s ease,
            transform 1.6s cubic-bezier(.16, 1, .3, 1);
          will-change: transform;
        }

        .is-loaded .sacred-image {
          opacity: 1;
          transform: scale(1.04);
        }

        .image-frame {
          clip-path: inset(0 0 100% 0 round 2px);
          transition: clip-path 1.5s cubic-bezier(.77, 0, .18, 1);
        }

        .is-loaded .image-frame {
          clip-path: inset(0 0 0 0 round 2px);
        }

        /* IMAGE LIGHT */
        .image-light {
          background: radial-gradient(
            420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(230, 199, 143, .22),
            transparent 65%
          );
        }

        /* STAGGERED CONTENT */
        .reveal-item {
          opacity: 0;
          transform: translateY(30px);
        }

        .is-loaded .reveal-1 {
          animation: contentReveal .9s .35s cubic-bezier(.2, .7, .2, 1) forwards;
        }

        .is-loaded .reveal-2 {
          animation: contentReveal 1s .55s cubic-bezier(.2, .7, .2, 1) forwards;
        }

        .is-loaded .reveal-3 {
          animation: contentReveal .9s .8s cubic-bezier(.2, .7, .2, 1) forwards;
        }

        .is-loaded .reveal-4 {
          animation: contentReveal .9s 1s cubic-bezier(.2, .7, .2, 1) forwards;
        }

        .is-loaded .reveal-5 {
          animation: contentReveal .9s 1.2s cubic-bezier(.2, .7, .2, 1) forwards;
        }

        .is-loaded .reveal-image-caption {
          animation: contentReveal .9s 1.4s forwards;
        }

        /* DECORATIVE ELEMENTS */
        .ornament-line {
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 1s .8s ease;
        }

        .is-loaded .ornament-line {
          transform: scaleX(1);
        }

        .floating-mark {
          animation: gentleFloat 4s ease-in-out infinite;
        }

        .scroll-indicator {
          animation: scrollFloat 1.8s ease-in-out infinite;
        }

        /* BUTTONS */
        .contact-button {
          transition:
            transform .35s ease,
            background .35s ease,
            box-shadow .35s ease;
        }

        .contact-button:hover {
          transform: translateY(-4px);
          box-shadow: 0 15px 30px rgba(45, 17, 25, .16);
        }

        .contact-button:active {
          transform: scale(.97);
        }

        /* ANIMATIONS */
        @keyframes contentReveal {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes loaderRotate {
          to { transform: rotate(360deg); }
        }

        @keyframes loaderPulse {
          0%, 100% {
            transform: scale(1);
            opacity: .7;
          }
          50% {
            transform: scale(1.18);
            opacity: 1;
          }
        }

        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-7px); }
        }

        @keyframes scrollFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(7px); }
        }

        /* SMALL MOBILE */
        @media (max-width: 380px) {
          .hero-content {
            padding-left: 18px;
            padding-right: 18px;
          }

          .hero-mantra {
            font-size: 10px;
            padding: 9px 12px;
          }

          .hero-description {
            font-size: 13px;
            line-height: 2;
          }

          .hero-contact {
            font-size: 9px;
            letter-spacing: .08em;
          }

          .hero-image-caption {
            left: 18px;
            right: 18px;
            bottom: 24px;
          }
        }

        /* TABLET */
        @media (min-width: 640px) and (max-width: 1023px) {
          .hero-image-caption {
            bottom: 36px;
          }
        }

        /* ACCESSIBILITY */
        @media (prefers-reduced-motion: reduce) {
          .sacred-hero *,
          .sacred-hero *::before,
          .sacred-hero *::after {
            animation: none !important;
            transition: none !important;
            scroll-behavior: auto !important;
          }

          .reveal-item {
            opacity: 1;
            transform: none;
          }

          .image-frame {
            clip-path: none;
          }

          .sacred-image {
            opacity: 1;
            transform: none;
          }

          .ornament-line {
            transform: none;
          }
        }
      `}</style>

      {/* LOADING SCREEN */}
      <div className="sacred-loader absolute inset-0 z-50 flex items-center justify-center bg-[#210A12]">
        <div className="flex flex-col items-center">
          <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
            <div className="loader-ring absolute inset-0 rounded-full border border-[#D6B477]/20 border-t-[#D6B477]" />
            <div className="absolute inset-2 rounded-full border border-[#D6B477]/30" />

            <span className="loader-om font-serif text-5xl text-[#E6C78F]">
              ॐ
            </span>
          </div>

          <p className="mt-7 font-serif text-xl text-white sm:text-2xl">
            पं. सौरभ गुरु
          </p>

          <p className="mt-2 text-center text-[9px] uppercase tracking-[.3em] text-[#D6B477]">
            Welcome to Sacred Ujjain
          </p>
        </div>
      </div>

      {/* MAIN HERO */}
      <div className="mx-auto grid w-full max-w-[1600px] lg:min-h-[760px] lg:grid-cols-[.92fr_1.08fr] xl:min-h-[820px]">

        {/* LEFT CONTENT */}
        <div className="hero-content relative order-2 flex flex-col justify-center px-5 pb-12 pt-12 sm:px-10 sm:pb-16 sm:pt-16 lg:order-1 lg:px-10 lg:py-16 xl:px-16 2xl:px-20">

          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#C6A15B]/10 blur-[100px]" />

          <div className="relative z-10">

            {/* KICKER */}
            <div className="reveal-item reveal-1 mb-6 inline-flex items-center gap-3 sm:mb-7">
              <span className="h-px w-8 bg-[#B18A50] sm:w-10" />

              <span className="text-[9px] font-bold uppercase tracking-[.22em] text-[#947344] sm:text-[10px] sm:tracking-[.3em]">
                A Sacred Experience in Ujjain
              </span>
            </div>

            {/* MANTRA */}
            <div className="hero-mantra reveal-item reveal-1 mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D8C9AC] bg-white/70 px-3 py-2.5 sm:gap-3 sm:px-4">
              <Flower2 size={15} className="shrink-0 text-[#A77B3D]" />

              <span className="text-[11px] tracking-wide text-[#715B3D] sm:text-xs sm:tracking-wider">
                ॥ श्री महाकालेश्वराय नमः ॥
              </span>
            </div>

            {/* HEADLINE */}
            <h1 className="reveal-item reveal-2 max-w-[720px] font-serif text-[clamp(2.35rem,7vw,5.7rem)] font-medium leading-[1.2] tracking-tight text-[#351B20]">
              महाकाल की
              <span className="block italic text-[#A77B3D]">
                पावन नगरी में
              </span>
              दिव्य अनुष्ठान।
            </h1>

            {/* ORNAMENT */}
            <div className="my-6 flex items-center gap-3 sm:my-8">
              <span className="ornament-line h-px w-12 bg-[#C6A15B] sm:w-16" />
              <span className="floating-mark font-serif text-xl text-[#A77B3D]">
                ॐ
              </span>
              <span className="ornament-line h-px w-12 bg-[#C6A15B] sm:w-16" />
            </div>

            {/* PANDIT IDENTITY */}
            <div className="reveal-item reveal-3">
              <p className="font-serif text-2xl text-[#591B26] sm:text-3xl">
                पं. सौरभ गुरु
              </p>

              <p className="mt-2 text-[9px] font-semibold uppercase tracking-[.17em] text-[#947344] sm:text-[10px] sm:tracking-[.2em]">
                वैदिक पूजा एवं ज्योतिष सेवाएँ
              </p>
            </div>

            {/* DESCRIPTION */}
            <p className="hero-description reveal-item reveal-3 mt-5 max-w-[510px] text-sm leading-8 text-[#70675D] sm:mt-6 sm:text-base sm:leading-9">
              श्रद्धा, परंपरा और वैदिक विधि-विधान के साथ
              उज्जैन में धार्मिक पूजा, अनुष्ठान एवं
              ज्योतिषीय परामर्श के लिए संपर्क करें।
            </p>

            {/* LOCATION */}
            <div className="reveal-item reveal-4 mt-5 flex items-center gap-2 text-[11px] text-[#8A765D] sm:mt-6 sm:text-xs">
              <MapPin size={15} className="shrink-0 text-[#A77B3D]" />
              Ujjain, Madhya Pradesh, India
            </div>

            {/* CONTACT BUTTONS */}
            <div className="reveal-item reveal-4 mt-7 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:flex sm:flex-wrap sm:gap-3">

              {phoneNumber && (
                <a
                  href={`tel:${phoneNumber}`}
                  className="contact-button hero-contact inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-sm bg-[#591B26] px-5 py-4 text-[10px] font-bold uppercase tracking-[.12em] text-white sm:w-auto sm:min-w-[160px] sm:tracking-[.14em]"
                >
                  <Phone size={16} />
                  Call Now
                  <ArrowRight size={14} />
                </a>
              )}

              <a
                href={createWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-button hero-contact inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-sm border border-[#B9A88E] bg-white/70 px-5 py-4 text-[10px] font-bold uppercase tracking-[.12em] text-[#591B26] hover:bg-[#591B26] hover:text-white sm:w-auto sm:min-w-[165px] sm:tracking-[.14em]"
              >
                <MessageCircle size={16} />
                WhatsApp
                <ArrowUpRight size={14} />
              </a>
            </div>

            {/* EXPLORE LINK */}
            <div className="reveal-item reveal-5 mt-5">
              <Link
                to="/pujas"
                className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.18em] text-[#947344] transition-colors hover:text-[#591B26]"
              >
                Explore Our Pujas

                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6A15B]/60 transition-all group-hover:border-[#591B26] group-hover:bg-[#591B26] group-hover:text-white">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          </div>

          {/* BOTTOM MESSAGE */}
          <div className="reveal-item reveal-5 relative z-10 mt-10 flex items-center gap-3 border-t border-[#D9D0C1] pt-5 sm:mt-12">
            <span className="h-px w-8 bg-[#C6A15B]" />

            <p className="font-serif text-sm italic text-[#947344]">
              ॥ हर हर महादेव ॥
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div
          ref={imageWrapRef}
          className="image-frame relative order-1 h-[clamp(360px,62svh,650px)] min-h-[360px] overflow-hidden bg-[#210A12] sm:h-[560px] lg:order-2 lg:h-full lg:min-h-[760px] xl:min-h-[820px]"
          style={{
            "--mouse-x": "50%",
            "--mouse-y": "50%",
          }}
        >
          <img
            ref={imageRef}
            src="/images/hero.png"
            alt="उज्जैन की आध्यात्मिक नगरी"
            fetchpriority="high"
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageLoaded(true)}
            className="sacred-image absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* IMAGE OVERLAYS */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#210A12]/80 via-[#210A12]/10 to-[#210A12]/20" />

          <div className="absolute inset-0 bg-gradient-to-r from-[#210A12]/15 to-transparent" />

          {/* MOUSE LIGHT */}
          
          {/* IMAGE BOTTOM CAPTION */}
          <div className="hero-image-caption reveal-item reveal-image-caption absolute bottom-7 left-5 right-5 z-20 sm:bottom-12 sm:left-10 sm:right-10 lg:bottom-16 lg:left-14">
            <p className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#E6C78F] sm:text-[10px] sm:tracking-[.3em]">
              Faith · Tradition · Devotion
            </p>

            <p className="mt-3 max-w-[500px] font-serif text-[clamp(2rem,5vw,3.75rem)] leading-tight text-white">
              Experience the
              <span className="block italic text-[#E6C78F]">
                Divine Spirit.
              </span>
            </p>

            <div className="mt-5 flex items-center gap-3 sm:mt-6">
              <span className="h-px w-10 bg-[#E6C78F] sm:w-12" />

              <span className="text-[8px] uppercase tracking-[.16em] text-white/80 sm:text-[9px] sm:tracking-[.2em]">
                Ujjain · Madhya Pradesh
              </span>
            </div>
          </div>

          {/* DECORATIVE LINE */}
          <div className="absolute bottom-0 right-8 top-0 hidden w-px bg-white/20 lg:block" />
        </div>
      </div>

      {/* BOTTOM EXPERIENCE STRIP */}
      <div className="border-t border-[#DDD2C1] bg-[#F1EADF]">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-5 py-5 text-center sm:flex-row sm:flex-wrap sm:px-8 sm:text-left lg:px-16">

          <p className="text-[9px] font-semibold uppercase tracking-[.16em] text-[#927B5C] sm:tracking-[.2em]">
            A journey of faith and devotion
          </p>

          <button
            type="button"
            onClick={scrollDown}
            className="group flex items-center gap-3 text-[9px] font-bold uppercase tracking-[.2em] text-[#591B26]"
          >
            Discover More

            <span className="scroll-indicator flex h-8 w-8 items-center justify-center rounded-full border border-[#B9A88E] transition-colors group-hover:bg-[#591B26] group-hover:text-white">
              <ArrowDownRight size={15} />
            </span>
          </button>

          <p className="font-serif text-base italic text-[#947344]">
            ॥ हर हर महादेव ॥
          </p>
        </div>
      </div>
    </section>
  );
}
