import Hero from "../components/Hero";
import TickerBand from "../components/TickerBand";
import Intro from "../components/Intro";
import ArchiveIndex from "../components/ArchiveIndex";
import AnimeSpotlight from "../components/AnimeSpotlight";
import MusicSpotlight from "../components/MusicSpotlight";
import ClosingIndex from "../components/ClosingIndex";
import { usePageMeta } from "../hooks/usePageMeta";

export default function Home() {
  usePageMeta(
    "ZKR VERANO — A Personal Summer Archive",
    "A personal archive of anime, music, and summer memories — collected by Zakaria."
  );
  return (
    <>
      <Hero />
      <TickerBand />
      <Intro />
      <ArchiveIndex />
      <AnimeSpotlight />
      <MusicSpotlight />
      <ClosingIndex />
    </>
  );
}
