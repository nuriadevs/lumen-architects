import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { mainMenu } from "@/lib/data/section-links";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  const t = useTranslations("accessibility.header");
  const tNav = useTranslations("navigation");
  const tSite = useTranslations("site");

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:outline-2 focus:outline-black"
      >
        {t("skipToContent")}
      </a>

      <header className="sticky top-0 z-50 h-(--header-height) w-full border-b border-zinc-200 bg-white text-zinc-900 **:focus-visible:outline-2 **:focus-visible:outline-offset-2 **:focus-visible:outline-zinc-900">
        <div className="flex h-full w-full items-center justify-between gap-6 px-(--gutter) lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label={t("homeLink")}
            className="flex items-center gap-3 justify-self-start rounded-sm py-2 text-xl font-light uppercase tracking-[0.3em]"
          >
            <Image src="/images/icon.svg" alt="" width={32} height={32} />
            {tSite("wordmark")}
          </Link>

          {/* Navigation */}
          <nav aria-label={t("mainNavigation")} className="hidden lg:block">
            <ul className="flex gap-8">
              {mainMenu.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    className="link-underline inline-block rounded-sm px-1 py-2 text-sm uppercase tracking-widest text-foreground"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher className="hidden lg:block lg:justify-self-end" />

          <MobileMenu />
        </div>
      </header>
    </>
  );
}
