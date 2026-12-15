import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { AuthContext } from './auth/AuthContext.js'

export default function Navigation() {
  const { user, logout } = useContext(AuthContext)

  return (
    <nav aria-label="Pagrindinė navigacija">
      <NavLink to="/dashboard">Receptai</NavLink>
      {' · '}
      <NavLink to="/favorites">Mėgstamiausi</NavLink>
      {' · '}
      <span>{user.name}</span>
      {' '}
      <button type="button" onClick={logout}>Atsijungti</button>
    </nav>
  )
}