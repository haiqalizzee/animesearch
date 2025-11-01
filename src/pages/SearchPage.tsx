import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, X, Heart } from "lucide-react";
import { fetchAnime, fetchSuggestedAnime, setPage, setQuery } from "../features/anime/animeSlice";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import useDebounce from "../hooks/useDebounce";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import AnimeCard from "../components/AnimeCard";
import AnimeCardSkeleton from "../components/AnimeCardSkeleton";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import { Link } from "react-router-dom";

export default function SearchPage() {
  const dispatch = useAppDispatch();
  const { query, results, loading, page, error } = useAppSelector(
    (state) => state.anime
  );
  const debouncedQuery = useDebounce(query, 250);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Handle header show/hide on scroll
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          
          // Show header when at the top of the page
          if (currentScrollY < 10) {
            setShowHeader(true);
          }
          // Show header when scrolling up, hide when scrolling down
          else if (currentScrollY < lastScrollY) {
            setShowHeader(true);
          } else if (currentScrollY > lastScrollY && currentScrollY > 80) {
            setShowHeader(false);
          }
          
          setLastScrollY(currentScrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Fetch suggested anime on first load
  useEffect(() => {
    if (!query) {
      dispatch(fetchSuggestedAnime());
    }
    setIsInitialLoad(false);
  }, [dispatch]);

  // Handle search + fallback to suggested when cleared
  useEffect(() => {
    if (debouncedQuery.trim()) {
      dispatch(fetchAnime({ query: debouncedQuery.trim(), page }));
    } else if (!isInitialLoad) {
      dispatch(fetchSuggestedAnime());
    }
  }, [debouncedQuery, page, dispatch, isInitialLoad]);

  const handleRetry = () => {
    if (debouncedQuery.trim()) {
      dispatch(fetchAnime({ query: debouncedQuery.trim(), page }));
    } else {
      dispatch(fetchSuggestedAnime());
    }
  };

  const handleClearSearch = () => {
    dispatch(setQuery(""));
  };

  const hasResults = results.length > 0;
  const showEmptyState = !loading && !error && !hasResults;
  const showError = !loading && error;
  const featuredAnimes = results.slice(0, 5);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-advance slides
  useEffect(() => {
    if (!query && featuredAnimes.length > 0) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % featuredAnimes.length);
      }, 5000);
      return () => clearInterval(timer);
    }
  }, [query, featuredAnimes.length]);

  return (
    <div className="min-h-screen bg-black">
      {/* Header Navigation */}
      <motion.header 
        initial={{ y: 0 }}
        animate={{ y: showHeader ? 0 : "-100%" }}
        transition={{ 
          duration: 0.3, 
          ease: [0.4, 0, 0.2, 1],
          type: "tween"
        }}
        style={{ willChange: "transform" }}
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/90 to-transparent backdrop-blur-sm"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            {/* Logo & Navigation */}
            <div className="flex items-center gap-8">
              <motion.h1 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-2xl md:text-3xl font-bold text-white tracking-tight"
              >
                AnimeSearch
              </motion.h1>
              <Link to="/favorites">
                <Button 
                  variant="ghost" 
                  className="hidden sm:flex items-center gap-2 text-white hover:bg-white/10 hover:text-white"
                >
                  <motion.div
                    animate={{ 
                      scale: results.length > 0 ? [1, 1.2, 1] : 1 
                    }}
                    transition={{ 
                      duration: 0.3,
                      repeat: results.length > 0 ? 0 : 0 
                    }}
                  >
                    <Heart className="w-4 h-4" />
                  </motion.div>
                  <span className="hidden md:inline">My Favorites</span>
                </Button>
              </Link>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-4 hidden lg:block">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none z-10" />
                <Input
                  value={query}
                  onChange={(e) => dispatch(setQuery(e.target.value))}
                  placeholder="Search"
                  className="pl-10 pr-10 h-10 text-sm bg-white/10 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-1 focus-visible:ring-white/20 focus-visible:bg-white/15 transition-all"
                />
                <AnimatePresence>
                  {query && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      onClick={handleClearSearch}
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-white/40 hover:text-white transition-colors z-10 p-0 m-0"
                    >
                      <X className="w-4 h-4" />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="lg:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none z-10" />
              <Input
                value={query}
                onChange={(e) => dispatch(setQuery(e.target.value))}
                placeholder="Search for anime..."
                className="pl-10 pr-10 h-10 text-sm bg-white/10 border-white/10 text-white placeholder:text-white/40 focus-visible:ring-1 focus-visible:ring-white/20 focus-visible:bg-white/15 transition-all"
              />
              <AnimatePresence>
                {query && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    onClick={handleClearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-white/40 hover:text-white transition-colors z-10 p-0 m-0"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section - Loading Skeleton */}
      {!query && loading && (
        <section className="relative h-[80vh] overflow-hidden bg-zinc-900">
          <div className="absolute inset-0 animate-pulse">
            <div className="w-full h-full bg-gradient-to-r from-zinc-800 to-zinc-900" />
          </div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
            <div className="max-w-2xl pt-16">
              <div className="h-16 bg-zinc-800 rounded-lg mb-4 animate-pulse w-3/4" />
              <div className="space-y-2 mb-8">
                <div className="h-4 bg-zinc-800 rounded animate-pulse w-full" />
                <div className="h-4 bg-zinc-800 rounded animate-pulse w-5/6" />
                <div className="h-4 bg-zinc-800 rounded animate-pulse w-4/6" />
              </div>
              <div className="flex gap-4">
                <div className="h-12 w-40 bg-zinc-800 rounded-lg animate-pulse" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Hero Section - Carousel */}
      {!query && !loading && featuredAnimes.length > 0 && (
        <section className="relative h-[80vh] overflow-hidden">
          <AnimatePresence mode="wait">
            {featuredAnimes.map((anime, index) => (
              index === currentSlide && (
                <motion.div
                  key={anime.mal_id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  {/* Background Image */}
                  <div className="absolute inset-0">
                    <img
                      src={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
                      alt={anime.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  </div>

                  {/* Hero Content */}
                  <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
                    <div className="max-w-2xl pt-16">
                      <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight"
                      >
                        {anime.title}
                      </motion.h2>
                      
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-white/90 text-base md:text-lg mb-8 line-clamp-3 leading-relaxed"
                      >
                        {anime.synopsis || "Discover this amazing anime series and immerse yourself in an unforgettable story."}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap gap-4"
                      >
                        <Link to={`/anime/${anime.mal_id}`}>
                          <Button size="lg" className="bg-white text-black hover:bg-white/90 gap-2">
                            More Details
                          </Button>
                        </Link>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="absolute bottom-8 right-8 z-20 flex items-center gap-3">
            {/* Slide Indicators */}
            <div className="flex gap-2 mr-4">
              {featuredAnimes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'w-8 bg-white' 
                      : 'w-1 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Previous/Next Buttons */}
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setCurrentSlide((prev) => (prev - 1 + featuredAnimes.length) % featuredAnimes.length)}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-white/20"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setCurrentSlide((prev) => (prev + 1) % featuredAnimes.length)}
              className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border-white/20"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="relative z-10 bg-gradient-to-b from-transparent to-black">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12" style={{ paddingTop: query ? '120px' : '0' }}>
          {/* Section Title */}
          {!query && hasResults && (
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl font-bold text-white mb-8"
            >
              Special For You
            </motion.h3>
          )}

          {/* Search Results Title */}
          {query && !loading && hasResults && (
            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xl md:text-2xl font-semibold text-white mb-6"
            >
              Search results for "<span className="text-primary">{query}</span>"
            </motion.h3>
          )}

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              {Array.from({ length: 12 }).map((_, i) => (
                <AnimeCardSkeleton key={i} />
              ))}
            </div>
          )}

          {/* Error State */}
          {showError && <ErrorState message={error || undefined} onRetry={handleRetry} />}

          {/* Empty State */}
          {showEmptyState && <EmptyState query={query} />}

          {/* Results Grid */}
          <AnimatePresence mode="wait">
            {!loading && hasResults && (
              <motion.div
                key={`results-${page}-${query}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
              >
                {results.slice(0, 24).map((anime, index) => (
                  <AnimeCard key={anime.mal_id} anime={anime} index={index} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pagination */}
          {hasResults && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-center gap-4 mt-16 mb-8"
            >
              <Button
                onClick={() => dispatch(setPage(page - 1))}
                disabled={page === 1 || loading}
                variant="outline"
                size="lg"
                className="gap-2 border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
              </Button>
              
              <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                <span className="text-sm text-white/60">Page</span>
                <span className="text-lg font-semibold text-white">{page}</span>
              </div>

              <Button
                onClick={() => dispatch(setPage(page + 1))}
                disabled={loading}
                variant="outline"
                size="lg"
                className="gap-2 border-white/20 text-white hover:bg-white/10"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
