"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";

const PARALLAX_FACTOR = 0.12;

/**
 * Keeps the hero carousel's slide counter and navigation arrows in sync
 * and applies a parallax effect to the images.
 *
 * @returns The carousel state and navigation controls.
 */
export function useHeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    containScroll: "trimSnaps",
    breakpoints: {
      "(prefers-reduced-motion: reduce)": {
        duration: 0,
        watchDrag: false,
      },
    },
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  // Keep the slide counter and navigation arrows in sync.
  useEffect(() => {
    if (!emblaApi) return;

    const updateNavigation = () => {
      setActiveIndex(emblaApi.selectedScrollSnap());
      setCanScrollPrev(emblaApi.canScrollPrev());
      setCanScrollNext(emblaApi.canScrollNext());
    };

    updateNavigation();

    emblaApi.on("select", updateNavigation);
    emblaApi.on("reInit", updateNavigation);

    return () => {
      emblaApi.off("select", updateNavigation);
      emblaApi.off("reInit", updateNavigation);
    };
  }, [emblaApi]);

  // Apply the parallax effect to the images.
  useEffect(() => {
    if (!emblaApi) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resetParallax = () => {
      emblaApi.slideNodes().forEach((slide) => {
        const image = slide.querySelector<HTMLElement>("[data-parallax]");

        if (image) {
          image.style.transform = "none";
        }
      });
    };

    const applyParallax = () => {
      if (mediaQuery.matches) {
        resetParallax();
        return;
      }

      const progress = emblaApi.scrollProgress();
      const snaps = emblaApi.scrollSnapList();
      const viewportWidth = emblaApi.rootNode().clientWidth;

      emblaApi.slideNodes().forEach((slide, index) => {
        const image = slide.querySelector<HTMLElement>("[data-parallax]");

        if (!image) return;

        const difference = snaps[index] - progress;

        const movement =
          -difference *
          Math.max(snaps.length - 1, 1) *
          PARALLAX_FACTOR *
          viewportWidth;

        image.style.transform = `translate3d(${movement}px, 0, 0)`;
      });
    };

    emblaApi.on("scroll", applyParallax);
    emblaApi.on("reInit", applyParallax);

    mediaQuery.addEventListener("change", applyParallax);

    applyParallax();

    return () => {
      emblaApi.off("scroll", applyParallax);
      emblaApi.off("reInit", applyParallax);

      mediaQuery.removeEventListener("change", applyParallax);

      resetParallax();
    };
  }, [emblaApi]);

  const goToPrevious = () => {
    emblaApi?.scrollPrev();
  };

  const goToNext = () => {
    emblaApi?.scrollNext();
  };

  return {
    emblaRef,
    activeIndex,
    canScrollPrev,
    canScrollNext,
    goToPrevious,
    goToNext,
  };
}
