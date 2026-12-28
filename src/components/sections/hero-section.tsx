"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { useHeroCarousel } from "@/hooks/use-hero-carousel";
import { heroImages } from "@/lib/data/hero-images";

export default function Hero() {
  const t = useTranslations("heroSection");
  const tAccess = useTranslations("accessibility.heroSection");

  const shouldReduceMotion = useReducedMotion();

  const {
    emblaRef,
    activeIndex,
    canScrollPrev,
    canScrollNext,
    goToPrevious,
    goToNext,
  } = useHeroCarousel();

  const totalImages = heroImages.length;

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      aria-roledescription={tAccess("carouselRole")}
      className="relative -mt-(--header-height) flex min-h-svh items-end overflow-hidden bg-neutral-900 outline-none"
    >
      {/* Image carousel */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Embla viewport */}
        <div ref={emblaRef} className="h-full overflow-hidden">
          {/* Slide container */}
          <div className="flex h-full touch-pan-y">
            {heroImages.map((src, index) => (
              <div
                key={src}
                className="relative h-full min-w-0 flex-[0_0_100%] overflow-hidden"
              >
                {/* Image layer that receives the parallax effect */}
                <div
                  data-parallax
                  className="pointer-events-none absolute inset-y-0 inset-x-[-15%] will-change-transform"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="100vw"
                    loading={index === 0 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : "auto"}
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contrast overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/40 via-black/10 to-black/80"
      />

      {/* Editorial content */}
      <div className="relative z-10 mx-auto w-full px-(--gutter) pb-12 pt-32 text-white md:pb-16">
        <motion.h1
          id="hero-title"
          initial={{ opacity: 0.85, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="max-w-3xl font-serif text-hero text-balance motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0.85, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.12,
            ease: "easeOut",
          }}
          className="mt-5 max-w-xl text-lg leading-relaxed motion-reduce:transform-none! motion-reduce:opacity-100!"
        >
          {t("description")}
        </motion.p>

        {/* Carousel controls */}
        <div className="mt-10 flex items-center justify-between gap-4">
          {/* Slide position indicator */}
          <output
            aria-live="polite"
            aria-atomic="true"
            className="text-sm tracking-widest tabular-nums"
          >
            <span className="sr-only">
              {tAccess("slideStatus", {
                current: activeIndex + 1,
                total: totalImages,
              })}
            </span>

            <span aria-hidden="true" className="inline-flex items-center gap-2">
              {/* Animated current slide */}
              <span className="relative inline-block h-[1lh] w-[2.4ch] overflow-hidden">
                <AnimatePresence initial={false} mode="sync">
                  <motion.span
                    key={activeIndex}
                    initial={{
                      opacity: shouldReduceMotion ? 1 : 0,
                      y: shouldReduceMotion ? 0 : "100%",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: shouldReduceMotion ? 0 : "-100%",
                    }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.25,
                      ease: "easeInOut",
                    }}
                    className="absolute inset-0"
                  >
                    {String(activeIndex + 1).padStart(2, "0")}
                  </motion.span>
                </AnimatePresence>
              </span>

              <span>/</span>

              <span>{String(totalImages).padStart(2, "0")}</span>
            </span>
          </output>

          {/* Navigation buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goToPrevious}
              disabled={!canScrollPrev}
              aria-label={tAccess("previousSlide")}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              disabled={!canScrollNext}
              aria-label={tAccess("nextSlide")}
              className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/60 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
