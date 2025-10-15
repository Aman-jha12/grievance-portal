import { NextResponse } from "next/server"
import { listGrievances, createGrievance } from "@/lib/mock-api"
import type { Grievance } from "@/lib/types"

export async function GET() {
  const data = await listGrievances()
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  const payload = body as Omit<Grievance, "id" | "created_at" | "status" | "timeline" | "rating">
  const created = await createGrievance(payload)
  return NextResponse.json(created, { status: 201 })
}
