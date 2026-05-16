import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import Layout from './components/Layout'
import MovieDetail from './pages/MovieDetail'
import MovieEdit from './pages/MovieEdit'
import MovieForm from './pages/MovieForm'
import MovieList from './pages/MovieList'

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
          <Route path="/movie/create" element={<MovieForm />} />
          <Route path="/movie/edit/:id" element={<MovieEditRoute />} />
          <Route path="/movie/:id" element={<MovieDetailRoute />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
