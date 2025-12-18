import { IRecipe } from "@/interface/Recipe"

//ici on peut récupérer le paramètre params en argument de la page
//ce param permet d'aller récupérer le tronçon d'URL souhaité par la requête
//On pourra ensuite utiliser ce param coté server
export default async function Recipe({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  //SERVER SIDE
  const { slug } = await params
  //Je peux passer par des let plutôt que de devoir manager des states avec React
  let errorMessage: null | string = null
  let recipe: IRecipe | undefined = undefined

  //Try catch pour gérer les erreurs
  try {
    const response = await fetch(
      `https://orecipes-api-msfv.onrender.com/api/recipes/${slug}`
    )
    if (response.status === 200) {
      recipe = await response.json()
    } else {
      errorMessage = "Aucune recette de ce nom n'a été trouvée"
    }
  } catch (e) {
    console.error("error : ", (e as Error).message)
    errorMessage = "Aucune recette de ce nom n'a été trouvée"
  }
  //CLIENT SIDE
  return (
    <article>
      <h1>Ma recette : {slug}</h1>
      {recipe ? (
        <div>
          <h1>{recipe.title}</h1>
        </div>
      ) : (
        <p>{errorMessage}</p>
      )}
    </article>
  )
}
