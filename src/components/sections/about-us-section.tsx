import Image from "next/image";
import { useTranslations } from "next-intl";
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
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <h2
          id="about-title"
          className="section-title max-w-[18ch] lg:col-span-7"
        >
          {t("title")}
        </h2>

        <div className="max-w-xl space-y-6 lg:col-span-4 lg:col-start-9 lg:self-end">
          <p className="text-pretty font-serif text-2xl leading-snug">
            {t("intro")}
          </p>
          <p className="text-base leading-relaxed text-lumen-muted">
            {t("description")}
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-x-4 gap-y-10 md:grid-cols-12 lg:mt-24 lg:gap-x-6">
        <figure className="min-w-0 md:col-span-8">
          <div className="relative aspect-4/5 overflow-hidden bg-lumen-stone md:aspect-16/10">
            <Image
              src={about[0].image}
              alt={a11y("mainImageAlt")}
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-lumen-muted">
            {t("images.main.caption")}
          </figcaption>
        </figure>

        <figure className="min-w-0 md:col-span-4">
          <div className="relative aspect-4/3 overflow-hidden bg-lumen-stone md:aspect-4/5">
            <Image
              src={about[1].image}
              alt={a11y("detailImageAlt")}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-lumen-muted">
            {t("images.detail.caption")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
