import { useEffect } from "react";

function upsertMeta(name: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("name", name);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", content);
  return previous;
}

/**
 * Real per-page <title> and meta description — actual SEO/UX value, not
 * decoration. Restores the previous values on unmount so navigating away
 * never leaves a stale description behind.
 */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    let previousDescription: string | null = null;
    if (description) {
      previousDescription = upsertMeta("description", description);
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== null) {
        upsertMeta("description", previousDescription);
      }
    };
  }, [title, description]);
}
