import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Maximize2,
  Play,
  X,
} from "lucide-react";
import { gallery, services } from "../data/site";
import { SEO } from "../seo/SEO";
import { galleryImages, galleryVideos } from "virtual:site-media";

const imageDescriptions = new Map([
  ...services.map((service) => [
    service.image.split("/").pop(),
    `${service.name} से संबंधित दृश्य`,
  ]),
  ...gallery,
  ["diya.webp", "पूजा में प्रज्वलित दीप"],
  ["kundali-chart.webp", "कुंडली चार्ट"],
  ["pandit-ji.png", "पंडित जी की तस्वीर"],
  ["pandit-ji.webp", "पंडित जी की तस्वीर"],
]);

function mediaName(file) {
  const basename = file.split("/").pop() || file;
  return basename
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function imageAlt(file) {
  return imageDescriptions.get(file.split("/").pop()) ||
    `पूजा गैलरी: ${mediaName(file)}`;
}

function MediaError({ children }) {
  return (
    <div
      role="img"
      aria-label={children}
      className="grid aspect-[4/3] w-full place-items-center bg-[#210A12] p-6 text-center text-sm text-[#D6B477]"
    >
      {children}
    </div>
  );
}

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState(null);
  const [failedImages, setFailedImages] = useState({});
  const [videoFailed, setVideoFailed] = useState(false);
  const [playerMessage, setPlayerMessage] = useState("");
  const videoRef = useRef(null);

  const closeMedia = () => {
    setActiveImageIndex(null);
    setActiveVideoIndex(null);
    setVideoFailed(false);
    setPlayerMessage("");
  };

  const previousImage = () => {
    setActiveImageIndex((current) =>
      current === null
        ? null
        : (current - 1 + galleryImages.length) % galleryImages.length,
    );
  };

  const nextImage = () => {
    setActiveImageIndex((current) =>
      current === null ? null : (current + 1) % galleryImages.length,
    );
  };

  const openVideo = (index) => {
    setVideoFailed(false);
    setPlayerMessage("");
    setActiveVideoIndex(index);
  };

  useEffect(() => {
    if (activeImageIndex === null && activeVideoIndex === null) return undefined;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeMedia();
      if (activeImageIndex !== null && event.key === "ArrowLeft") {
        previousImage();
      }
      if (activeImageIndex !== null && event.key === "ArrowRight") {
        nextImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImageIndex, activeVideoIndex]);

  const enterFullscreen = () => {
    const player = videoRef.current;
    if (!player) return;

    if (player.requestFullscreen) {
      player
        .requestFullscreen()
        .catch(() => setPlayerMessage("फुल-स्क्रीन मोड शुरू नहीं हो सका."));
    } else if (player.webkitEnterFullscreen) {
      player.webkitEnterFullscreen();
    } else {
      setPlayerMessage("इस ब्राउज़र में फुल-स्क्रीन सुविधा उपलब्ध नहीं है।");
    }
  };

  const activeImage =
    activeImageIndex === null ? null : galleryImages[activeImageIndex];
  const activeVideo =
    activeVideoIndex === null ? null : galleryVideos[activeVideoIndex];

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F3E9] text-[#26151A]">
      <SEO
        title="पूजा गैलरी | पंडित सौरभ जी उज्जैन"
        description="उज्जैन में वैदिक पूजा आयोजनों और धार्मिक कार्यक्रमों की तस्वीरें और वीडियो।"
        path="/gallery"
      />

      <section className="relative flex min-h-[75vh] items-center overflow-hidden bg-[#210A12]">
        <img
          src="/images/gallery-2.webp"
          alt="दीप और पूजा की तैयारी"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17070D] via-[#210A12]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#210A12] via-transparent to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 md:px-12">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.35em] text-[#D2AF70]">
              <span className="h-px w-10 bg-[#C6A15B]" />
              UJJAIN · SACRED MOMENTS
            </span>

            <h1 className="mt-8 text-5xl font-semibold leading-tight text-[#FFF8ED] sm:text-6xl md:text-8xl">
              आस्था के
              <br />
              <span className="font-serif italic text-[#D6B477]">
                पावन क्षण
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              वैदिक परंपराओं, पूजा अनुष्ठानों और आध्यात्मिक अनुभवों
              की कुछ विशेष झलकियां।
            </p>

            <div className="mt-12 flex flex-wrap items-center gap-4">
              <div className="text-4xl font-light text-[#D6B477]">
                {String(galleryImages.length).padStart(2, "0")}
              </div>
              <div className="h-10 w-px bg-[#C6A15B]/50" />
              <span className="text-xs tracking-[0.25em] text-white/60">
                PHOTOS
              </span>
              <div className="ml-3 text-3xl font-light text-[#D6B477]">
                {String(galleryVideos.length).padStart(2, "0")}
              </div>
              <span className="text-xs tracking-[0.25em] text-white/60">
                VIDEOS
              </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent" />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold tracking-[0.3em] text-[#A77C39]">
              OUR COLLECTION
            </span>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl md:text-6xl">
              पूजा{" "}
              <span className="font-serif italic text-[#A77C39]">गैलरी</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-[#75666A] md:text-base">
            तस्वीर को चुनकर बड़े आकार में देखें। हर छवि अपने मूल अनुपात में
            दिखाई जाती है।
          </p>
        </div>

        {galleryImages.length > 0 ? (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {galleryImages.map((image, index) => {
              const alt = imageAlt(image.file);
              const failed = failedImages[image.src];

              return (
                <button
                  key={image.src}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`तस्वीर देखें: ${alt}`}
                  className="group relative mb-5 block w-full break-inside-avoid overflow-hidden bg-[#2B1019] text-left"
                >
                  {failed ? (
                    <MediaError>तस्वीर लोड नहीं हो सकी: {alt}</MediaError>
                  ) : (
                    <img
                      src={image.src}
                      alt={alt}
                      loading="lazy"
                      decoding="async"
                      onError={() =>
                        setFailedImages((current) => ({
                          ...current,
                          [image.src]: true,
                        }))
                      }
                      className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  )}

                  <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#16070D]/90 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <span className="max-w-[75%] text-sm text-white">{alt}</span>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#D6B477] text-[#D6B477]">
                      <Maximize2 size={18} />
                    </span>
                  </div>

                  <span className="pointer-events-none absolute left-4 top-4 text-xs tracking-widest text-white/0 transition-colors group-hover:text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center text-[#75666A]">
            <Images className="mx-auto mb-4" size={40} />
            कोई तस्वीर उपलब्ध नहीं है।
          </div>
        )}
      </section>

      <section className="bg-[#210A12] px-5 py-20 text-[#F7F2E9] md:px-10 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.3em] text-[#D6B477]">
                SACRED STORIES
              </span>
              <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
                पूजा{" "}
                <span className="font-serif italic text-[#D6B477]">
                  वीडियो
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/65">
              वीडियो चुनने पर प्लेयर खुलेगा। प्लेबैक शुरू करने के लिए उसके
              नियंत्रणों का उपयोग करें।
            </p>
          </div>

          {galleryVideos.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {galleryVideos.map((video, index) => (
                <button
                  key={video.src}
                  type="button"
                  onClick={() => openVideo(index)}
                  aria-label={`${mediaName(video.file)} वीडियो चलाएं`}
                  className="group overflow-hidden border border-[#C6A15B]/25 bg-[#35131D] text-left transition-colors hover:border-[#C6A15B]/80"
                >
                  <span className="relative grid aspect-video place-items-center overflow-hidden bg-gradient-to-br from-[#591B26] to-[#17070D]">
                    <Film
                      size={54}
                      strokeWidth={1}
                      className="absolute text-[#D6B477]/25 transition-transform duration-500 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span className="relative grid h-14 w-14 place-items-center rounded-full border border-[#D6B477]/70 bg-[#210A12]/70 text-[#D6B477] transition-transform duration-300 group-hover:scale-110">
                      <Play size={22} fill="currentColor" />
                    </span>
                    <span className="absolute bottom-3 left-4 text-[10px] tracking-[0.22em] text-white/70">
                      VIDEO · {video.file.split(".").pop()?.toUpperCase()}
                    </span>
                  </span>
                  <span className="block p-5">
                    <span className="block text-lg text-[#FFF8ED]">
                      {mediaName(video.file)}
                    </span>
                    <span className="mt-2 block text-xs tracking-[0.18em] text-[#D6B477]/75">
                      VIDEO {String(index + 1).padStart(2, "0")}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center text-white/65">
              <Film className="mx-auto mb-4" size={40} />
              कोई वीडियो उपलब्ध नहीं है।
            </div>
          )}
        </div>
      </section>

      {activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={imageAlt(activeImage.file)}
          onClick={closeMedia}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#10080C]/95 px-3 py-16 backdrop-blur-xl sm:px-10"
        >
          <button
            type="button"
            onClick={closeMedia}
            aria-label="बंद करें"
            className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-[#C6A15B]/50 bg-white/5 text-[#D6B477] transition hover:bg-[#C6A15B] hover:text-black"
          >
            <X size={24} />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              previousImage();
            }}
            aria-label="पिछली तस्वीर"
            className="absolute left-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#C6A15B]/40 bg-black/40 text-[#D6B477] transition hover:bg-[#C6A15B] hover:text-black sm:left-6 sm:h-14 sm:w-14"
          >
            <ChevronLeft size={28} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-5xl"
          >
            {failedImages[activeImage.src] ? (
              <MediaError>तस्वीर लोड नहीं हो सकी: {imageAlt(activeImage.file)}</MediaError>
            ) : (
              <img
                src={activeImage.src}
                alt={imageAlt(activeImage.file)}
                loading="eager"
                onError={() =>
                  setFailedImages((current) => ({
                    ...current,
                    [activeImage.src]: true,
                  }))
                }
                className="mx-auto max-h-[72vh] max-w-full object-contain"
              />
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm text-[#D6B477]">
              <span>{imageAlt(activeImage.file)}</span>
              <span className="tracking-widest">
                {String(activeImageIndex + 1).padStart(2, "0")} /{" "}
                {String(galleryImages.length).padStart(2, "0")}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              nextImage();
            }}
            aria-label="अगली तस्वीर"
            className="absolute right-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-[#C6A15B]/40 bg-black/40 text-[#D6B477] transition hover:bg-[#C6A15B] hover:text-black sm:right-6 sm:h-14 sm:w-14"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${mediaName(activeVideo.file)} वीडियो प्लेयर`}
          onClick={closeMedia}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#10080C]/95 px-3 py-16 backdrop-blur-xl sm:px-10"
        >
          <button
            type="button"
            onClick={closeMedia}
            aria-label="वीडियो बंद करें"
            className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-[#C6A15B]/50 bg-white/5 text-[#D6B477] transition hover:bg-[#C6A15B] hover:text-black"
          >
            <X size={24} />
          </button>

          <div
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-5xl"
          >
            <video
              ref={videoRef}
              key={activeVideo.src}
              src={activeVideo.src}
              controls
              preload="metadata"
              playsInline
              onError={() => setVideoFailed(true)}
              onCanPlay={() => setVideoFailed(false)}
              className="max-h-[72vh] w-full bg-black"
            >
              आपका ब्राउज़र इस वीडियो प्रारूप को नहीं चला सकता।
            </video>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <div>
                <h3 className="text-lg text-[#FFF8ED]">
                  {mediaName(activeVideo.file)}
                </h3>
                {videoFailed && (
                  <p role="status" className="mt-2 text-sm text-[#F0B7A8]">
                    वीडियो लोड नहीं हो सका। फ़ाइल प्रारूप या फ़ाइल की स्थिति
                    जांचें।
                  </p>
                )}
                {playerMessage && (
                  <p role="status" className="mt-2 text-sm text-[#F0B7A8]">
                    {playerMessage}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={enterFullscreen}
                aria-label="वीडियो फुल स्क्रीन में देखें"
                className="inline-flex min-h-11 items-center gap-2 border border-[#C6A15B]/60 px-4 text-sm text-[#D6B477] transition hover:bg-[#C6A15B] hover:text-[#210A12]"
              >
                <Maximize2 size={17} />
                फुल स्क्रीन
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
