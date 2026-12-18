// Single source of truth for site-wide SEO values.
//
// The production domain is not hard-coded. Set VITE_SITE_URL at build time
// to inject canonical / Open Graph URLs into the static HTML and to emit an
// absolute sitemap. Without it, the app uses the current window origin at
// runtime, so canonical and social URLs always match where the site is
// actually served from.

export const SITE_NAME = "ZKR VERANO";
export const SITE_TITLE = "ZKR VERANO — A Personal Archive of Summer";
export const SITE_DESCRIPTION =
  "ZKR VERANO — a personal summer archive of anime, music, and images, kept by Zakaria.";
export const DEFAULT_OG_IMAGE = "/og/zkr-verano.jpg";
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_ALT = "ZKR VERANO — a personal archive of summer";

const ENV_ORIGIN = ((import.meta.env.VITE_SITE_URL as string | undefined) ?? "")
  .trim()
  .replace(/\/+$/, "");

export function siteOrigin(): string {
  if (ENV_ORIGIN) return ENV_ORIGIN;
  if (typeof window !== "undefined") return window.location.origin;
  return "";
}

/** Turn a site path into an absolute URL for whichever origin is active. */
export function absoluteUrl(pathOrUrl: string, origin: string = siteOrigin()): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return origin ? `${origin}${path}` : path;
}

/** Canonical form of a pathname — no trailing slash, except the root. */
export function canonicalPath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "");
}
