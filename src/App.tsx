import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PlayerProvider } from "./contexts/PlayerContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

// Route-level code splitting: Home stays in the first load, every other
// room loads on demand.
const AnimeCollection = lazy(() => import("./pages/AnimeCollection"));
const AnimeDetail = lazy(() => import("./pages/AnimeDetail"));
const MusicCollection = lazy(() => import("./pages/MusicCollection"));
const MusicDetail = lazy(() => import("./pages/MusicDetail"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));

export default function App() {
  return (
    <BrowserRouter>
      <PlayerProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="anime" element={<AnimeCollection />} />
            <Route path="anime/:slug" element={<AnimeDetail />} />
            <Route path="music" element={<MusicCollection />} />
            <Route path="music/:slug" element={<MusicDetail />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </PlayerProvider>
    </BrowserRouter>
  );
}
