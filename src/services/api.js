export const API_KEY = '52afc652a89879571b2ba7d70c9957ab'
export const BASE_URL = 'https://api.themoviedb.org/3'

// ✅ UPDATED
export const fetchMovies = async (type, page = 1) => {
  const response = await fetch(
    `${BASE_URL}/movie/${type}?api_key=${API_KEY}&language=en-US&page=${page}`,
  )
  const data = await response.json()
  return data.results || []
}

// (same ga vadukovachu, change avasaram ledu)
export const fetchMovieDetails = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=en-US`,
  )
  const data = await response.json()
  return data
}

export const fetchCast = async id => {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?api_key=${API_KEY}&language=en-US`,
  )
  const data = await response.json()
  return data.cast || []
}

// optional (search ki pagination kavali ante)
export const searchMovies = async (query, page = 1) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=${page}`,
  )
  const data = await response.json()
  return data.results || []
}
