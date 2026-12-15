import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { FavoritesContext } from './FavoritesContext.js'
export default function RecipeCard({ recipe }) {
    
    const { favorites, ready, saving, toggleFavorite } = useContext(FavoritesContext)
const isFavorite = favorites.some((item) => item.recipeId === recipe.id)
  return (
    <article>
      <h2><Link to={`/recipe/${recipe.id}`}>{recipe.name}</Link></h2>
      <img src={recipe.image} alt={recipe.name} width="180" loading="lazy" />
      <p>Virtuvė: {recipe.cuisine}</p>
      <button
  type="button"
  disabled={!ready || saving}
  onClick={() => toggleFavorite(recipe)}
>
  {isFavorite ? 'Pašalinti iš mėgstamiausių' : 'Pridėti prie mėgstamiausių'}
</button>
    </article>
  )
}