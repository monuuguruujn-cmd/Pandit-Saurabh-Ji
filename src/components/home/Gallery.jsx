import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { gallery } from "../../data/site";

const orbitPositions = [
  { x: 0, y: 0, rotation: 0 },
  { x: -0.36, y: -0.36, rotation: -12 },
  { x: -0.19, y: -0.46, rotation: -7 },
  { x: 0.08, y: -0.48, rotation: 4 },
  { x: 0.32, y: -0.38, rotation: 11 },
  { x: 0.39, y: -0.1, rotation: 14 },
  { x: 0.37, y: 0.22, rotation: 11 },
  { x: 0.16, y: 0.43, rotation: 5 },
  { x: -0.19, y: 0.43, rotation: -8 },
  { x: -0.39, y: 0.12, rotation: -13 },
];

export default function Gallery() {
  const items = gallery;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const stageRef = useRef(null);
  const mainImageRef = useRef(null);
  const photoRefs = useRef([]);
  const layoutRef = useRef(null);
  const activeImage = items[activeIndex];

  useLayoutEffect(() => {
    const stage = stageRef.current;
    const photos = photoRefs.current.slice(0, items.length).filter(Boolean);

    if (!stage || photos.length !== items.length || !items.length) {
      return undefined;
    }

    const media = gsap.matchMedia();
    media.add(
      {
        reduced: "(prefers-reduced-motion: reduce)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        const applyLayout = (animate = false) => {
          const { width, height } = stage.getBoundingClientRect();
          if (!width || !height) return;

          const compact = width < 640;
          const tablet = width < 1024;
          const xScale = compact ? 0.9 : tablet ? 0.8 : 0.86;
          const yScale = compact ? 0.76 : tablet ? 0.8 : 0.84;

          photos.forEach((photo, index) => {
            const slot =
              (index - activeIndexRef.current + items.length) % items.length;
            const position = orbitPositions[slot] || orbitPositions[0];
            const isActive = slot === 0;
            const values = {
              xPercent: -50,
              yPercent: -50,
              x: position.x * width * xScale,
              y: position.y * height * yScale,
              rotation: position.rotation,
              scale: isActive ? 0.12 : 1,
              autoAlpha: isActive ? 0 : 1,
              zIndex: isActive ? 1 : 30 + slot,
              pointerEvents: isActive ? "none" : "auto",
            };

            photo.tabIndex = isActive ? -1 : 0;

            if (animate && conditions.motion) {
              gsap.to(photo, {
                ...values,
                duration: 0.78,
                delay: Math.min(index * 0.018, 0.14),
                ease: "power3.inOut",
                overwrite: "auto",
              });
            } else {
              gsap.set(photo, values);
            }
          });
        };

        layoutRef.current = applyLayout;
        applyLayout();

        let resizeObserver;
        const handleResize = () => applyLayout();
        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(handleResize);
          resizeObserver.observe(stage);
        } else {
          window.addEventListener("resize", handleResize);
        }

        return () => {
          layoutRef.current = null;
          resizeObserver?.disconnect();
          window.removeEventListener("resize", handleResize);
          gsap.killTweensOf(photos);
          photos.forEach((photo) => {
            photo.tabIndex = 0;
          });
        };
      },
    );

    return () => media.revert();
  }, [items.length]);

  useLayoutEffect(() => {
    activeIndexRef.current = activeIndex;
    layoutRef.current?.(true);

    const image = mainImageRef.current;
    if (!image) return undefined;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        image,
        { autoAlpha: 0.35, scale: 1.045, y: 10 },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
        },
      );
      return () => tween.kill();
    });

    return () => media.revert();
  }, [activeIndex]);

  if (!items.length) return null;

  const selectImage = (index) => setActiveIndex(index);
  const previousImage = () => {
    setActiveIndex((index) => (index - 1 + items.length) % items.length);
  };
  const nextImage = () => {
    setActiveIndex((index) => (index + 1) % items.length);
  };

  return (
    <section className="gallery-showcase relative overflow-hidden bg-[#F7F2E9] px-5 py-20 md:px-8 md:py-28">
      <div className="pointer-events-none absolute -left-40 top-12 h-[420px] w-[420px] rounded-full bg-[#C6A15B]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[460px] w-[460px] rounded-full bg-[#591B26]/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-6 md:mb-4">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-12 bg-[#A77B3D]" />
              <p className="text-xs font-bold tracking-[.35em] text-[#A77B3D]">
                SACRED MOMENTS
              </p>
            </div>

            <h2 className="mt-6 text-4xl font-medium text-[#210A12] md:text-6xl">
              पूजा{" "}
              <span className="font-serif italic text-[#A77B3D]">गैलरी</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-8 text-[#75666A]">
              पूजा एवं धार्मिक अनुष्ठानों से जुड़े कुछ विशेष क्षण।
            </p>
          </div>

          <Link
            to="/gallery"
            className="group inline-flex items-center gap-3 border-b border-[#A77B3D] pb-3 text-sm font-semibold text-[#956D32] transition-colors hover:text-[#210A12]"
          >
            पूरी गैलरी देखें
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-2"
            />
          </Link>
        </div>

        <div ref={stageRef} className="gallery-interactive-stage">
          <svg
            className="gallery-orbit-path"
            viewBox="0 0 1000 600"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 360 52 C 700 10 900 105 932 300 C 900 495 700 590 360 548" />
          </svg>
          <div className="gallery-center-glow" aria-hidden="true" />

          <Link
            to="/gallery"
            className="gallery-featured-frame"
            aria-label="पूरी पूजा गैलरी देखें"
          >
            <div className="gallery-featured-image-wrap">
              <img
                ref={mainImageRef}
                src={`/images/${activeImage[0]}`}
                alt={activeImage[1]}
                width="600"
                height="760"
                loading="lazy"
                className="gallery-featured-image"
              />
              <div className="gallery-featured-shade" />
              <div className="gallery-featured-caption">
                <span>
                  <Sparkles size={12} />
                  SACRED MOMENTS
                </span>
                <h3>{activeImage[1]}</h3>
              </div>
            </div>
            <div className="gallery-featured-meta">
              <span>
                UJJAIN · {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </div>
          </Link>

          {items.map(([file, alt], index) => (
            <button
              key={file}
              ref={(node) => {
                photoRefs.current[index] = node;
              }}
              type="button"
              onClick={() => selectImage(index)}
              aria-label={`तस्वीर ${index + 1}: ${alt}`}
              aria-pressed={activeIndex === index}
              className="gallery-orbit-photo"
            >
              <span className="gallery-orbit-photo-image">
                <img
                  src={`/images/${file}`}
                  alt=""
                  width="240"
                  height="300"
                  loading="lazy"
                  draggable="false"
                />
              </span>
              <span className="gallery-orbit-photo-number">
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

        <div className="gallery-controls">
          <button
            type="button"
            onClick={previousImage}
            aria-label="पिछली तस्वीर"
            className="gallery-control-button"
          >
            <ChevronLeft size={19} />
          </button>

          <div className="gallery-pagination" aria-label="तस्वीर चुनें">
            {items.map(([file], index) => (
              <button
                key={file}
                type="button"
                onClick={() => selectImage(index)}
                aria-label={`तस्वीर ${index + 1} चुनें`}
                aria-pressed={activeIndex === index}
                className={`gallery-pagination-dot${activeIndex === index ? " is-active" : ""}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={nextImage}
            aria-label="अगली तस्वीर"
            className="gallery-control-button"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        <p className="gallery-count" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(items.length).padStart(2, "0")}
        </p>

        <div className="mt-12 flex items-center justify-center gap-4">
          <span className="h-px w-12 bg-[#C6A15B]/50" />
          <p className="text-[10px] tracking-[.3em] text-[#A77B3D]">
            SACRED TRADITIONS · UJJAIN
          </p>
          <span className="h-px w-12 bg-[#C6A15B]/50" />
        </div>
      </div>
    </section>
  );
}
