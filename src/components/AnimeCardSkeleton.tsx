import { Card } from "./ui/card";
import { Skeleton } from "./ui/skeleton";

export default function AnimeCardSkeleton() {
  return (
    <Card className="overflow-hidden border-0 bg-card/50 backdrop-blur-sm">
      <Skeleton className="aspect-[2/3] w-full" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex gap-1 mt-2">
          <Skeleton className="h-5 w-16" />
          <Skeleton className="h-5 w-16" />
        </div>
      </div>
    </Card>
  );
}

