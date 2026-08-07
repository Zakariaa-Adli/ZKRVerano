import { useLocation } from "react-router-dom";
import Nav from "./Nav";
import TideLine, { type TideMode } from "./TideLine";
import MiniPlayer from "./MiniPlayer";
import PageTransition from "./PageTransition";
import CustomCursor from "./CustomCursor";
import Contact from "./Contact";

function modeForPath(pathname: string): TideMode {
  if (pathname.startsWith("/anime")) return "story";
  if (pathname.startsWith("/music")) return "wave";
  if (pathname === "/") return "ocean";
  return "grid";
}

export default function Layout() {
  const location = useLocation();

  return (
    <div className="relative">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[var(--coral)] focus:text-[var(--ink-deep)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>
      <CustomCursor />
      <Nav />
      <div className="grain" />
      <TideLine mode={modeForPath(location.pathname)} />
      <MiniPlayer />
      <main id="main">
        <PageTransition />
      </main>
      <Contact />
    </div>
  );
}
