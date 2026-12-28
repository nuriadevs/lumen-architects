import Image from "next/image";
import { useTranslations } from "next-intl";

import { FadeIn } from "@/components/animations/fade-in";
import { ImageReveal } from "@/components/animations/image-reveal";
import {
  animationDelays,
  animationDistances,
} from "@/lib/constants/animations";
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
      className="grid w-full gap-10 bg-background px-(--gutter) py-10 text-foreground md:py-28 lg:min-h-svh lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-6 lg:gap-y-0"
    >
      {/* Section heading */}
      <FadeIn className="lg:col-start-2 lg:row-start-2 lg:pl-12">
        <h2
          id="contact-title"
          className="section-title mx-auto max-w-[20ch] text-center lg:mx-0 lg:max-w-[14ch] lg:text-start"
        >
          {t("title")}
        </h2>
      </FadeIn>

      {/* Contact photograph */}
      <ImageReveal
        duration={1.6}
        className="relative aspect-4/5 overflow-hidden bg-lumen-stone lg:col-start-1 lg:row-start-1 lg:row-span-4 lg:aspect-auto"
      >
        <Image
          src={contact.image}
          alt={a11y("imageAlt")}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </ImageReveal>

      {/* Contact content */}
      <div className="flex flex-col gap-12 lg:col-start-2 lg:row-start-3 lg:pt-6 lg:pl-12">
        {/* Section description */}
        <FadeIn delay={animationDelays.short}>
          <p className="max-w-md text-pretty font-serif text-2xl leading-snug">
            {t("description")}
          </p>
        </FadeIn>

        {/* Project process */}
        <ol className="max-w-xl border-b border-border">
          {steps.map((step, index) => (
            <li key={step} className="border-t border-border py-5">
              <FadeIn
                delay={index * animationDelays.short}
                distance={animationDistances.small}
                className="grid gap-1 sm:grid-cols-[10rem_1fr] sm:gap-6"
              >
                <h3 className="font-serif text-xl">
                  {t(`steps.${step}.title`)}
                </h3>

                <p className="leading-relaxed text-lumen-muted">
                  {t(`steps.${step}.description`)}
                </p>
              </FadeIn>
            </li>
          ))}
        </ol>

        {/* Contact call to action */}
        {email && (
          <a
            href={email.href}
            className="link-underline inline-flex min-h-11 flex-wrap items-baseline gap-x-3 self-start px-1 py-2 font-serif text-item"
          >
            <span>{t("cta")}</span>

            <span className="font-bold wrap-anywhere">{email.value}</span>
          </a>
        )}
      </div>
    </section>
  );
}
