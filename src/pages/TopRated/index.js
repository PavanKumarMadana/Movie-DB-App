import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'
import {fetchMovies} from '../../services/api' // Path check chesko
import './index.css'

const MovieList = () => {
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getMovies = async () => {
      // Home ithe 'popular', TopRated ithe 'top_rated', Upcoming ithe 'upcoming'
      const data = await fetchMovies('popular')
      setMovies(data)
      setIsLoading(false)
    }
    getMovies()
  }, [])

  if (isLoading) return <div className="loader">Loading...</div>

  return (
    <ul className="movies-grid">
      {movies.map(each => (
        <MovieCard key={each.id} movieDetails={each} />
      ))}
    </ul>
  )
}

export default MovieList
