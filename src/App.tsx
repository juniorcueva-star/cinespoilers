import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import { getPopularMovies } from "@/features/movies/movie.service"

function App() {
  useEffect(() => {
    async function fetchMovies() {
      const data = await getPopularMovies()
      console.log("TMDB popular movies:", data)
    }

    fetchMovies()
  }, [])

  return (
    <main className="min-h-screen bg-white p-6">
      <h1 className="mb-4 text-4xl font-bold text-blue-600">
        CineSpoilerS
      </h1>

      <Button>Buy Ticket</Button>
    </main>
  )
}

export default App