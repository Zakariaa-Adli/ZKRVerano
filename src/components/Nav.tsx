/*
 * ZKR VERANO — Nav
 * Fixed bar that adapts to the room: light ink-on-transparent over dark
 * rooms, ink-on-paper over the daylight rooms. The logo mark returns home.
 */
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LINKS = [
  { to: "/", label: "COVER", num: "01" },
  { to: "/anime", label: "ANIME", num: "02" },
  { to: "/music", label: "MUSIC", num: "03" },
  { to: "/gallery", label: "GALLERY", num: "04" },
  { to: "/favorites", label: "FAVORITES", num: "05" },
  { to: "/about", label: "ABOUT", num: "06" },
];

const DESKTOP_LINKS = LINKS.filter((l) => l.to !== "/");
const LOGO_SRC = "/logo/zkr.jpg";

function isActivePath(current: string, target: string) {
  if (target === "/") return current === "/";
  return current === target || current.startsWith(target + "/");
}

export default function Nav({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const reduced = useReducedMotion();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Mobile menu: initial focus, focus trap (menu links + the close toggle),
  // Escape to close, and focus restore to the toggle on close.
  useEffect(() => {
    if (!mobileOpen) return;
    const overlay = overlayRef.current;
    const toggle = toggleRef.current;
    const focusTimer = requestAnimationFrame(() => {
      overlay?.querySelector<HTMLElement>("a[href]")?.focus();
    });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        return;
      }
      if (e.key !== "Tab") return;
      const links = Array.from(overlay?.querySelectorAll<HTMLElement>("a[href]") ?? []);
      const order: HTMLElement[] = toggle ? [...links, toggle] : links;
      if (order.length === 0) return;
      // Move focus manually so the loop works even in browsers that skip
      // links during native Tab navigation (Safari / WebKit default).
      e.preventDefault();
      const active = document.activeElement as HTMLElement | null;
      const index = active ? order.indexOf(active) : -1;
      const nextIndex = e.shiftKey
        ? index <= 0
          ? order.length - 1
          : index - 1
        : index === -1 || index === order.length - 1
          ? 0
          : index + 1;
      order[nextIndex]?.focus();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [mobileOpen]);

  const light = tone === "light" && !mobileOpen;

  const barClass = mobileOpen
    ? "bg-ink border-b border-white/10"
    : light
      ? "bg-paper/92 backdrop-blur-md border-b border-inktext/10"
      : scrolled
        ? "bg-ink/90 backdrop-blur-md border-b border-white/10"
        : "bg-gradient-to-b from-ink/65 via-ink/25 to-transparent border-b border-transparent";

  const textClass = light ? "text-inktext" : "text-foam";
  const mutedClass = light ? "text-muted-light" : "text-muted-dark";

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[70] transition-colors duration-500 ${barClass}`}>
        <nav aria-label="Primary" className="shell flex items-center justify-between py-4 md:py-5">
          <Link to="/" className={`flex items-center gap-3 group shrink-0 ${textClass}`} aria-label="ZKR VERANO — cover">
            {logoOk && (
              <img
                src={LOGO_SRC}
                alt=""
                width={32}
                height={32}
                onError={() => setLogoOk(false)}
                className="w-8 h-8 object-cover rounded-full ring-1 ring-current/15 transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <span className="label tracking-[0.24em]">ZKR</span>
          </Link>

          <ul className="hidden md:flex items-center gap-8 lg:gap-10 flex-wrap">
            {DESKTOP_LINKS.map((l) => {
              const active = isActivePath(pathname, l.to);
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    aria-current={active ? "page" : undefined}
                    className={`label relative pb-1 transition-colors duration-300 ${
                      active ? textClass : mutedClass
                    } ${light ? "hover:text-inktext" : "hover:text-foam"}`}
                  >
                    {l.label}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-px origin-left transition-transform duration-300 ${
                        light ? "bg-printred" : "bg-cyan"
                      } ${active ? "scale-x-100" : "scale-x-0"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            ref={toggleRef}
            className={`md:hidden w-14 h-14 -mr-2 flex items-center justify-center ${textClass}`}
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <line x1="3" y1="3" x2="17" y2="17" />
                <line x1="17" y1="3" x2="3" y2="17" />
              </svg>
            ) : (
              <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <line x1="0" y1="1" x2="22" y2="1" />
                <line x1="0" y1="7" x2="22" y2="7" />
                <line x1="0" y1="13" x2="22" y2="13" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={overlayRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="fixed inset-0 z-[60] bg-ink text-foam md:hidden flex flex-col px-6 pt-28 pb-10 overflow-y-auto"
          >
            <ul className="space-y-5">
              {LINKS.map((l, i) => {
                const active = isActivePath(pathname, l.to);
                return (
                  <motion.li
                    key={l.to}
                    initial={reduced ? undefined : { opacity: 0, x: -16 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.045, duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                  >
                    <Link
                      to={l.to}
                      aria-current={active ? "page" : undefined}
                      className="flex items-baseline gap-4 py-1"
                    >
                      <span className="label text-muted-dark w-6">{l.num}</span>
                      <span
                        className={`display italic text-5xl leading-none ${
                          active ? "text-cyan" : "text-foam"
                        }`}
                      >
                        {l.label.toLowerCase()}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <p className="label text-muted-dark mt-auto pt-12">ZKR VERANO — 2026</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
