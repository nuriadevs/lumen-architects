import Image from "next/image";
import { useTranslations } from "next-intl";
import { testimonials } from "@/lib/data/testimonials";

export default function TestimonialSection() {
  const t = useTranslations("testimonialsSection");
  const a11y = useTranslations("accessibility.testimonialsSection");

  return (
    <section
      id="testimonials"
      tabIndex={-1}
      aria-labelledby="testimonials-title"
      className="w-full bg-background px-(--gutter) py-24 text-foreground md:py-36"
    >
      <h2 id="testimonials-title" className="section-title max-w-4xl">
        {t("title")}
      </h2>

      <ul
        aria-label={a11y("listLabel")}
        className="mt-16 border-b border-border lg:mt-24"
      >
        {testimonials.map(({ id, image }) => (
          <li key={id} className="border-t border-border">
            <figure className="grid gap-8 py-10 lg:grid-cols-3 lg:gap-6 lg:py-16">
              <figcaption className="order-2 flex items-end gap-5 lg:order-1">
                <Image
                  src={image}
                  alt=""
                  width={160}
                  height={200}
                  className="aspect-4/5 w-28 shrink-0 object-cover lg:w-40"
                />
                <div className="text-sm">
                  <p>{t(`items.${id}.author`)}</p>
                  <p className="text-lumen-muted">{t(`items.${id}.role`)}</p>
                </div>
              </figcaption>

              <blockquote className="order-1 max-w-4xl self-center font-serif text-item text-balance lg:order-2 lg:col-span-2">
                {" "}
                <p>{t(`items.${id}.quote`)}</p>
              </blockquote>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
