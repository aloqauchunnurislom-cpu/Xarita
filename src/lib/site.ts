function siteUrl(): string {
  const vercel = process.env.VERCEL_ENV === "production" ? process.env.VERCEL_PROJECT_PRODUCTION_URL : undefined;
  const raw = vercel ? `https://${vercel}` : (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
  return raw.trim().replace(/\/+$/, "");
}

/** Site-wide facts that are not translatable UI text. */
export const site = {
  author: "Nurislom",
  telegram: "Nur1slommm",
  email: "aloqauchunnurislom@gmail.com",
  /**
   * Public address of the site, used for absolute links (Open Graph, sitemap) — server side only.
   * On Vercel production it is the project's real production domain (system env, follows a custom domain
   * automatically); elsewhere NEXT_PUBLIC_SITE_URL, e.g. https://xarita.uz; locally http://localhost:3000.
   */
  url: siteUrl(),
} as const;
