import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { Anime, AnimeState } from "./types";

export const fetchAnime = createAsyncThunk<
  { data: Anime[] },
  { query: string; page: number }
>(
  "anime/fetchAnime",
  async ({ query, page }, { signal }) => {
    const source = axios.CancelToken.source();
    signal.addEventListener("abort", () => source.cancel());

    const res = await axios.get("https://api.jikan.moe/v4/anime", {
      params: { q: query, page },
      cancelToken: source.token,
    });

    return { data: res.data.data as Anime[] };
  }
);

export const fetchSuggestedAnime = createAsyncThunk<Anime[]>(
  "anime/fetchSuggestedAnime",
  async () => {
    const res = await axios.get("https://api.jikan.moe/v4/top/anime");
    return res.data.data as Anime[];
  }
);

// Load favorites from localStorage
const loadFavoritesFromStorage = (): Anime[] => {
  try {
    const stored = localStorage.getItem("anime-favorites");
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading favorites from localStorage:", error);
    return [];
  }
};

// Save favorites to localStorage
const saveFavoritesToStorage = (favorites: Anime[]) => {
  try {
    localStorage.setItem("anime-favorites", JSON.stringify(favorites));
  } catch (error) {
    console.error("Error saving favorites to localStorage:", error);
  }
};

const initialState: AnimeState = {
  results: [],
  loading: false,
  error: null,
  page: 1,
  query: "",
  favorites: loadFavoritesFromStorage(),
};

const animeSlice = createSlice({
  name: "anime",
  initialState,
  reducers: {
    setQuery: (state, action) => {
      state.query = action.payload;
      state.page = 1;
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
    addFavorite: (state, action) => {
      const anime = action.payload;
      // Check if not already in favorites
      if (!state.favorites.find((fav) => fav.mal_id === anime.mal_id)) {
        state.favorites.push(anime);
        saveFavoritesToStorage(state.favorites);
      }
    },
    removeFavorite: (state, action) => {
      const animeId = action.payload;
      state.favorites = state.favorites.filter((fav) => fav.mal_id !== animeId);
      saveFavoritesToStorage(state.favorites);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
        // Clear results immediately to prevent showing stale data
        state.results = [];
      })
      .addCase(fetchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.results = action.payload.data;
      })
      .addCase(fetchAnime.rejected, (state, action) => {
        state.loading = false;
        state.results = [];
        state.error = action.error.message || "Error fetching anime";
      })

      .addCase(fetchSuggestedAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
        // Clear results immediately to prevent showing stale data
        state.results = [];
      })
      .addCase(fetchSuggestedAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.results = action.payload;
      })
      .addCase(fetchSuggestedAnime.rejected, (state, action) => {
        state.loading = false;
        state.results = [];
        state.error = action.error.message || "Error fetching suggested anime";
      });
  },
});

export const { setQuery, setPage, addFavorite, removeFavorite } = animeSlice.actions;
export default animeSlice.reducer;
