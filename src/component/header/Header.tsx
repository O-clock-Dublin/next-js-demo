"use client"

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [errorMessage, setErrorMessage] = useState("")
  const [pseudo, setPseudo] = useState(localStorage.getItem("pseudo") || "")

  async function handleAction(formData: FormData) {
    const email = formData.get("mail") as string
    const password = formData.get("password") as string
    const apiUrl = "https://orecipes-api-msfv.onrender.com/api/login"
    const formValues = {
      email: email,
      password: password,
    }

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formValues),
      })
      if (response.status >= 300) {
        setErrorMessage(
          "Une erreur est survenue, veuillez reessayer ulterieurement"
        )
        console.log(errorMessage, " error status")
      } else {
        //En cas de reussite !
        const userData = await response.json()
        console.log(userData)
        localStorage.setItem("token", userData.token)
        localStorage.setItem("pseudo", userData.pseudo)
        setPseudo(userData.pseudo)
      }
    } catch (e) {
      console.error("error : ", e as Error)
      setErrorMessage(
        "Une erreur est survenue, veuillez reessayer ulterieurement"
      )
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
      {pseudo ? (
        <p>Bienvenue {pseudo}</p>
      ) : (
        <form action={handleAction}>
          <input type="mail" name="mail" placeholder="your email" />
          <input type="password" name="password" placeholder="password" />
          <button type="submit">send</button>
        </form>
      )}
    </header>
  )
}
