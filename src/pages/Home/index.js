import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'
import {fetchMovies} from '../../services/api'
import './index.css'

const Home = () => {
  const [moviesList, setMoviesList] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [page, setPage] = useState(1) // ✅ NEW

  useEffect(() => {
    const getMovies = async () => {
      setIsLoading(true) // ✅ loading reset
      const data = await fetchMovies('popular', page) // ✅ page pass chestunnam
      setMoviesList(data)
      setIsLoading(false)
    }
    getMovies()
  }, [page]) // ✅ page dependency

  return (
    <div className="page-container">
      {/* ✅ Loading or Movies */}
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

export default Home
