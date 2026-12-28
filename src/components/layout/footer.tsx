import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { contactIcons, socialIcons } from "@/lib/constants/icons";
import { author } from "@/lib/constants/site";
import { footerPages } from "@/lib/data/footer-pages";
import { quickLinks } from "@/lib/data/section-links";
import {
  contactLinksFooter,
  socialColors,
  socialLinksFooter,
} from "@/lib/data/social-links";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const t = useTranslations("footer");
  const tNav = useTranslations("navigation");
  const tApp = useTranslations("site");
  const a11y = useTranslations("accessibility.footer");

  return (
    <footer className="border-t border-footer-border bg-footer pt-12 text-footer-muted [--ring:var(--footer-foreground)] lg:pt-16">
      <div className="px-(--gutter)">
        <div className="grid gap-10 border-b border-footer-border pb-12 text-center md:grid-cols-2 md:text-left lg:grid-cols-[1.5fr_1fr_1.25fr] lg:gap-12 lg:pb-16">
          {/* Logo and social media */}
          <div className="flex flex-col items-center md:col-span-2 md:items-start lg:col-span-1">
            <Link
              href="/"
              aria-label={a11y("homeLink")}
              className="flex min-h-11 items-center gap-2 whitespace-nowrap rounded-sm text-base font-bold uppercase tracking-[0.15em] sm:gap-3 sm:text-xl sm:tracking-[0.25em] lg:text-base lg:tracking-[0.15em] xl:text-xl xl:tracking-[0.3em]"
            >
              <Image
                src="/images/icons/icon2.png"
                alt=""
                width={40}
                height={40}
                className="size-8 shrink-0 sm:size-10 lg:size-8 xl:size-10"
              />
              {tApp("wordmark")}
            </Link>
            <p className="mt-4 max-w-xs text-base leading-relaxed sm:text-lg">
              {t("tagline")}
            </p>
            <nav
              aria-label={t("social.label")}
              className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start"
            >
              <p className="text-sm">{t("social.follow")}</p>
              <ul className="flex gap-3">
                {socialLinksFooter.map((social) => {
                  const Icon = socialIcons[social.platform];
                  return (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${t(`social.${social.platform}.accessibleName`)} ${a11y("opensInNewTab")}`}
                        className={`flex size-11 items-center justify-center rounded-full border border-white/20 bg-black text-white transition duration-300 ease-out ${socialColors[social.platform]}`}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Sections */}
          <nav
            aria-labelledby="footer-sections-title"
            className="flex flex-col items-center md:items-start lg:justify-self-end"
          >
            <h2
              id="footer-sections-title"
              className="mb-5 text-sm font-medium uppercase tracking-widest text-footer-foreground"
            >
              {t("links.sections.title")}
            </h2>
            <ul className="flex flex-col items-center gap-2 text-sm md:items-start">
              {quickLinks.map(({ key, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block rounded-sm py-2 text-footer-muted transition-colors duration-300 hover:text-footer-foreground md:py-1"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="flex min-w-0 flex-col items-center md:items-start md:justify-self-start lg:justify-self-end">
            <h2 className="mb-5 text-sm font-medium uppercase tracking-widest text-footer-foreground">
              {t("contact.title")}
            </h2>
            <address className="max-w-full not-italic">
              {/** biome-ignore lint/a11y/useSemanticElements: Keep list semantics in Safari VoiceOver without bullets */}
              <ul
                // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari VoiceOver without bullets
                role="list"
                className="flex flex-col items-center gap-2 text-sm md:items-start"
              >
                {contactLinksFooter.map((contact) => {
                  const Icon = contactIcons[contact.platform];
                  const isExternal = contact.platform === "location";

                  return (
                    <li key={contact.platform} className="max-w-full">
                      <a
                        href={contact.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="group inline-flex max-w-full items-center gap-3 rounded-sm py-2 text-footer-muted transition-colors duration-300 hover:text-footer-foreground md:py-1"
                      >
                        <Icon
                          className="size-5 shrink-0 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                          aria-hidden="true"
                        />
                        <span className="sr-only">
                          {t(`contact.${contact.platform}`)}:{" "}
                        </span>
                        <span className="min-w-0 wrap-anywhere">
                          {contact.value}
                        </span>
                        {isExternal && (
                          <span className="sr-only">
                            {" "}
                            {a11y("opensInNewTab")}
                          </span>
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </address>
          </div>
        </div>

        {/* Sub-Footer */}
        <div className="flex flex-col items-center gap-4 py-6 text-center text-sm lg:flex-row lg:justify-between lg:text-left">
          <p>
            © {currentYear} {tApp("wordmark")}. {t("copyright")}
          </p>

          <nav aria-label={a11y("legalNavigation")}>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              {footerPages.map((page) => (
                <li key={page.key}>
                  <Link
                    href={page.href}
                    className="inline-block rounded-sm py-2 text-footer-muted transition-colors duration-300 hover:text-footer-foreground md:py-1"
                  >
                    {t(`links.pages.${page.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Demo Notice */}
        <div className="border-t border-footer-border py-4 text-center text-xs leading-relaxed text-footer-muted">
          <p>
            {t.rich("demoNotice", {
              author: (chunks) => (
                <a
                  href={author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline underline-offset-4 transition-colors duration-300 hover:text-footer-foreground"
                >
                  {chunks}
                  <span className="sr-only"> {a11y("opensInNewTab")}</span>
                </a>
              ),
            })}{" "}
            {t("imageCredits")}
          </p>
        </div>
      </div>
    </footer>
  );
}
