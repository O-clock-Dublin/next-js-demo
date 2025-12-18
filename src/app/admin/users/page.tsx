export default async function Users() {
  let users = []
  let errorMessage = ""

  try {
    const response = await fetch("http://localhost:3000/api/users")
    if (response.status === 200) {
      users = await response.json()
    } else {
      errorMessage = "Aucun utilisateurs sur votre app"
    }
  } catch (e) {
    console.error("error : ", (e as Error).message)
    errorMessage = "Aucun utilisateurs sur votre app"
  }

  return (
    <div>
      <ul>
        {errorMessage ? (
          <li>{errorMessage}</li>
        ) : (
          users.map((user: { name: string; job: string }) => (
            <li key={user.name}>
              {user.name} : {user.job}
            </li>
          ))
        )}
      </ul>
    </div>
  )
}
