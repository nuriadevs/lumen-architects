"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useDialogMenu } from "@/hooks/use-dialog-menu";
import { Link } from "@/i18n/navigation";
import { mobileMenuIcons } from "@/lib/constants/icons";
import { mainMenu } from "@/lib/data/section-links";
import { LanguageSwitcher } from "./language-switcher";

const MenuIcon = mobileMenuIcons.menu;
const CloseIcon = mobileMenuIcons.close;

/**
 * Provides mobile navigation with language and theme controls.
 * Closes the menu when the viewport reaches the desktop breakpoint.
 *
 * @returns A menu button and a full-screen navigation dialog.
 */
export function MobileMenu() {
  const { dialogRef, open, close } = useDialogMenu();
  const t = useTranslations("accessibility.header");
  const tNav = useTranslations("navigation");

  // Close the menu when the viewport reaches the desktop breakpoint.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) dialogRef.current?.close();
    };

    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [dialogRef]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={t("menu")}
        onClick={open}
        className="flex size-11 items-center justify-center rounded-sm"
      >
        <MenuIcon className="size-7" strokeWidth={1.5} aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={t("menu")}
        onClose={() => {
          document.body.style.overflow = "";
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-background p-0 text-foreground"
      >
        <div className="flex min-h-full flex-col px-(--gutter) pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="flex h-(--header-height) shrink-0 items-center justify-end">
            <button
              type="button"
              aria-label={t("closeMenu")}
              onClick={close}
              className="flex size-11 items-center justify-center rounded-sm"
            >
              <CloseIcon
                className="size-7"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </button>
          </div>

          <nav aria-label={t("mainNavigation")} className="mt-6 sm:mt-10">
            <ul className="flex flex-col gap-2">
              {mainMenu.map(({ key, href }) => (
                <li key={key}>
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
