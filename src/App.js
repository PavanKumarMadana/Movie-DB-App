import {Switch, Route} from 'react-router-dom'
import Home from './pages/Home'
import TopRated from './pages/TopRated'
import Upcoming from './pages/Upcoming'
import Search from './pages/Search'
import MovieDetails from './pages/MovieDetails'
import Header from './components/Header'
import './App.css'

const App = () => (
  <>
    <Header />
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/top-rated" component={TopRated} />
      <Route exact path="/upcoming" component={Upcoming} />
      <Route exact path="/search" component={Search} />
      <Route exact path="/movie/:id" component={MovieDetails} />
    </Switch>
  </>
)

export default App
