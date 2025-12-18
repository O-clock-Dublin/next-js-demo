export function GET() {
  const users = [
    {
      name: "Mickael",
      job: "office manager",
    },
    {
      name: "Pamela",
      job: "office receptionist",
    },
    {
      name: "Dwight",
      job: "assistant office manager",
    },
  ]
  return new Response(JSON.stringify(users), { status: 200 })
}
