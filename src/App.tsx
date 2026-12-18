import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PlayerProvider } from "./contexts/PlayerContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AnimeCollection from "./pages/AnimeCollection";
import AnimeDetail from "./pages/AnimeDetail";
import MusicCollection from "./pages/MusicCollection";
import MusicDetail from "./pages/MusicDetail";
import GalleryPage from "./pages/GalleryPage";
import FavoritesPage from "./pages/FavoritesPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";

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
