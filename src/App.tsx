import { useEffect, useState } from "react"

import { getPopularMovies } from "@/features/movies/movie.service"
import type { TmdbMovie } from "@/types/movie"

const imageBaseUrl = "https://image.tmdb.org/t/p/w500"

function App() {
  const [movies, setMovies] = useState<TmdbMovie[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await getPopularMovies()
        setMovies(data)
        console.log("TMDB popular movies:", data)
      } catch (error) {
        console.error("Error fetching movies:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchMovies()
  }, [])

  return (
    <main className="min-h-screen bg-white p-6 text-neutral-950">
      <h1 className="mb-6 text-4xl font-bold text-blue-600">
        CineSpoilerS
      </h1>

      {isLoading ? (
        <p>Loading movies...</p>
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {movies.map((movie) => (
            <article
              key={movie.id}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm"
            >
              {movie.poster_path && (
                <img
                  src={`${imageBaseUrl}${movie.poster_path}`}
                  alt={movie.title}
                  className="h-80 w-full object-cover"
                />
              )}

              <div className="p-4">
                <h2 className="text-lg font-bold">{movie.title}</h2>

                <p className="mt-2 line-clamp-3 text-sm text-neutral-600">
                  {movie.overview}
                </p>

                <p className="mt-3 text-sm font-semibold text-blue-600">
                  Rating: {movie.vote_average.toFixed(1)}
                </p>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  )
}

export default App