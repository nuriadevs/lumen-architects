import Image from "next/image";
import { useTranslations } from "next-intl";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Link } from "@/i18n/navigation";
import { mainMenu } from "@/lib/data/section-links";
import { LanguageSwitcher } from "./language-switcher";
import { MobileMenu } from "./mobile-menu";

/**
 * Renders the responsive site header with a skip-to-content link,
 * localized navigation, and controls for switching themes and languages.
 *
 */
export function Header() {
  const t = useTranslations("accessibility.header");
  const tNav = useTranslations("navigation");
  const tSite = useTranslations("site");

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-sm focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t("skipToContent")}
      </a>

      <header className="sticky top-0 z-50 h-(--header-height) w-full border-b border-border bg-background text-foreground">
        <div className="flex h-full w-full items-center justify-between gap-3 px-(--gutter) lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
          <Link
            href="/"
            aria-label={t("homeLink")}
            className="flex min-h-11 items-center gap-2 justify-self-start whitespace-nowrap rounded-sm text-sm font-bold uppercase tracking-[0.12em] sm:gap-3 sm:text-lg sm:tracking-[0.2em] lg:text-sm lg:tracking-[0.15em] xl:text-lg xl:tracking-[0.2em] 2xl:text-xl 2xl:tracking-[0.3em]"
          >
            <Image
              src="/images/icons/icon.svg"
              alt=""
              width={32}
              height={32}
              className="size-6 shrink-0 sm:size-8 lg:size-7 xl:size-8 dark:invert"
            />
            {tSite("wordmark")}
          </Link>

          <nav aria-label={t("mainNavigation")} className="hidden lg:block">
            <ul className="flex gap-4 xl:gap-8">
              {mainMenu.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    className="link-underline inline-block whitespace-nowrap rounded-sm px-1 py-2 text-sm uppercase tracking-wider text-foreground xl:tracking-widest"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center lg:gap-3 lg:justify-self-end xl:gap-4">
            <div className="hidden lg:block">
              <ThemeToggle side="bottom" />
            </div>
            <div className="hidden border-s border-border ps-3 lg:block xl:ps-4">
              <LanguageSwitcher />
            </div>
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
