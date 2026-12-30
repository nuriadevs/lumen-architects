import type { MetadataRoute } from "next";

const BASE_URL = "https://lumen-architects-tz76.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const es = `${BASE_URL}/es`;
  const en = `${BASE_URL}/en`;

  const languages = {
    es,
    en,
    "x-default": es,
  };

  return [
    { url: es, alternates: { languages } },
    { url: en, alternates: { languages } },
  ];
}
