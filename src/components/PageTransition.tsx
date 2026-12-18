import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

function RouteFallback() {
  return (
    <div className="min-h-[70svh] flex items-center justify-center" role="status" aria-live="polite">
      <span className="label text-muted-dark">Opening the room…</span>
    </div>
  );
}

/**
 * Wraps routed page content so navigating feels like walking into the next
 * room. Also restores scroll position to the top on each route change.
 * Lazy route chunks suspend inside this boundary.
 */
export default function PageTransition() {
  const location = useLocation();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname, location.hash]);

  if (reduced) {
    return (
      <Suspense fallback={<RouteFallback />}>
        <Outlet />
      </Suspense>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Outlet />
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}
