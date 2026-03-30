import {useState, useEffect} from 'react'
import {fetchMovieDetails, fetchCast} from '../../services/api'
import './index.css'

const MovieDetails = props => {
  const [movieData, setMovieData] = useState(null)
  const [castData, setCastData] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const {match} = props
  const {params} = match
  const {id} = params

  useEffect(() => {
    const getMovieDetails = async () => {
      const movieDetailsResponse = await fetchMovieDetails(id)
      const castResponse = await fetchCast(id)
      setMovieData(movieDetailsResponse)
      setCastData(castResponse)
      setIsLoading(false)
    }
    getMovieDetails()
  }, [id])

  if (isLoading)
    return <p style={{color: 'white', textAlign: 'center'}}>Loading...</p>

  const {
    title,
    poster_path: posterPath,
    vote_average: voteAverage,
    runtime,
    release_date: releaseDate,
    overview,
  } = movieData

  return (
    <div
      className="movie-details-container"
      style={{backgroundColor: '#121212', color: 'white', padding: '20px'}}
    >
      <div
        className="movie-info-section"
        style={{display: 'flex', gap: '20px'}}
      >
        <img
          src={`https://image.tmdb.org/t/p/w500${posterPath}`}
          alt={title}
          style={{width: '300px', borderRadius: '10px'}}
        />
        <div className="details">
          <h1>{title}</h1>
          <p>Rating: {voteAverage}</p>
          <p>Runtime: {runtime} mins</p>
          <p>Release Date: {releaseDate}</p>
          <p>{overview}</p>
        </div>
      </div>

      <h2 style={{marginTop: '40px'}}>Cast</h2>
      <ul
        className="cast-list"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          listStyleType: 'none',
          padding: '0',
          gap: '15px',
        }}
      >
        {castData.map(eachCast => {
          const {
            id: castId,
            name,
            character,
            profile_path: profilePath,
          } = eachCast

          return (
            <li key={castId} style={{textAlign: 'center', width: '120px'}}>
              <img
                src={`https://image.tmdb.org/t/p/w200${profilePath}`}
                alt={name}
                style={{width: '100px', borderRadius: '50%'}}
              />
              <p style={{fontSize: '12px'}}>{name}</p>
              <p style={{fontSize: '10px', color: '#999'}}>{character}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default MovieDetails
