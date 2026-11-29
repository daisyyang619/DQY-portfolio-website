import { readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
export const categories = ["Climate Finance", "Green Policy & Analytics", "Water–Food–Energy–Nature Nexus", "Blended Finance", "Digital Development & AI", "International Development", "Personal Reflections"]
const directory = join(process.cwd(), "content", "insights")
export function getInsights() {
  return readdirSync(directory).filter(file => /^[a-z0-9]+(?:-[a-z0-9]+)*\.md$/.test(file)).map(file => {
    const source = readFileSync(join(directory, file), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n")
    const frontmatter = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source)
    if (!frontmatter) throw new Error("Missing insight metadata in " + file)
    const fields = Object.fromEntries(frontmatter[1].split("\n").filter(line => line.includes(":")).map(line => {
      const separator = line.indexOf(":")
      return [line.slice(0, separator).trim(), line.slice(separator + 1).trim()]
    }))
    const body = frontmatter[2]
    const separated = (value?: string) => (value ?? "").split("|").map(item => item.trim()).filter(Boolean)
    return {
      slug: file.slice(0, -3), title: fields.title, category: fields.category, date: fields.date,
      description: fields.description, draft: fields.draft === "true", body, cover: fields.cover,
      featured: fields.featured === "true", order: fields.order && Number.isFinite(Number(fields.order)) ? Number(fields.order) : Infinity,
      authors: separated(fields.authors), tags: separated(fields.tags), doi: fields.doi, citation: fields.citation,
      readingTime: Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220)),
    }
  }).filter(article => !article.draft).sort((a, b) => a.order - b.order || (b.date ?? "").localeCompare(a.date ?? ""))
}
