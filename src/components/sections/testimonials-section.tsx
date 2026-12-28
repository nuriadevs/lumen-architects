import Image from "next/image";
import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/animations/fade-in";
import { animationDistances } from "@/lib/constants/animations";
import { testimonials } from "@/lib/data/testimonials";

export default function TestimonialSection() {
  const t = useTranslations("testimonialsSection");
  const a11y = useTranslations("accessibility.testimonialsSection");

  return (
    <section
      id="testimonials"
      tabIndex={-1}
      aria-labelledby="testimonials-title"
      className="w-full bg-background px-(--gutter) py-14 text-foreground md:py-36"
    >
      {/* Section heading */}
      <FadeIn>
        <h2
          id="testimonials-title"
          className="section-title mx-auto max-w-4xl text-center lg:mx-0 lg:text-start"
        >
          {t("title")}
        </h2>
      </FadeIn>

      {/* Testimonials list */}
      <ul
        aria-label={a11y("listLabel")}
        className="mt-16 border-b border-border lg:mt-24"
      >
        {testimonials.map(({ id, image }) => (
          <li key={id} className="border-t border-border">
            <FadeIn duration={1.2} distance={animationDistances.small}>
              <figure className="grid gap-8 py-10 lg:grid-cols-3 lg:gap-6 lg:py-16">
                {/* Testimonial author */}
                <figcaption className="flex items-end gap-5">
                  <Image
                    src={image}
                    alt=""
                    width={160}
                    height={200}
                    className="aspect-4/5 w-28 shrink-0 object-cover lg:w-40"
                  />

                  <div className="min-w-0">
                    <p className="text-base font-medium lg:text-lg">
                      {t(`items.${id}.author`)}
                    </p>

                    <p className="mt-1 text-sm leading-relaxed text-lumen-muted">
                      {t(`items.${id}.role`)}
                    </p>
                  </div>
                </figcaption>

                {/* Testimonial quote */}
                <blockquote className="max-w-4xl self-center font-serif text-item text-balance lg:col-span-2">
                  <p>{t(`items.${id}.quote`)}</p>
                </blockquote>
              </figure>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
