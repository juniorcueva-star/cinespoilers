import { tmdbApi } from "@/lib/tmdb-api"
import type { TmdbMovie } from "@/types/movie"

type TmdbPopularMoviesResponse = {
  page: number
  results: TmdbMovie[]
  total_pages: number
  total_results: number
}

export async function getPopularMovies() {
  const response = await tmdbApi.get<TmdbPopularMoviesResponse>("/movie/popular", {
    params: {
      language: "es-PE",
      page: 1,
    },
  })

  return response.data.results
}