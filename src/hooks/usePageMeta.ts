import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  DEFAULT_OG_IMAGE_HEIGHT,
  DEFAULT_OG_IMAGE_WIDTH,
  SITE_DESCRIPTION,
  SITE_NAME,
  absoluteUrl,
  canonicalPath,
  siteOrigin,
} from "../lib/seo";

export type PageMetaOptions = {
  title: string;
  description?: string;
  /** Social preview image path or URL. Defaults to the site card. */
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  type?: "website" | "article";
  /** Set true for missing entries and the 404 page. */
  noindex?: boolean;
};

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMeta(attr: "name" | "property", key: string) {
  document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)?.remove();
}

function upsertCanonical(href: string) {
  let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Per-page title, description, canonical URL and Open Graph / Twitter
 * metadata. Every routed page calls this, so values never go stale and
 * never fall back to the previous page's metadata.
 */
export function usePageMeta({
  title,
  description = SITE_DESCRIPTION,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  imageWidth,
  imageHeight,
  type = "website",
  noindex = false,
}: PageMetaOptions) {
  const { pathname } = useLocation();

  useEffect(() => {
    const origin = siteOrigin();
    const path = canonicalPath(pathname);
    const url = absoluteUrl(path, origin);
    const imageUrl = absoluteUrl(image, origin);
    const resolvedWidth = imageWidth ?? (image === DEFAULT_OG_IMAGE ? DEFAULT_OG_IMAGE_WIDTH : undefined);
    const resolvedHeight = imageHeight ?? (image === DEFAULT_OG_IMAGE ? DEFAULT_OG_IMAGE_HEIGHT : undefined);

    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");

    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:url", url);
    upsertMeta("property", "og:image", imageUrl);
    upsertMeta("property", "og:image:alt", imageAlt);
    if (resolvedWidth) upsertMeta("property", "og:image:width", String(resolvedWidth));
    else removeMeta("property", "og:image:width");
    if (resolvedHeight) upsertMeta("property", "og:image:height", String(resolvedHeight));
    else removeMeta("property", "og:image:height");

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", imageUrl);
    upsertMeta("name", "twitter:image:alt", imageAlt);

    upsertCanonical(url);
  }, [title, description, image, imageAlt, imageWidth, imageHeight, type, noindex, pathname]);
}

