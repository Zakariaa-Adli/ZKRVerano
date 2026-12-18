import { useLocation } from "react-router-dom";
import Nav from "./Nav";
import TideLine, { type TideMode } from "./TideLine";
import MiniPlayer from "./MiniPlayer";
import PageTransition from "./PageTransition";
import Contact from "./Contact";

function modeForPath(pathname: string): TideMode {
  if (pathname.startsWith("/anime")) return "story";
  if (pathname.startsWith("/music")) return "wave";
  if (pathname === "/") return "ocean";
  return "grid";
}

const LIGHT_ROUTES = ["/gallery", "/favorites", "/about"];

export default function Layout() {
  const location = useLocation();
  const isLight = LIGHT_ROUTES.some((p) => location.pathname === p || location.pathname.startsWith(p + "/"));

  return (
    <div className="relative min-h-screen bg-ink text-foam">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-cyan focus:text-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>
      <Nav tone={isLight ? "light" : "dark"} />
      <TideLine mode={modeForPath(location.pathname)} />
      <MiniPlayer />
      <main id="main" className={isLight ? "room-paper" : undefined}>
        <PageTransition />
      </main>
      <Contact />
    </div>
  );
}
