import { NextResponse } from "next/server"
import { getGrievance, updateGrievance } from "@/lib/mock-api"

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const one = await getGrievance(params.id)
  if (!one) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(one)
}

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const patch = await req.json()
  const updated = await updateGrievance(params.id, patch)
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 })
  return NextResponse.json(updated)
}
