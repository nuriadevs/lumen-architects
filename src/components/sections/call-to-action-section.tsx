import Image from "next/image";
import { useTranslations } from "next-intl";

import { contact } from "@/lib/data/contact";
import { contactLinksFooter } from "@/lib/data/social-links";

const steps = ["talk", "design", "build"] as const;

export default function ContactSection() {
  const t = useTranslations("contactSection");
  const a11y = useTranslations("accessibility.contactSection");

  const email = contactLinksFooter.find((c) => c.platform === "email");

  return (
    <section
      id="contact"
      tabIndex={-1}
      aria-labelledby="contact-title"
      className="grid w-full gap-10 bg-background px-(--gutter) py-20 text-foreground md:py-28 lg:min-h-svh lg:grid-cols-2 lg:gap-6"
    >
      <div className="relative aspect-4/5 bg-lumen-stone lg:aspect-auto">
        <Image
          src={contact.image}
          alt={a11y("imageAlt")}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center gap-12 lg:pl-12">
        <div>
          <h2 id="contact-title" className="section-title max-w-[14ch]">
            {t("title")}
          </h2>
          <p className="mt-6 max-w-md text-pretty font-serif text-2xl leading-snug">
            {t("description")}
          </p>
        </div>

        <ol className="max-w-xl border-b border-border">
          {steps.map((step) => (
            <li
              key={step}
              className="grid gap-1 border-t border-border py-5 sm:grid-cols-[10rem_1fr] sm:gap-6"
            >
              <h3 className="font-serif text-xl">{t(`steps.${step}.title`)}</h3>
              <p className="leading-relaxed text-lumen-muted">
                {t(`steps.${step}.description`)}
              </p>
            </li>
          ))}
        </ol>

        <a
          href={email?.href}
          className="link-underline inline-flex min-h-11 flex-wrap items-baseline gap-x-3 self-start px-1 py-2 font-serif text-item"
        >
          <span>{t("cta")}</span>{" "}
          <span className="font-bold wrap-anywhere">{email?.value}</span>
        </a>
      </div>
    </section>
  );
}
