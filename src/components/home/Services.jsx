import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { services } from "../../data/site";

gsap.registerPlugin(ScrollTrigger);

const featuredServices = services.slice(0, 4);
const serviceCards = [
  ...featuredServices.map((service) => ({
    ...service,
    to: `/${service.slug}`,
    type: "service",
  })),
  {
    name: "View All Pujas",
    enName: "Explore the complete collection",
    short: "सभी उपलब्ध पूजा एवं धार्मिक अनुष्ठानों की जानकारी देखें।",
    to: "/pujas",
    type: "all",
  },
];

function ServiceOrbitCard({ card, index, cardRef }) {
  const isAllPujas = card.type === "all";

  return (
    <Link
      ref={cardRef}
      to={card.to}
      className={`service-orbit-card${isAllPujas ? " service-orbit-all-card" : ""}`}
      aria-label={
        isAllPujas
          ? "सभी पूजा सेवाएं देखें"
          : `${card.name} के विवरण देखें`
      }
    >
      {card.image && (
        <img
          className="service-orbit-image"
          src={card.image}
          alt=""
          loading={index === 0 ? "eager" : "lazy"}
          width="1600"
          height="1000"
        />
      )}
      <span className="service-orbit-shade" aria-hidden="true" />

      {isAllPujas ? (
        <span className="service-orbit-all-copy">
          <Sparkles className="service-orbit-sparkle" size={22} />
          <span className="service-orbit-eyebrow">DISCOVER MORE</span>
          <span className="service-orbit-all-title">View All Pujas</span>
          <span className="service-orbit-description">{card.short}</span>
          <span className="service-orbit-link">
            VIEW ALL PUJAS <ArrowRight size={16} />
          </span>
        </span>
      ) : (
        <>
          <span className="service-orbit-number" aria-hidden="true">
            PUJA {String(index + 1).padStart(2, "0")}
          </span>
          <span className="service-orbit-copy">
            <span className="service-orbit-eyebrow">{card.enName}</span>
            <span className="service-orbit-title">{card.name}</span>
            <span className="service-orbit-description">{card.short}</span>
            <span className="service-orbit-link">
              EXPLORE PUJA <ArrowUpRight size={16} />
            </span>
          </span>
          <span className="service-orbit-om" aria-hidden="true">ॐ</span>
        </>
      )}
    </Link>
  );
}

export default function Services() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const cardRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const stageCount = serviceCards.length;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const cards = cardRefs.current.slice(0, stageCount).filter(Boolean);

    if (!section || !pin || cards.length !== stageCount) return undefined;

    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          section.classList.add("is-orbiting");
          activeIndexRef.current = 0;
          setActiveIndex(0);

          const progress = { value: 0 };
          const renderOrbit = (rawProgress) => {
            const value = gsap.utils.clamp(0, cards.length - 1, rawProgress);
            const focusedIndex = Math.round(value);
            const isCompact = pin.clientWidth < 900;
            const radiusX = Math.min(pin.clientWidth * (isCompact ? 0.08 : 0.1), isCompact ? 36 : 128);
            const radiusY = Math.min(pin.clientHeight * (isCompact ? 0.18 : 0.25), isCompact ? 160 : 250);

            if (activeIndexRef.current !== focusedIndex) {
              activeIndexRef.current = focusedIndex;
              setActiveIndex(focusedIndex);
            }

            cards.forEach((card, index) => {
              const angle = ((index - value) * Math.PI * 2) / cards.length;
              const sine = Math.sin(angle);
              const depth = (Math.cos(angle) + 1) / 2;
              const isFocused = Math.abs(index - value) < 0.5;

              card.tabIndex = isFocused ? 0 : -1;
              gsap.set(card, {
                xPercent: -50,
                yPercent: -50,
                x: Math.sin(angle * 2) * radiusX,
                y: sine * radiusY,
                scale: 0.72 + depth * 0.28,
                rotation: sine * 2,
                autoAlpha: 0.04 + depth * depth * 0.96,
                zIndex: Math.round(10 + depth * 100),
                pointerEvents: isFocused ? "auto" : "none",
              });
            });
          };

          renderOrbit(0);

          const timeline = gsap.timeline();
          timeline.to(progress, {
            value: cards.length - 1,
            duration: cards.length - 1,
            ease: "none",
            onUpdate: () => renderOrbit(progress.value),
          });

          ScrollTrigger.create({
            trigger: section,
            animation: timeline,
            start: "top top",
            end: () => {
              const stageLength = window.innerWidth < 900
                ? Math.max(420, window.innerHeight * 0.75)
                : window.innerHeight;
              return `+=${Math.round(stageLength * (cards.length - 1))}`;
            },
            pin,
            pinSpacing: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          });

          return () => {
            section.classList.remove("is-orbiting");
            cards.forEach((card) => {
              card.tabIndex = 0;
            });
          };
        },
      );
    }, section);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
      media.revert();
    };
  }, [stageCount]);

  return (
    <section
      ref={sectionRef}
      className="service-orbit-section"
      aria-labelledby="service-orbit-heading"
    >
      <div ref={pinRef} className="service-orbit-pin">
        <header className="service-orbit-heading">
          <div className="service-orbit-heading-copy">
            <span className="service-orbit-heading-kicker">
              <span aria-hidden="true" />
              VEDIC RITUALS
            </span>
            <h2 id="service-orbit-heading">
              पवित्र पूजा एवं <em>अनुष्ठान</em>
            </h2>
            <p>अपनी आवश्यकता के अनुसार पूजा एवं वैदिक अनुष्ठान चुनें।</p>
          </div>
          <span className="service-orbit-count" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(stageCount).padStart(2, "0")}
          </span>
        </header>

        <div className="service-orbit-rail" aria-hidden="true" />
        <div className="service-orbit-stage">
          {serviceCards.map((card, index) => (
            <ServiceOrbitCard
              key={card.slug || card.to}
              card={card}
              index={index}
              cardRef={(node) => {
                cardRefs.current[index] = node;
              }}
            />
          ))}
        </div>

        <div className="service-orbit-footer" aria-hidden="true">
          <div className="service-orbit-progress">
            {serviceCards.map((card, index) => (
              <span
                key={card.slug || card.to}
                className={index === activeIndex ? "is-active" : ""}
              />
            ))}
          </div>
          <span>SCROLL TO EXPLORE</span>
        </div>
      </div>
    </section>
  );
}
