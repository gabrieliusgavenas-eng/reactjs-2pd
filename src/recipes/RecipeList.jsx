import { useContext, useEffect, useState } from 'react'
import { FavoritesContext } from './FavoritesContext.js'
import RecipeCard from './RecipeCard.jsx'

const pageSize = 5

export default function RecipeList() {
  const { error: favoritesError } = useContext(FavoritesContext)
  const [page, setPage] = useState(1)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadRecipes() {
      const skip = (page - 1) * pageSize

      try {
        const response = await fetch(
          `https://dummyjson.com/recipes?limit=${pageSize}&skip=${skip}`,
          { signal: controller.signal }
        )

        if (!response.ok) throw new Error()

        const data = await response.json()
        if (!controller.signal.aborted) {
          setResult({ page, recipes: data.recipes, total: data.total })
        }
      } catch {
        if (!controller.signal.aborted) {
          setResult({ page, error: 'Nepavyko įkelti receptų.' })
        }
      }
    }

    loadRecipes()
    return () => controller.abort()
  }, [page])

  const current = result?.page === page ? result : null
  const totalPages = Math.ceil((result?.total ?? 0) / pageSize)

  return (
    <section>
      {!current && <p role="status">Įkeliami receptai…</p>}
      {current?.error && <p role="alert">{current.error}</p>}
      {favoritesError && <p role="alert">{favoritesError}</p>}

     {current?.recipes && (
  <ul>
    {current.recipes.map((recipe) => (
      <li key={recipe.id}>
        <RecipeCard recipe={recipe} />
      </li>
    ))}
  </ul>
)}

      <nav aria-label="Receptų puslapiai">
        <button type="button" disabled={page === 1} onClick={() => setPage(page - 1)}>
          Atgal
        </button>
        <span> Puslapis {page}{totalPages > 0 && ` iš ${totalPages}`} </span>
        <button
          type="button"
          disabled={!current?.recipes || page >= totalPages}
          onClick={() => setPage(page + 1)}
        >
          Kitas
        </button>
      </nav>
    </section>
  )
}