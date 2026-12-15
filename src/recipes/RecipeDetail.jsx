import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

export default function RecipeDetail() {
  const { id } = useParams()
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadRecipe() {
      try {
        const response = await fetch(
          `https://dummyjson.com/recipes/${encodeURIComponent(id)}`,
          { signal: controller.signal }
        )

        if (response.status === 404) {
          throw new Error('Receptas nerastas.')
        }

        if (!response.ok) {
          throw new Error('Nepavyko įkelti recepto.')
        }

        const recipe = await response.json()
        if (!controller.signal.aborted) {
          setResult({ id, recipe })
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            id,
            error: error instanceof TypeError ? 'Nepavyko įkelti recepto.' : error.message,
          })
        }
      }
    }

    loadRecipe()
    return () => controller.abort()
  }, [id])

  const current = result?.id === id ? result : null
  const recipe = current?.recipe

  return (
    <main>
      <Link to="/dashboard">Grįžti į receptų sąrašą</Link>

      {!current && <p role="status">Įkeliamas receptas…</p>}
      {current?.error && <p role="alert">{current.error}</p>}

      {recipe && (
        <article>
          <h1>{recipe.name}</h1>
          <img src={recipe.image} alt={recipe.name} width="320" />
          <p>Paruošimo laikas: {recipe.prepTimeMinutes} min.</p>
          <p>Gaminimo laikas: {recipe.cookTimeMinutes} min.</p>
          <p>Porcijų skaičius: {recipe.servings}</p>

          <h2>Ingredientai</h2>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>

          <h2>Gaminimo žingsniai</h2>
          <ol>
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </article>
      )}
    </main>
  )
}