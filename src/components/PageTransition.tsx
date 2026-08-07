import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "../hooks/useReducedMotion";

/**
 * Wraps the routed page content so navigating feels like opening a new
 * chapter instead of an instant swap. `mode="wait"` fully unmounts the
 * outgoing page before the incoming one mounts — deliberately avoiding
 * any overlap/shared-element complexity, since a route transition that
 * might silently break on some browsers is worse than no transition.
 */
export default function PageTransition() {
  const location = useLocation();
  const reduced = useReducedMotion();

  if (reduced) return <Outlet />;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, clipPath: "inset(0 0 4% 0)" }}
        animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
}
