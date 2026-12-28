import Image from "next/image";
import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/animations/fade-in";
import { ImageReveal } from "@/components/animations/image-reveal";
import { animationDelays } from "@/lib/constants/animations";
import { about } from "@/lib/data/about";

export default function AboutSection() {
  const t = useTranslations("aboutSection");
  const a11y = useTranslations("accessibility.aboutSection");

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="w-full bg-background px-(--gutter) py-20 text-foreground md:py-28 lg:py-36"
    >
      {/* Editorial introduction */}
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <FadeIn className="lg:col-span-7">
          <h2 id="about-title" className="section-title max-w-[18ch]">
            {t("title")}
          </h2>
        </FadeIn>

        <div className="max-w-xl space-y-6 lg:col-span-4 lg:col-start-9 lg:self-end">
          <FadeIn delay={animationDelays.short}>
            <p className="text-pretty font-serif text-2xl leading-snug">
              {t("intro")}
            </p>
          </FadeIn>

          <FadeIn delay={animationDelays.medium}>
            <p className="text-base leading-relaxed text-lumen-muted">
              {t("description")}
            </p>
          </FadeIn>
        </div>
      </div>

      {/* Architectural photography */}
      <div className="mt-14 grid gap-x-4 gap-y-10 md:grid-cols-12 lg:mt-24 lg:gap-x-6">
        {/* Main photograph */}
        <figure className="min-w-0 md:col-span-8">
          <ImageReveal className="relative aspect-4/5 overflow-hidden bg-lumen-stone md:aspect-16/10">
            <Image
              src={about[0].image}
              alt={a11y("mainImageAlt")}
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>

          <figcaption className="mt-3 text-sm text-lumen-muted">
            {t("images.main.caption")}
          </figcaption>
        </figure>

        {/* Detail photograph */}
        <figure className="min-w-0 md:col-span-4">
          <ImageReveal
            delay={0.15}
            className="relative aspect-4/3 overflow-hidden bg-lumen-stone md:aspect-4/5"
          >
            <Image
              src={about[1].image}
              alt={a11y("detailImageAlt")}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </ImageReveal>

          <figcaption className="mt-3 text-sm text-lumen-muted">
            {t("images.detail.caption")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
