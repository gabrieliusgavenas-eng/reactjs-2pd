import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './auth/Login.jsx'
import Dashboard from './Dashboard.jsx'
import ProtectedRoute from './auth/ProtectedRoute.jsx'
import Register from './auth/Register.jsx'
import RecipeDetail from './recipes/RecipeDetail.jsx'
import Favorites from './recipes/Favorites.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<ProtectedRoute />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/recipe/:id" element={<RecipeDetail />} />
  <Route path="/favorites" element={<Favorites />} />
</Route>
    </Routes>
  )
}