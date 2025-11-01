import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Star, Calendar, Film, Play, Clock, Award, TrendingUp, Heart } from "lucide-react";
import axios from "axios";
import type { Anime } from "../features/anime/types";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Skeleton } from "../components/ui/skeleton";
import ErrorState from "../components/ErrorState";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { addFavorite, removeFavorite } from "../features/anime/animeSlice";

export default function DetailPage() {
  const { id } = useParams();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state) => state.anime.favorites);
  const [anime, setAnime] = useState<Anime | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isFavorite = anime ? favorites.some((fav) => fav.mal_id === anime.mal_id) : false;

  const handleFavoriteClick = () => {
    if (anime) {
      if (isFavorite) {
        dispatch(removeFavorite(anime.mal_id));
      } else {
        dispatch(addFavorite(anime));
      }
    }
  };

  useEffect(() => {
    setLoading(true);
    setError(null);
    axios
      .get(`https://api.jikan.moe/v4/anime/${id}`)
      .then((res) => {
        setAnime(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load anime details");
        setLoading(false);
      });
  }, [id]);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    axios
      .get(`https://api.jikan.moe/v4/anime/${id}`)
      .then((res) => {
        setAnime(res.data.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to load anime details");
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header Skeleton */}
        <div className="relative h-20 sm:h-[45vh] bg-muted/20">
          <Skeleton className="w-full h-full" />
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col lg:flex-row gap-8 -mt-4 sm:-mt-36 lg:-mt-40 relative z-10">
              <Skeleton className="w-full lg:w-80 aspect-[2/3] rounded-lg" />
              <div className="flex-1 space-y-4">
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-6 w-1/2" />
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-20" />
                </div>
                <Skeleton className="h-32 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !anime) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border/40 bg-background/95 backdrop-blur">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link to="/">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Search
              </Button>
            </Link>
          </div>
        </header>
        <ErrorState message={error || undefined} onRetry={handleRetry} />
      </div>
    );
  }

  const imageUrl = anime.images.jpg.large_image_url || anime.images.jpg.image_url;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Backdrop */}
      <div className="relative h-20 sm:h-[45vh] overflow-hidden">
        {/* Backdrop Image */}
        <div className="absolute inset-0">
          <img
            src={imageUrl}
            alt=""
            className="w-full h-full object-cover blur-2xl scale-110 opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />
        </div>

        {/* Header Navigation */}
        <header className="relative z-10 border-b border-border/20 bg-background/30 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <Link to="/">
              <Button variant="ghost" className="gap-2 hover:bg-background/50">
                <ArrowLeft className="w-4 h-4" />
                Back to Search
              </Button>
            </Link>
          </div>
        </header>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-8 -mt-4 sm:-mt-36 lg:-mt-40 relative z-10">
            {/* Poster */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-shrink-0"
            >
              <div className="w-full sm:w-80 lg:w-80 aspect-[2/3] rounded-lg overflow-hidden shadow-2xl shadow-black/50 border border-border/20">
                <img
                  src={imageUrl}
                  alt={anime.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-1 space-y-6"
            >
              {/* Title */}
              <div>
                <div className="flex items-start gap-4 mb-3">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground flex-1">
                    {anime.title}
                  </h1>
                  {/* Favorite Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFavoriteClick}
                    className={`p-3 rounded-full transition-all duration-200 shadow-lg ${
                      isFavorite
                        ? "bg-red-500 text-white hover:bg-red-600"
                        : "bg-card border border-border text-muted-foreground hover:text-red-500 hover:border-red-500"
                    }`}
                    aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
                  >
                    <Heart
                      className={`w-6 h-6 transition-all ${isFavorite ? "fill-current" : ""}`}
                    />
                  </motion.button>
                </div>
                
                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  {anime.score && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-500/20 border border-yellow-500/30">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold text-yellow-400">{anime.score}</span>
                    </div>
                  )}
                  {anime.year && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/50 border border-border/50">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{anime.year}</span>
                    </div>
                  )}
                  {anime.type && (
                    <Badge variant="secondary" className="px-3 py-1.5">
                      <Film className="w-3 h-3 mr-1.5" />
                      {anime.type}
                    </Badge>
                  )}
                  {anime.episodes && (
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/50 border border-border/50">
                      <Play className="w-4 h-4 text-muted-foreground" />
                      <span>{anime.episodes} Episodes</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Genres */}
              {anime.genres && anime.genres.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {anime.genres.map((genre) => (
                    <Badge key={genre.mal_id} variant="outline" className="px-3 py-1">
                      {genre.name}
                    </Badge>
                  ))}
                </div>
              )}

              {/* Synopsis */}
              {anime.synopsis && (
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">Synopsis</h2>
                  <p className="text-muted-foreground leading-relaxed text-base">
                    {anime.synopsis}
                  </p>
                </div>
              )}

              {/* Additional Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border/50">
                {anime.status && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Status</p>
                      <p className="font-medium">{anime.status}</p>
                    </div>
                  </div>
                )}
                
                {anime.rating && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                      <p className="font-medium">{anime.rating}</p>
                    </div>
                  </div>
                )}

                {anime.aired?.string && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Aired</p>
                      <p className="font-medium">{anime.aired.string}</p>
                    </div>
                  </div>
                )}

                {anime.studios && anime.studios.length > 0 && (
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Film className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Studio</p>
                      <p className="font-medium">
                        {anime.studios.map((s) => s.name).join(", ")}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
