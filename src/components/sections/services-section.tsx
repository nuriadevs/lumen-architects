import Image from "next/image";
import { useTranslations } from "next-intl";

import { services } from "@/lib/data/services";

export default function ServicesSection() {
  const t = useTranslations("servicesSection");

  return (
    <section
      id="services"
      tabIndex={-1}
      aria-labelledby="services-title"
      className="w-full px-(--gutter) bg-lumen-stone pt-20 text-foreground md:pt-28"
    >
      <div className="px-(--gutter) pb-12 text-center md:pb-16">
        <h2 id="services-title" className="section-title mx-auto max-w-7xl">
          {t("title")}
        </h2>
        <p className="mx-auto mt-5 max-w-5xl text-pretty leading-relaxed text-lumen-muted lg:text-lg">
          {t("description")}
        </p>
      </div>

      <ul className="flex flex-col gap-px border-border border-y bg-border lg:h-[85svh] lg:min-h-160 lg:flex-row">
        {services.map((service) => (
          <li
            key={service.id}
            className="group flex min-w-0 flex-col bg-background lg:flex-1 lg:transition-[flex-grow] lg:duration-700 lg:ease-out lg:hover:grow-[1.5] motion-reduce:transition-none"
          >
            <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:flex-1">
              <Image
                src={service.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 43vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>

            <div className="px-(--gutter) py-8 lg:min-h-60 lg:px-8">
              <h3 className="font-serif text-item">
                {t(`items.${service.id}.title`)}
              </h3>
              <p className="mt-3 max-w-sm leading-relaxed text-lumen-muted">
                {t(`items.${service.id}.description`)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
