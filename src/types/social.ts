import type { ContactIconKey, SocialIconKey } from "@/lib/constants/icons";

export interface SocialLink {
  platform: SocialIconKey;
  label: string;
  href: string;
}

export interface ContactLink {
  platform: ContactIconKey;
  value: string;
  href: string;
}
