"use client";

import { useTranslations } from "next-intl";
import { useDialogMenu } from "@/hooks/use-dialog-menu";
import { Link } from "@/i18n/navigation";
import { mobileMenuIcons } from "@/lib/constants/icons";
import { mainMenu } from "@/lib/data/section-links";
import { LanguageSwitcher } from "./language-switcher";

const MenuIcon = mobileMenuIcons.menu;
const CloseIcon = mobileMenuIcons.close;

export function MobileMenu() {
  const { dialogRef, open, close } = useDialogMenu();
  const t = useTranslations("accessibility.header");
  const tNav = useTranslations("navigation");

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
        <div className="flex min-h-full flex-col px-4 py-3 sm:px-6">
          <div className="flex justify-end">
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

          <nav aria-label={t("mainNavigation")} className="mt-10">
            <ul className="flex flex-col gap-2">
              {mainMenu.map(({ key, href }) => (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={close}
                    className="inline-block rounded-sm py-2 text-3xl font-light uppercase tracking-widest underline-offset-8 hover:underline"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher className="mt-auto flex justify-end pt-10" />
        </div>
      </dialog>
    </div>
  );
}
