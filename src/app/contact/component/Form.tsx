"use client"

import { useState } from "react"

export default function Form() {
  const [userFName, setUserFName] = useState("")
  const [userLName, setUserLName] = useState("")
  const [message, setMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [successMessage, setSuccessMessage] = useState("")

  async function postForm(
    url: string,
    values: { username: string; userLastName: string; message: string }
  ) {
    try {
      const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(values),
      })
      if (response.status >= 300) {
        setErrorMessage(
          "Une erreur est survenue, veuillez reessayer ulterieurement"
        )
      } else {
        setSuccessMessage("Votre formulaire a bien été envoyé ! Merci !")
      }
    } catch (e) {
      console.error("error : ", e as Error)
      setErrorMessage(
        "Une erreur est survenue, veuillez reessayer ulterieurement"
      )
    }
  }

  function handleAction() {
    const apiUrl = "http://localhost:3000/api/contact"
    const formValues = {
      username: userFName,
      userLastName: userLName,
      message: message,
    }
    postForm(apiUrl, formValues)
  }

  return successMessage ? (
    <h1>{successMessage}</h1>
  ) : (
    <form action={handleAction}>
      <label htmlFor="firstname">firstname</label>
      <input
        value={userFName}
        onChange={(e) => setUserFName(e.target.value)}
        type="text"
        id="firstname"
        name="firstname"
        placeholder="jean"
      />
      <label htmlFor="lastname">lastname</label>
      <input
        value={userLName}
        onChange={(e) => setUserLName(e.target.value)}
        type="text"
        id="lastname"
        name="lastname"
        placeholder="michel"
      />
      <label htmlFor="message">message</label>
      <textarea
        id="message"
        name="message"
        placeholder="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>
      <button type="submit">Send</button>
      {errorMessage && <p>{errorMessage}</p>}
    </form>
  )
}
