import { useState } from 'react'
import { AuthContext } from './AuthContext'

const storageKey = 'receptine-user'

function readStoredUser() {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey))
  } catch {
    return null
  }
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser)
  const isAuthenticated = Boolean(user)

  function login(authenticatedUser) {
  const { id, name, email } = authenticatedUser
  const userToSave = { id, name, email }

  sessionStorage.setItem(storageKey, JSON.stringify(userToSave))
  setUser(userToSave)
}

function logout() {
  sessionStorage.removeItem(storageKey)
  setUser(null)
}

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}