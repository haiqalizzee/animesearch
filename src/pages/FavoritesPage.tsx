import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowLeft } from "lucide-react";
import { useAppSelector } from "../app/hooks";
import AnimeCard from "../components/AnimeCard";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";

export default function FavoritesPage() {
  const favorites = useAppSelector((state) => state.anime.favorites);
  const hasFavorites = favorites.length > 0;

  return (
    <div className="min-h-screen bg-black">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-gradient-to-b from-black via-black/95 to-transparent backdrop-blur-sm border-b border-white/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Back Button & Title */}
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-500/20">
                  <Heart className="w-6 h-6 text-red-500 fill-current" />
                </div>
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                    My Favorites
                  </h1>
                  <p className="text-sm text-white/60">
                    {favorites.length} {favorites.length === 1 ? "anime" : "anime"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Empty State */}
          {!hasFavorites && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center min-h-[60vh] text-center"
            >
              <div className="p-6 rounded-full bg-white/5 mb-6">
                <Heart className="w-16 h-16 text-white/20" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                No favorites yet
              </h2>
              <p className="text-white/60 mb-8 max-w-md">
                Start adding anime to your favorites by clicking the heart icon on any anime card!
              </p>
              <Link to="/">
                <Button size="lg" className="gap-2 bg-white text-black hover:bg-white/90">
                  <ArrowLeft className="w-4 h-4" />
                  Browse Anime
                </Button>
              </Link>
            </motion.div>
          )}

          {/* Favorites Grid */}
          <AnimatePresence mode="wait">
            {hasFavorites && (
              <motion.div
                key="favorites-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
              >
                {favorites.map((anime, index) => (
                  <AnimeCard key={anime.mal_id} anime={anime} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

