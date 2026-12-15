import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from './FavoritesContext.js'
import RecipeCard from './RecipeCard.jsx'

export default function Favorites() {
  const { favorites, loading, error } = useContext(FavoritesContext)

  return (
    <main>
      <Link to="/dashboard">Grįžti į receptų sąrašą</Link>
      <h1>Mėgstamiausi receptai</h1>

      {loading && <p role="status">Įkeliami mėgstamiausi receptai…</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && favorites.length === 0 && (
        <p>Mėgstamiausių receptų dar nėra.</p>
      )}

      {favorites.length > 0 && (
        <ul>
          {favorites.map((favorite) => (
            <li key={favorite.id}>
              <RecipeCard recipe={{ ...favorite, id: favorite.recipeId }} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}