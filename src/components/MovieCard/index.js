import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = props => {
  const {movieDetails} = props

  if (!movieDetails) return null

  const {
    id,
    title,
    poster_path: posterPath,
    vote_average: voteAverage,
  } = movieDetails

  const imageUrl = `https://image.tmdb.org/t/p/w500${posterPath}`

  return (
    <li className="movie-card">
      <img src={imageUrl} alt={title} className="movie-image" />
      <h1 className="movie-title">{title}</h1>
      <p className="movie-rating">Rating: {voteAverage}</p>
      <Link to={`/movie/${id}`}>
        <button type="button" className="view-details-btn">
          View Details
        </button>
      </Link>
    </li>
  )
}

export default MovieCard
