import { NextRequest } from "next/server"

export async function POST(req: NextRequest) {
  const res = await req.json()
  console.log(res)
  //Gérer postgresql and send data to DB before response
  return new Response("Well played !", { status: 200 })
}
