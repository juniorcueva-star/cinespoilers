import { tmdbApi } from "@/lib/tmdb-api"

export async function getPopularMovies() {
  const response = await tmdbApi.get("/movie/popular", {
    params: {
      language: "es-PE",
      page: 1,
    },
  })

  return response.data
}