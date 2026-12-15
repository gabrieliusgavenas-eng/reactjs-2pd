import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from './authApi.js'

export default function Register() {
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

async function handleSubmit(event) {
  event.preventDefault()
if (isSubmitting) return
  const formData = new FormData(event.currentTarget)
  const name = formData.get('name').trim()
  const email = formData.get('email').trim()
  const password = formData.get('password')
  const confirmation = formData.get('confirmation')

  if (!name || !email || !password || !confirmation) {
    setError('Užpildykite visus laukus.')
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError('Įveskite tinkamą el. pašto adresą.')
  } else if (password.length < 6) {
    setError('Slaptažodį turi sudaryti bent 6 simboliai.')
  } else if (password !== confirmation) {
    setError('Slaptažodžiai nesutampa.')
  } else {
  setError('')
  setIsSubmitting(true)

  try {
    await registerUser({ name, email, password })
    navigate('/login', { replace: true })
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
  return (
    <main>
      <h1>Registruotis</h1>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="register-name">Vardas</label>
          <input id="register-name" name="name" autoComplete="given-name" required />
        </div>

        <div>
          <label htmlFor="register-email">El. paštas</label>
          <input id="register-email" name="email" type="email" autoComplete="email" required />
        </div>

        <div>
          <label htmlFor="register-password">Slaptažodis</label>
          <input id="register-password" name="password" type="password" autoComplete="new-password" minLength={6} required />
        </div>

        <div>
          <label htmlFor="register-confirmation">Pakartokite slaptažodį</label>
          <input id="register-confirmation" name="confirmation" type="password" autoComplete="new-password" required />
        </div>
{error && <p role="alert">{error}</p>}
        <button type="submit" disabled={isSubmitting}>
  {isSubmitting ? 'Registruojama…' : 'Registruotis'}
</button>
      </form>
      <p>Jau turite paskyrą? <Link to="/login">Prisijungti</Link></p>
    </main>
  )
}