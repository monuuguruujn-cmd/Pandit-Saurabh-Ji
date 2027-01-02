
import { useEffect, useState } from "react";

export default function Loading() {
  const [exiting, setExiting] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => setExiting(true), 650);
    const removeTimer = window.setTimeout(() => setVisible(false), 950);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`luxury-loader fixed inset-0 z-[99999] flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#17070D] text-[#F7F2E9] transition-opacity duration-300 motion-reduce:transition-none ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      role="status"
      aria-label="लोड हो रहा है"
      aria-live="polite"
      aria-hidden={exiting}
    >
      <style>{`
        .luxury-loader {
          --gold: #C6A15B;
        }

        @keyframes loaderEntrance {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes loaderLine {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        @keyframes loaderShine {
          from { left: -30%; }
          to { left: 110%; }
        }

        @keyframes loaderText {
          0%, 100% { opacity: .45; }
          50% { opacity: 1; }
        }

        @keyframes loaderGlow {
          0%, 100% {
            opacity: .15;
            transform: scale(.95);
          }
          50% {
            opacity: .35;
            transform: scale(1.08);
          }
        }

        @keyframes loaderParticle {
          0% {
            transform: translateY(20px);
            opacity: 0;
          }
          30% { opacity: .7; }
          100% {
            transform: translateY(-90px);
            opacity: 0;
          }
        }

        .loader-content {
          animation: loaderEntrance .4s cubic-bezier(.2,.8,.2,1) both;
        }

        .loader-progress {
          transform-origin: left;
          animation: loaderLine .8s cubic-bezier(.16,1,.3,1) forwards;
        }

        .loader-shine {
          animation: loaderShine 2s ease-in-out infinite;
        }

        .loader-welcome {
          animation: loaderText 2.5s ease-in-out infinite;
        }

        .loader-glow {
          animation: loaderGlow 5s ease-in-out infinite;
        }

        .loader-particle {
          animation: loaderParticle 4s ease-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .luxury-loader *,
          .luxury-loader *::before {
            animation: none !important;
          }

          .loader-progress {
            transform: scaleX(1);
          }
        }
      `}</style>

      {/* BACKGROUND GLOW */}
      <div className="loader-glow pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B542C]/20 blur-[120px]" />

      {/* BACKGROUND TEXTURE */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")",
        }}
      />

      {/* FLOATING PARTICLES */}
      {Array.from({ length: 12 }).map((_, index) => (
        <span
          key={index}
          className="loader-particle pointer-events-none absolute h-1 w-1 rounded-full bg-[#D6B477]"
          style={{
            left: `${8 + index * 8}%`,
            top: `${45 + (index % 4) * 10}%`,
            animationDelay: `${index * 0.35}s`,
          }}
        />
      ))}

      {/* MAIN CONTENT */}
      <div className="loader-content relative z-10 w-full max-w-2xl px-6 text-center">

        {/* TOP BRAND LABEL */}
        <div className="mb-12 flex items-center justify-center gap-4 sm:mb-16">
          <span className="h-px w-9 bg-[#C6A15B]/70 sm:w-14" />

          <span className="text-[9px] font-medium uppercase tracking-[.4em] text-[#D6B477]">
            The Sacred Experience
          </span>

          <span className="h-px w-9 bg-[#C6A15B]/70 sm:w-14" />
        </div>

        {/* MAIN SYMBOL */}
        <div className="relative mx-auto mb-8 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <div className="absolute inset-0 border border-[#C6A15B]/30 rotate-45" />

          <div className="absolute inset-3 border border-[#C6A15B]/20 rotate-45" />

          <span className="relative font-serif text-6xl text-[#E6C78F] sm:text-7xl">
            ॐ
          </span>
        </div>

        {/* HINDI BRAND */}
        <h1 className="font-serif text-3xl font-medium tracking-wide text-[#F7F2E9] sm:text-5xl">
          पंडित सौरभ जी
        </h1>

        <p className="mt-4 font-serif text-sm tracking-wider text-[#D6B477] sm:text-base">
          ॥ श्री महाकालेश्वराय नमः ॥
        </p>

        {/* DECORATIVE DIVIDER */}
        <div className="mx-auto my-9 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-[#C6A15B]/50" />
          <span className="text-sm text-[#C6A15B]">✦</span>
          <span className="h-px w-10 bg-[#C6A15B]/50" />
        </div>

        {/* LOCATION */}
        <p className="text-[9px] font-medium uppercase tracking-[.35em] text-white/50">
          Ujjain · Madhya Pradesh · India
        </p>

        {/* PROGRESS BAR */}
        <div className="mx-auto mt-12 w-full max-w-[260px] sm:max-w-[320px]">

          <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
            <div className="loader-progress absolute inset-y-0 left-0 w-full bg-[#C6A15B]" />

            <div className="loader-shine absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/80 to-transparent" />
          </div>

          <div className="mt-4 flex items-center justify-between">
            

            <span className="text-[9px] tracking-widest text-white/40">
              ॐ
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="absolute bottom-7 left-0 w-full px-5 text-center">
        <p className="font-serif text-xs italic tracking-widest text-[#C6A15B]/60">
          ॥ हर हर महादेव ॥
        </p>
      </div>
    </div>
  );
}
