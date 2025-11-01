import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Calendar, Heart } from "lucide-react";
import type { Anime } from "../features/anime/types";
import { Badge } from "./ui/badge";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addFavorite, removeFavorite } from "../features/anime/animeSlice";

interface AnimeCardProps {
  anime: Anime;
  index: number;
}

export default function AnimeCard({ anime, index }: AnimeCardProps) {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.anime.favorites);
  const isFavorite = favorites.some((fav) => fav.mal_id === anime.mal_id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite) {
      dispatch(removeFavorite(anime.mal_id));
    } else {
      dispatch(addFavorite(anime));
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={`/anime/${anime.mal_id}`}>
        <div className="group relative overflow-hidden rounded-lg transition-all duration-300 hover:scale-[1.05] hover:z-10">
          {/* Main Image Container */}
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-zinc-900">
            {/* Favorite Button */}
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleFavoriteClick}
              className={`absolute top-2 right-2 z-20 p-2 rounded-full backdrop-blur-md transition-all duration-200 ${
                isFavorite
                  ? "bg-red-500/90 text-white"
                  : "bg-black/40 text-white hover:bg-black/60"
              }`}
              aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            >
              <Heart
                className={`w-4 h-4 transition-all ${isFavorite ? "fill-current" : ""}`}
              />
            </motion.button>

            <div className="relative w-full h-full transition-transform duration-500 group-hover:scale-110">
              <img
                src={anime.images.jpg.image_url}
                alt={anime.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              
              {/* Gradient Overlay - Always visible */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />
              
              {/* Hover Overlay with Enhanced Info */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute inset-0 flex flex-col justify-end p-4">
                {/* Rating and Year */}
                <div className="flex items-center gap-2 mb-3">
                  {anime.score && (
                    <div className="flex items-center gap-1 bg-yellow-500/90 px-2 py-1 rounded">
                      <Star className="w-3 h-3 fill-yellow-900 text-yellow-900" />
                      <span className="text-xs font-bold text-yellow-900">{anime.score}</span>
                    </div>
                  )}
                  {anime.year && (
                    <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
                      <Calendar className="w-3 h-3 text-white" />
                      <span className="text-xs font-medium text-white">{anime.year}</span>
                    </div>
                  )}
                  {anime.type && (
                    <Badge variant="secondary" className="text-xs bg-white/20 text-white border-0">
                      {anime.type}
                    </Badge>
                  )}
                </div>

                {/* Genres */}
                {anime.genres && anime.genres.length > 0 && (
                  <div className="flex gap-1 flex-wrap">
                    {anime.genres.slice(0, 2).map((genre) => (
                      <span
                        key={genre.mal_id}
                        className="text-xs px-2 py-0.5 bg-white/10 backdrop-blur-sm rounded text-white/90"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            </div>

            {/* Title overlay at bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-0 group-hover:translate-y-full transition-transform duration-300">
              <h3 className="font-semibold text-sm line-clamp-2 leading-tight text-white drop-shadow-lg">
                {anime.title}
              </h3>
              {anime.year && (
                <p className="text-xs text-white/80 mt-1">{anime.year}, {anime.type || 'Anime'}</p>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

