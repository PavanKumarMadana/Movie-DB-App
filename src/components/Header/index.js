import {withRouter, Link} from 'react-router-dom'
import {useState} from 'react'
import './index.css'

const Header = props => {
  const [searchInput, setSearchInput] = useState('')

  const onChangeSearch = event => setSearchInput(event.target.value)

  const onSearchClick = () => {
    const {history} = props // Destructuring props
    if (searchInput !== '') {
      history.push(`/search?query=${searchInput}`)
    }
  }

  return (
    <nav
      className="header-container"
      style={{
        backgroundColor: '#1e293b',
        padding: '10px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Link to="/" style={{textDecoration: 'none'}}>
        <h1 style={{color: 'white'}}>movieDB</h1>
      </Link>
      <div
        className="nav-items"
        style={{display: 'flex', gap: '20px', alignItems: 'center'}}
      >
        <Link to="/" style={{color: 'white', textDecoration: 'none'}}>
          Popular
        </Link>
        <Link to="/top-rated" style={{color: 'white', textDecoration: 'none'}}>
          Top Rated
        </Link>
        <Link to="/upcoming" style={{color: 'white', textDecoration: 'none'}}>
          Upcoming
        </Link>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search..."
            value={searchInput}
            onChange={onChangeSearch}
          />
          <button type="button" onClick={onSearchClick}>
            Search
          </button>
        </div>
      </div>
    </nav>
  )
}

export default withRouter(Header)
