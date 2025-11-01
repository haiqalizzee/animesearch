export interface Anime {
    mal_id: number;
    title: string;
    images: { 
      jpg: { 
        image_url: string;
        large_image_url?: string;
      } 
    };
    synopsis: string;
    score?: number;
    year?: number;
    type?: string;
    genres?: Array<{ mal_id: number; name: string }>;
    episodes?: number;
    status?: string;
    rating?: string;
    studios?: Array<{ mal_id: number; name: string }>;
    aired?: {
      from?: string;
      to?: string;
      string?: string;
    };
  }
  
export interface AnimeState {
  results: Anime[];
  loading: boolean;
  error: string | null;
  page: number;
  query: string;
  favorites: Anime[];
}
  