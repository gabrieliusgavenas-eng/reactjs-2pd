const usersUrl = 'http://127.0.0.1:3001/users'

async function findUsers(email) {
  const query = new URLSearchParams({ email: email.toLowerCase() })
  const response = await fetch(`${usersUrl}?${query}`)

  if (!response.ok) {
    throw new Error('Nepavyko gauti naudotojo duomenų.')
  }

  return response.json()
}

export async function authenticateUser(email, password) {
  const users = await findUsers(email)
  const user = users.find((item) => item.password === password)

  if (!user) {
    throw new Error('Neteisingas el. paštas arba slaptažodis.')
  }

  return { id: user.id, name: user.name, email: user.email }
}

export async function registerUser({ name, email, password }) {
  const users = await findUsers(email)

  if (users.length > 0) {
    throw new Error('Šis el. pašto adresas jau užregistruotas.')
  }

  const response = await fetch(usersUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email: email.toLowerCase(), password }),
  })

  if (!response.ok) {
    throw new Error('Nepavyko užregistruoti naudotojo.')
  }
}