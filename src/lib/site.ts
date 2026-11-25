/** Site-wide facts that are not translatable UI text. */
export const site = {
  author: "Nurislom",
  telegram: "Nur1slommm",
  email: "aloqauchunnurislom@gmail.com",
  /**
   * Public address of the site, used for absolute links (Open Graph, sitemap).
   * Set NEXT_PUBLIC_SITE_URL when deploying, e.g. https://xarita.uz
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
} as const;
