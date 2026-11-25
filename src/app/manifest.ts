import type { MetadataRoute } from "next";
import { htmlLang, t } from "@/i18n";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: t.site.name,
    short_name: t.site.shortName,
    description: t.site.metaDescription,
    lang: htmlLang,
    start_url: "/",
    display: "standalone",
    background_color: "#f6f5f1",
    theme_color: "#f6f5f1",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
