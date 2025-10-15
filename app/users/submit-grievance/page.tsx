"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { generateTags } from "@/lib/tagger"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"

export default function SubmitGrievance() {
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")
  const [category, setCategory] = useState("General")
  const [mode, setMode] = useState<"anonymous" | "loggedin">("anonymous")
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageBase64, setImageBase64] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const router = useRouter()

  const onFile = async (file?: File) => {
    if (!file) {
      setImagePreview(null)
      setImageBase64(null)
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const result = reader.result as string
      setImagePreview(result)
      setImageBase64(result)
    }
    reader.readAsDataURL(file)
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const tags = await generateTags(title, desc)
      await api.createGrievance({
        title,
        description: desc,
        category,
        mode,
        tags,
        // Store as base64 for preview-only; replace with Blob upload in production.
        attachment: imageBase64 || undefined,
      } as any)
      router.push("/users/dashboard")
    } catch (err: any) {
      setError(err?.message || "Failed to submit")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto grid max-w-2xl gap-4">
      <div className="rounded-xl border bg-card/60 backdrop-blur-md p-5 shadow-sm">
        <h1 className="text-xl font-semibold">Submit Grievance</h1>
        <p className="mt-1 text-sm text-muted-foreground">You can submit anonymously or as a logged-in user.</p>

        <div className="mt-4 grid gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Title</label>
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Description</label>
            <Textarea
              placeholder="Describe the issue clearly..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              rows={5}
              required
              className="min-h-32"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select value={category} onValueChange={(v) => setCategory(v)}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {["General", "Hostel", "Mess", "Library", "Examination", "IT/Network", "Transport"].map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div>
              <label className="mb-1 block text-sm font-medium">Mode</label>
              <div className="flex gap-3">
                {(["anonymous", "loggedin"] as const).map((m) => (
                  <label key={m} className="flex items-center gap-2 text-sm">
                    <input type="radio" name="mode" value={m} checked={mode === m} onChange={() => setMode(m)} />
                    {m}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Upload Image <span className="text-muted-foreground">(Optional)</span>
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onFile(e.target.files?.[0])}
              className="block w-full rounded-lg border border-border bg-card px-3 py-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-2"
            />
            {imagePreview && (
              <div className="mt-3">
                <img
                  src={imagePreview || "/placeholder.svg"}
                  alt="Attachment preview"
                  className="h-32 w-auto rounded-lg border object-cover"
                />
              </div>
            )}
          </div>

          {error && (
            <div className="rounded-lg border border-border bg-[oklch(0.99_0_0)] p-3 text-sm text-[oklch(0.35_0.14_25)]">
              {error}
            </div>
          )}

          <Button onClick={submit} disabled={loading}>
            {loading ? "Submitting…" : "Submit"}
          </Button>
        </div>
      </div>
    </form>
  )
}
