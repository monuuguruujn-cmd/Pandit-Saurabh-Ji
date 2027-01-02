import { useEffect } from "react";
import gsap from "gsap";

export function useHomeAnimations(mainRef) {
  useEffect(() => {
    const media = gsap.matchMedia();

    media.add(
      {
        reduced: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { reduced } = context.conditions;
        if (reduced) return;

        const root = mainRef.current;
        if (!root) return;

        const ctx = gsap.context(() => {
          gsap.utils.toArray(".reveal").forEach((element) => {
            gsap.from(element, {
              y: 45,
              opacity: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: element, start: "top 88%", once: true },
            });
          });

        }, root);

        return () => ctx.revert();
      }
    );

    return () => media.revert();
  }, [mainRef]);
}
