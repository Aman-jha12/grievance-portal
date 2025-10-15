"use client"

import { useEffect, useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function ChatbotDrawer() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hi! Ask me about grievance categories and tracking." },
  ])
  const [value, setValue] = useState("")

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener("open-chatbot" as any, onOpen)
    return () => window.removeEventListener("open-chatbot" as any, onOpen)
  }, [])

  const send = () => {
    if (!value.trim()) return
    const user = { role: "user" as const, content: value.trim() }
    const reply = {
      role: "assistant" as const,
      content:
        "This is a demo. For live answers, connect an LLM backend. Meanwhile, you can browse Analytics for trends or Track by ID.",
    }
    setMessages((m) => [...m, user, reply])
    setValue("")
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="w-full sm:w-[420px]">
        <SheetHeader>
          <SheetTitle>Admin Assistant</SheetTitle>
        </SheetHeader>
        <div className="mt-4 grid gap-3">
          <div className="h-[55vh] overflow-y-auto rounded-md border border-border p-3 bg-secondary">
            <ul className="grid gap-2 text-sm">
              {messages.map((m, i) => (
                <li key={i} className={m.role === "user" ? "text-right" : "text-left"}>
                  <span
                    className={
                      "inline-block rounded-md px-2 py-1 " +
                      (m.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-foreground border border-border")
                    }
                  >
                    {m.content}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Ask a question..."
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
            />
            <Button onClick={send}>Send</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
