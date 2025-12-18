import { IRecipe } from "@/interface/Recipe"

export default async function Recipes() {
  //Avec REACT : Créer un useState, un useEffect et y appeler la fonction de fetch API
  //Donc la page serait un composant client = PAS DE REFERENCEMENT
  // (LE VDOM TOUSATOUSA)

  //AVEC NEXT :
  //Tant que je suis en server side
  //TOUT CE QUI EST EXECUTE AVANT LE RETURN
  // = COTE SERVEUR
  // = innaccessible à l'utilisateur
  const response = await fetch(
    "https://orecipes-api-msfv.onrender.com/api/recipes"
  )
  const recipes = await response.json()

  return (
    <section>
      <h1>All recipes</h1>
      <ul>
        {recipes.map((recipe: IRecipe) => (
          <li key={recipe.id}>{recipe.title}</li>
        ))}
      </ul>
    </section>
  )
}
