import { useEffect, useState } from 'react'
import { FavoritesContext } from './FavoritesContext.js'
import { addFavorite, deleteFavorite, getFavorites } from './favoritesApi.js'

export default function FavoritesProvider({ userId, children }) {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    async function loadFavorites() {
      try {
        const items = await getFavorites(userId, controller.signal)
        if (!controller.signal.aborted) {
  setFavorites(items)
  setReady(true)
}
      } catch {
        if (!controller.signal.aborted) {
          setError('Nepavyko įkelti mėgstamiausių receptų.')
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }

    loadFavorites()
    return () => controller.abort()
  }, [userId])

  async function toggleFavorite(recipe) {
  if (!ready || saving) return

  const existing = favorites.find((item) => item.recipeId === recipe.id)
  setSaving(true)
  setError('')

  try {
    if (existing) {
      await deleteFavorite(existing.id)
      setFavorites((items) => items.filter((item) => item.id !== existing.id))
    } else {
      const added = await addFavorite(userId, recipe)
      setFavorites((items) => [...items, added])
    }
  } catch {
    setError('Nepavyko pakeisti mėgstamiausių receptų sąrašo.')
  } finally {
    setSaving(false)
  }
}

  return (
    <FavoritesContext.Provider value={{ favorites, loading, error, ready, saving, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}