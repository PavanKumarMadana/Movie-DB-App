import {useState, useEffect} from 'react'
import MovieCard from '../../components/MovieCard'
import {searchMovies} from '../../services/api'
import './index.css'

const Search = props => {
  const [searchResults, setSearchResults] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const {location} = props
  const queryParams = new URLSearchParams(location.search)
  const searchQuery = queryParams.get('query')

  useEffect(() => {
    const getSearchData = async () => {
      if (searchQuery) {
        setIsLoading(true)
        const data = await searchMovies(searchQuery)
        setSearchResults(data)
        setIsLoading(false)
      }
    }
    getSearchData()
  }, [searchQuery])

  if (isLoading)
    return <p style={{color: 'white', textAlign: 'center'}}>Searching...</p>

  return (
    <div
      className="page-container"
      style={{backgroundColor: '#121212', minHeight: '100vh', padding: '20px'}}
    >
      <h1 style={{color: 'white'}}>Search Results for: {searchQuery}</h1>
      <ul
        className="movies-grid"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          listStyleType: 'none',
          padding: '0px',
          gap: '20px',
        }}
      >
        {searchResults.length > 0 ? (
          searchResults.map(each => (
            <MovieCard key={each.id} movieDetails={each} />
          ))
        ) : (
          <p style={{color: 'white'}}>No results found.</p>
        )}
      </ul>
    </div>
  )
}

export default Search
