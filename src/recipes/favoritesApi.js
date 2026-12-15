const favoritesUrl = 'http://127.0.0.1:3001/favorites'

export async function getFavorites(userId, signal) {
  const query = new URLSearchParams({ userId })
  const response = await fetch(`${favoritesUrl}?${query}`, { signal })

  if (!response.ok) {
    throw new Error('Nepavyko įkelti mėgstamiausių receptų.')
  }

  return response.json()
}

export async function addFavorite(userId, recipe) {
  const favorite = {
    id: `${userId}-${recipe.id}`,
    userId,
    recipeId: recipe.id,
    name: recipe.name,
    image: recipe.image,
    cuisine: recipe.cuisine,
  }

  const response = await fetch(favoritesUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(favorite),
  })

  if (!response.ok) {
    throw new Error('Nepavyko pridėti recepto prie mėgstamiausių.')
  }

  return response.json()
}

export async function deleteFavorite(id) {
  const response = await fetch(`${favoritesUrl}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Nepavyko pašalinti recepto iš mėgstamiausių.')
  }
}