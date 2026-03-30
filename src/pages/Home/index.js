import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'
import {fetchMovies} from '../../services/api'
import './index.css'

const Home = () => {
  const [moviesList, setMoviesList] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const getMovies = async () => {
      const data = await fetchMovies('popular')
      console.log('Home Page Data:', data)
      setMoviesList(data)
      setIsLoading(false)
    }
    getMovies()
  }, [])

  if (isLoading) return <p style={{color: 'white'}}>Loading...</p>

  return (
    <div className="page-container">
      <ul className="movies-grid">
        {moviesList.map(eachMovie => (
          <MovieCard key={eachMovie.id} movieDetails={eachMovie} />
        ))}
      </ul>
    </div>
  )
}

export default Home
