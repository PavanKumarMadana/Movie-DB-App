import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'
import {fetchMovies} from '../../services/api'
import './index.css'

const Upcoming = () => {
  const [moviesList, setMoviesList] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchMovies('upcoming') // Corrected API endpoint
      setMoviesList(data)
      setIsLoading(false)
    }
    getMovies()
  }, [])

  if (isLoading)
    return <p style={{color: 'white', textAlign: 'center'}}>Loading...</p>

  return (
    <div
      className="page-container"
      style={{backgroundColor: '#121212', minHeight: '100vh'}}
    >
      <ul
        className="movies-grid"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          listStyleType: 'none',
          padding: '20px',
          gap: '20px',
        }}
      >
        {moviesList.length > 0 ? (
          moviesList.map(eachMovie => (
            <MovieCard key={eachMovie.id} movieDetails={eachMovie} />
          ))
        ) : (
          <p style={{color: 'white'}}>No upcoming movies found.</p>
        )}
      </ul>
    </div>
  )
}

export default Upcoming
