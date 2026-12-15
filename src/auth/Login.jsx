import { useContext, useState } from 'react'
import { AuthContext } from './AuthContext.js'
import { authenticateUser } from './authApi.js'
import { Link, Navigate } from 'react-router-dom'

export default function Login() {
    const [error, setError] = useState('')
const [isSubmitting, setIsSubmitting] = useState(false)
async function handleSubmit(event) {
  event.preventDefault()
if (isSubmitting) return
  const formData = new FormData(event.currentTarget)
  const email = formData.get('email').trim()
  const password = formData.get('password')

  if (!email || !password) {
    setError('Įveskite el. paštą ir slaptažodį.')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('Įveskite tinkamą el. pašto adresą.')
  } else {
  setError('')
setIsSubmitting(true)
  try {
    const authenticatedUser = await authenticateUser(email, password)
    login(authenticatedUser)
  } catch (error) {
    setError(
      error instanceof TypeError
        ? 'Nepavyko prisijungti prie duomenų serverio.'
        : error.message
    )
  } finally {
  setIsSubmitting(false)
}
}
}
const { isAuthenticated, login } = useContext(AuthContext)
if (isAuthenticated) {
  return <Navigate to="/dashboard" replace />
}
  return (
    <main>
      <h1>Prisijungti</h1>
      <form onSubmit={handleSubmit} noValidate>
  <div>
    <label htmlFor="email">El. paštas</label>
    <input id="email" name="email" type="email" autoComplete="email" required />
  </div>

  <div>
    <label htmlFor="password">Slaptažodis</label>
    <input
      id="password"
      name="password"
      type="password"
      autoComplete="current-password"
      required
    />
  </div>
{error && <p role="alert">{error}</p>}
  <button type="submit" disabled={isSubmitting}>
  {isSubmitting ? 'Jungiamasi…' : 'Prisijungti'}
</button>
</form>
<p>Neturite paskyros? <Link to="/register">Registruotis</Link></p>
    </main>
  )
}