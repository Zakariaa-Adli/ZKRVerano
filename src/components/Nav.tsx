/*
 * ZKR VERANO — PremiumNav
 * Magazine Noir aesthetic (Project B design, ported onto Project A's
 * react-router-dom routing/stack):
 * - Fixed top nav, transparent → opaque on scroll
 * - Left: logo + "ZKR" wordmark
 * - Center: editorial uppercase links with hairline hover
 * - Right: mobile hamburger → full-screen overlay
 */
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

const LINKS = [
  { to: "/", label: "HOME", num: "01" },
  { to: "/anime", label: "ANIME", num: "02" },
  { to: "/music", label: "MUSIC", num: "03" },
  { to: "/gallery", label: "GALLERY", num: "04" },
  { to: "/favorites", label: "FAVORITES", num: "05" },
  { to: "/about", label: "ABOUT", num: "06" },
];

const LOGO_SRC = "/logo/zkr.jpg";

function isActivePath(current: string, target: string) {
  if (target === "/") return current === "/";
  return current === target || current.startsWith(target + "/");
}

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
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

  return (
    <>
      {/* Desktop: fixed top nav with editorial minimalism */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled ? "bg-[#0a0a0a]/92 backdrop-blur-xl border-b border-[var(--color-sand)]/6" : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="flex items-center justify-between px-6 md:px-10 lg:px-14 py-5 md:py-6"
        >
          <Link to="/" className="flex items-center gap-3 group shrink-0" aria-label="ZKR VERANO — home">
            {logoOk && (
              <img
                src={LOGO_SRC}
                alt=""
                onError={() => setLogoOk(false)}
                className="w-8 h-8 object-cover rounded-full opacity-70 group-hover:opacity-100 transition-opacity duration-500"
              />
            )}
            <span className="editorial-label text-[var(--color-sand)] opacity-50 group-hover:opacity-100 transition-opacity duration-500">
              ZKR
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-10">
            {LINKS.map((l) => {
              const active = isActivePath(pathname, l.to);
              return (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    aria-current={active ? "page" : undefined}
                    className={`editorial-label hairline-draw transition-colors duration-500 ${
                      active
                        ? "text-[var(--color-warm-white)]"
                        : "text-[var(--color-sand)] opacity-40 hover:opacity-100"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <button
            className="md:hidden editorial-label text-[var(--color-sand)] opacity-60 hover:opacity-100 transition-opacity w-10 h-10 flex items-center justify-center"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <line x1="3" y1="3" x2="15" y2="15" />
                <line x1="15" y1="3" x2="3" y2="15" />
              </svg>
            ) : (
              <svg width="20" height="14" viewBox="0 0 20 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                <line x1="0" y1="1" x2="20" y2="1" />
                <line x1="0" y1="7" x2="20" y2="7" />
                <line x1="0" y1="13" x2="20" y2="13" />
              </svg>
            )}
          </button>
        </nav>
      </header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-[#0a0a0a]/97 backdrop-blur-2xl flex flex-col justify-center px-8"
          >
            <ul className="space-y-10">
              {LINKS.map((l, i) => {
                const active = isActivePath(pathname, l.to);
                return (
                  <motion.li
                    key={l.to}
                    initial={reduced ? undefined : { opacity: 0, x: -20 }}
                    animate={reduced ? undefined : { opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={l.to}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-baseline gap-5 ${
                        active ? "text-[var(--color-warm-white)]" : "text-[var(--color-sand)]"
                      }`}
                    >
                      <span className="editorial-label text-xs text-[var(--color-sand-faint)] w-6 text-right">
                        {l.num}
                      </span>
                      <span className="editorial-display text-5xl md:text-6xl">
                        {l.label.toLowerCase()}
                      </span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="editorial-label text-[var(--color-sand-faint)] mt-16"
            >
              ZKR VERANO — 2026
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
