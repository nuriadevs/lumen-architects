import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Hero() {

    const t = useTranslations("HomePage");

    return (
        <section className="relative min-h-svh overflow-hidden">
            <Image
                src="/images/hero.jpg"
                loading="eager"
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
            />

            <div className="absolute inset-0 bg-linear-to-b from-foreground/40 via-foreground/10 to-foreground/75" />

            <div className="container absolute lg:px-8absolute inset-x-0 bottom-0 z-10 mx-auto  px-6 pb-12 text-background md:pb-16">
                <p className="mb-5 text-xs uppercase">
                    {t("subtitle")}
                </p>
                <h1 className="font-serif text-4xl leading-tight md:text-6xl">
                    {t("description")}
                </h1>
            </div>
        </section>
    );
}