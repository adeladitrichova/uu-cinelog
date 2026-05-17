import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import MovieDetail from './pages/MovieDetail'
import MovieEdit from './pages/MovieEdit'
import MovieCreate from './pages/MovieCreate'
import MovieList from './pages/MovieList'
import NotFoundPage from './pages/NotFoundPage'

function MovieDetailRoute() {
  const { id } = useParams()
  return <MovieDetail key={id} />
}

function MovieEditRoute() {
  const { id } = useParams()
  return <MovieEdit key={id} />
}
   
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<MovieList />} />
          <Route path="/movie/create" element={<MovieCreate />} />
          <Route path="/movie/edit/:id" element={<MovieEditRoute />} />
          <Route path="/movie/:id" element={<MovieDetailRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
