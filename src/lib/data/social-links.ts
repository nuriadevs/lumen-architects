import type { SocialIconKey } from "@/lib/constants/icons";
import type { ContactLink, SocialLink } from "@/types/social";

export const socialLinksFooter: SocialLink[] = [
  {
    platform: "instagram",
    label: "Instagram",
    href: "https://instagram.com/",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/",
  },
];

export const contactLinksFooter: ContactLink[] = [
  {
    platform: "location",
    value: "Calle Ejemplo, 1, 29000 Málaga",
    href: "https://www.google.com/maps/search/?api=1&query=Málaga",
  },
  {
    platform: "phone",
    value: "+34 000 000 000",
    href: "tel:+34600000000",
  },
  {
    platform: "email",
    value: "lumen@example.com",
    href: "mailto:lumen@example.com",
  },
];

export const socialColors: Record<SocialIconKey, string> = {
  instagram:
    "hover:text-pink-500 hover:transition-colors duration-300 ease-in-out",
  linkedin:
    "hover:text-blue-700 hover:transition-colors duration-300 ease-in-out",
};
