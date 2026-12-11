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
    <footer className="bg-foreground pt-16 text-zinc-300 **:focus-visible:outline-2 **:focus-visible:outline-offset-2 **:focus-visible:outline-white">
      <div className="mx-auto max-w-full px-(--gutter)">
        <div className="grid gap-12 border-b border-white/10 pb-16 text-center md:grid-cols-3 md:gap-8 md:text-left lg:grid-cols-[1.5fr_1fr_1.25fr] lg:gap-12">
          {/* Logo and social media */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" aria-label={a11y("homeLink")} className="rounded-sm">
              <Image src="/images/icon2.png" alt="" width={140} height={140} />
            </Link>
            <p className="mt-6 max-w-xs text-lg leading-relaxed">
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
                        className={`flex size-10 items-center justify-center rounded-full border border-white/20 bg-black text-white transition duration-300 ease-out ${socialColors[social.platform]}`}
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
            className="flex flex-col items-center md:items-start md:justify-self-center lg:justify-self-end"
          >
            <h2
              id="footer-sections-title"
              className="mb-5 text-sm font-medium uppercase tracking-widest text-white"
            >
              {t("links.sections.title")}
            </h2>
            <ul className="flex flex-col items-center gap-2 text-sm md:items-start">
              {quickLinks.map(({ key, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-block rounded-sm py-1 text-zinc-300 transition-colors duration-300 hover:text-white"
                  >
                    {tNav(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="flex min-w-0 flex-col items-center md:items-start md:justify-self-start lg:justify-self-end">
            {" "}
            <h2 className="mb-5 text-sm font-medium uppercase tracking-widest text-white">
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
                        className="group inline-flex max-w-full items-center gap-3 rounded-sm py-1 text-zinc-300 transition-colors duration-300 hover:text-white"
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
        <div className="flex flex-col items-center gap-4 py-6 text-center text-sm md:flex-row md:justify-between md:text-left">
          <p>
            © {currentYear} {tApp("wordmark")}. {t("copyright")}
          </p>

          <nav aria-label={a11y("legalNavigation")}>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
              {footerPages.map((page) => (
                <li key={page.key}>
                  <Link
                    href={page.href}
                    className="inline-block rounded-sm py-1 text-zinc-300 transition-colors duration-300 hover:text-white"
                  >
                    {t(`links.pages.${page.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Demo Notice */}
        <div className="border-t border-white/10 py-4 text-center text-xs text-zinc-400">
          <p>
            {t.rich("demoNotice", {
              author: (chunks) => (
                <a
                  href={author.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline underline-offset-4 transition-colors duration-300 hover:text-white"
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
