import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'
import {fetchMovies} from '../../services/api'
import './index.css'

const Upcoming = () => {
  const [moviesList, setMoviesList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1)

  useEffect(() => {
    const getMovies = async () => {
      setIsLoading(true)
      const data = await fetchMovies('upcoming', page)
      setMoviesList(data)
      setIsLoading(false)
    }
    getMovies()
  }, [page])

  return (
    <div className="page-container">
      {/* ✅ Loading OR Movies */}
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <ul className="movies-grid">
          {moviesList.map(eachMovie => (
            <MovieCard key={eachMovie.id} movieDetails={eachMovie} />
          ))}
        </ul>
      )}

      {/* ✅ Pagination ALWAYS visible */}
      <div className="pagination">
        <button
          type="button"
          onClick={() => setPage(prev => Math.max(prev - 1, 1))}
        >
          Prev
        </button>

        <p>{page}</p>

        <button type="button" onClick={() => setPage(prev => prev + 1)}>
          Next
        </button>
      </div>
    </div>
  )
}

export default Upcoming
