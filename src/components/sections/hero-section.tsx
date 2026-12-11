import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("heroSection");

  return (
    <section
      id="home"
      tabIndex={-1}
      className="relative -mt-(--header-height) flex min-h-svh items-end overflow-hidden outline-none *:focus-visible:ring-2 *:focus-visible:ring-ring *:focus-visible:ring-offset-2"
    >
      <Image
        src="/images/hero.jpg"
        loading="eager"
        fetchPriority="high"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/10 to-foreground/75" />

      <div className="relative z-10 mx-auto w-full  px-(--gutter) pb-12 pt-32 text-background md:pb-16">
        <h1 className="max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          {t("title")}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed">
          {t("description")}
        </p>
      </div>
    </section>
  );
}
