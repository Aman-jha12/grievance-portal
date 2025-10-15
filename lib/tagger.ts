export const scrubPII = (text: string) => {
  return text
    .replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, "[email]")
    .replace(/\b(?:\+?\d[\d -]{7,}\d)\b/g, "[phone]")
}

export const generateTags = async (title: string, description: string) => {
  const cleaned = scrubPII(`${title} ${description}`.toLowerCase())
  const keywords = ["hostel", "wifi", "mess", "faculty", "exam", "library", "fees", "transport", "hygiene", "ac"]
  const found = keywords.filter((k) => cleaned.includes(k)).slice(0, 6)
  return found.length ? found : ["general"]
}
