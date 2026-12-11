import { type LucideIcon, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { FaInstagram, FaLinkedin } from "react-icons/fa6";

export const socialIcons = {
  instagram: FaInstagram,
  linkedin: FaLinkedin,
} as const;

export const contactIcons = {
  location: MapPin,
  phone: Phone,
  email: Mail,
} as const;

export const mobileMenuIcons = {
  menu: Menu,
  close: X,
} as const;

export type ContactIconKey = keyof typeof contactIcons;
export type SocialIconKey = keyof typeof socialIcons;
export type MobileMenuIconKey = keyof typeof mobileMenuIcons;

export type { LucideIcon };
