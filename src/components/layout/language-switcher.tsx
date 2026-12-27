"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { languages } from "@/lib/constants/site";

/**
 * Lets users switch languages while staying on the current page.
 *
 * @returns A navigation list that marks the active language.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const t = useTranslations("accessibility.header");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <nav aria-label={t("languageNavigation")} className={className}>
      <ul className="flex gap-1">
        {languages.map(({ code, name }) => (
          <li key={code}>
            <Link
              href={pathname}
              locale={code}
              lang={code}
              hrefLang={code}
              aria-current={locale === code ? "true" : undefined}
              className="link-underline [--underline-inset:0] [--underline-bottom:0.6rem] inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-sm uppercase tracking-widest aria-current:font-bold"
            >
              {code}
              <span className="sr-only">, {name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
