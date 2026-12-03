import fs from 'fs'
import path from 'path'

export type BlogPost = {
  slug: string
  title: string
  description: string
  kicker: string
  date: string
  dateLabel: string
  hero: string
  file?: string
  words?: number
  headings?: number
  legacyUrl?: string
}

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

function readIndex(): BlogPost[] {
  try {
    const raw = fs.readFileSync(path.join(BLOG_DIR, 'index.json'), 'utf8')
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as BlogPost[]) : []
  } catch {
    return []
  }
}

export function getAllPosts(): BlogPost[] {
  return readIndex()
}

export function getPostSlugs(): string[] {
  return readIndex().map((p) => p.slug)
}

export const FALLBACK_HERO = '/blog/a-process-maturity-journey-from-ad-hoc-to-institutionalized-excellence.jpg'

function heroExists(file: string): boolean {
  if (!file) return false
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', 'blog', file))
  } catch {
    return false
  }
}

/** Returns the article artwork, with a neutral fallback while images are still being imported. */
export function getHeroUrl(post: BlogPost): string {
  if (heroExists(post.hero)) return `/blog/${post.hero}`
  return FALLBACK_HERO
}

/**
 * Splits a markdown file into its front matter fields and its body.
 * Parsed by hand (the front matter only uses `key: value` and quoted values),
 * so no extra dependency is needed.
 */
export function parseMarkdownFile(raw: string): { data: Record<string, string>; body: string } {
  const normalised = raw.replace(/\r\n/g, '\n')
  if (!normalised.startsWith('---')) return { data: {}, body: normalised }
  const end = normalised.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: normalised }
  const head = normalised.slice(3, end)
  const body = normalised.slice(end + 4).replace(/^\n+/, '')
  const data: Record<string, string> = {}
  for (const line of head.split('\n')) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    let value = line.slice(idx + 1).trim()
    if (value.startsWith('"') && value.endsWith('"') && value.length > 1) value = value.slice(1, -1)
    if (key) data[key] = value
  }
  return { data, body }
}

export function getPost(slug: string): { post: BlogPost; body: string } | null {
  const post = readIndex().find((p) => p.slug === slug)
  if (!post) return null
  try {
    const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.md`), 'utf8')
    return { post, body: parseMarkdownFile(raw).body }
  } catch {
    return { post, body: '' }
  }
}
