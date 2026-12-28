"use client";

import { useTranslations } from "next-intl";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useMobileMenu } from "@/hooks/use-mobile-menu";
import { Link } from "@/i18n/navigation";
import { mainMenu } from "@/lib/data/section-links";
import { AnimatedMenuIcon } from "./animated-menu-icon";
import { LanguageSwitcher } from "./language-switcher";

/**
 * Provides animated mobile navigation with language and theme controls.
 *
 * @returns A menu button and a full-screen navigation dialog.
 */
export function MobileMenu() {
  const { dialogRef, navigationRef, isOpen, openMenu, close, handleClose } =
    useMobileMenu();

  const t = useTranslations("accessibility.header");
  const tNav = useTranslations("navigation");

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t("menu")}
        onClick={openMenu}
        className="flex size-11 items-center justify-center rounded-sm"
      >
        <AnimatedMenuIcon isOpen={isOpen} />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={t("menu")}
        onClose={handleClose}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-background p-0 text-foreground"
      >
        <div className="flex min-h-full flex-col px-(--gutter) pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {/* Close button */}
          <div className="flex h-(--header-height) shrink-0 items-center justify-end">
            <button
              type="button"
              aria-label={t("closeMenu")}
              onClick={close}
              className="flex size-11 items-center justify-center rounded-sm"
            >
              <AnimatedMenuIcon isOpen={isOpen} />
            </button>
          </div>

          {/* Animated navigation */}
          <nav aria-label={t("mainNavigation")} className="mt-6 sm:mt-10">
            <ul ref={navigationRef} className="flex flex-col gap-2">
              {mainMenu.map(({ key, href }) => (
                <li
                  key={key}
                  data-menu-item
                  className="motion-reduce:transform-none! motion-reduce:opacity-100!"
                >
                  <Link
                    href={href}
                    onClick={close}
                    className="inline-block rounded-sm py-2 text-2xl font-light uppercase tracking-widest underline-offset-8 hover:underline sm:text-3xl"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Language and theme controls */}
          <div className="mt-auto pt-8">
            <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
              <LanguageSwitcher />

              <ThemeToggle side="top" container={dialogRef} />
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
