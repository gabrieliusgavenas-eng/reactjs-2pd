import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AuthContext } from './AuthContext.js'
import FavoritesProvider from '../recipes/FavoritesProvider.jsx'
import Navigation from '../Navigation.jsx'

export default function ProtectedRoute() {
  const { user, isAuthenticated } = useContext(AuthContext)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return (
  <FavoritesProvider key={user.id} userId={user.id}>
    <Navigation />
    <Outlet />
  </FavoritesProvider>
)
}