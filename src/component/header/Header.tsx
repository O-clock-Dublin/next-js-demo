import Link from "next/link"

export default function Header() {
  async function handleAction(formData: FormData) {
    "use server"
    const email = formData.get("mail") as string
    const password = formData.get("password") as string
    const apiUrl = "https://orecipes-api-msfv.onrender.com/api/login"
    const formValues = {
      email: email,
      password: password,
    }
    let errorMessage = ""
    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      })
      console.log(response.status)
      if (response.status >= 300) {
        errorMessage =
          "Une erreur est survenue, veuillez reessayer ulterieurement"
        console.log(errorMessage, " error status")
      } else {
        //En cas de reussite !
        const userData = await response.json()
        console.log(userData)
      }
    } catch (e) {
      console.error("error : ", e as Error)
      errorMessage =
        "Une erreur est survenue, veuillez reessayer ulterieurement"
      console.log(errorMessage, " error server")
    }
  }

  return (
    <header>
      <nav>
        <Link href="/recipes">All recipes</Link>
        <Link href="/recipes">Contact</Link>
        <Link href="/account/user">My account</Link>
      </nav>
      <form action={handleAction}>
        <input type="mail" name="mail" placeholder="your email" />
        <input type="password" name="password" placeholder="password" />
        <button type="submit">send</button>
      </form>
    </header>
  )
}
