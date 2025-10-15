import { sampleSeed } from "@/data/seed"
import type { Grievance } from "@/lib/types"

let grievances: Grievance[] = [...sampleSeed]

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

export async function listGrievances(): Promise<Grievance[]> {
  await sleep(200)
  return grievances
}

export async function getGrievance(id: string): Promise<Grievance | undefined> {
  await sleep(150)
  return grievances.find((g) => g.id === id)
}

export async function createGrievance(
  payload: Omit<Grievance, "id" | "created_at" | "status" | "timeline" | "rating">,
): Promise<Grievance> {
  await sleep(200)
  const id = `G-${Math.floor(Math.random() * 1_000_000)
    .toString()
    .padStart(6, "0")}`
  const newG: Grievance = {
    id,
    title: payload.title,
    description: payload.description,
    category: payload.category,
    status: "Submitted",
    created_at: new Date().toISOString(),
    updated_at: undefined,
    tags: payload.tags,
    attachments: payload.attachments,
    mode: payload.mode,
    rating: null,
    timeline: [{ ts: new Date().toISOString(), action: "Submitted" }],
  }
  grievances = [newG, ...grievances]
  return newG
}

export async function updateGrievance(id: string, patch: Partial<Grievance>): Promise<Grievance | undefined> {
  await sleep(150)
  grievances = grievances.map((g) => (g.id === id ? { ...g, ...patch, updated_at: new Date().toISOString() } : g))
  return grievances.find((g) => g.id === id)
}
