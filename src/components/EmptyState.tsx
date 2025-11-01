import { SearchX, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

interface EmptyStateProps {
  query?: string;
}

export default function EmptyState({ query }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-20 px-4"
    >
      <div className="w-20 h-20 rounded-full bg-muted/50 flex items-center justify-center mb-4">
        <SearchX className="w-10 h-10 text-muted-foreground" />
      </div>
      <h3 className="text-2xl font-semibold mb-2">No results found</h3>
      <p className="text-muted-foreground text-center max-w-md">
        {query ? (
          <>
            We couldn't find any anime matching "<span className="font-semibold text-foreground">{query}</span>".
            Try searching with different keywords.
          </>
        ) : (
          "Start searching for your favorite anime"
        )}
      </p>
      <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
        <TrendingUp className="w-4 h-4" />
        <span>Try popular titles like "Naruto", "Attack on Titan", or "One Piece"</span>
      </div>
    </motion.div>
  );
}

