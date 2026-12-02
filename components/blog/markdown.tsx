import type { ReactNode } from 'react'

/**
 * Minimal markdown renderer for the beeNEO blog archive.
 * The archived articles use a small, well-defined subset of markdown (headings,
 * paragraphs, bullet lists, tables, blockquotes, bold/italic, links), so it is
 * rendered here directly instead of pulling in a markdown library.
 */
type Inline = { t: 'text' | 'strong' | 'em' | 'code' | 'link'; v: string; href?: string }

const INLINE = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g

function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  let last = 0
  for (const m of text.matchAll(INLINE)) {
    const token = m[0]
    const at = m.index ?? 0
    if (at > last) out.push({ t: 'text', v: text.slice(last, at) })
    if (token.startsWith('**')) out.push({ t: 'strong', v: token.slice(2, -2) })
    else if (token.startsWith('`')) out.push({ t: 'code', v: token.slice(1, -1) })
    else if (token.startsWith('[')) {
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (link) out.push({ t: 'link', v: link[1], href: link[2] })
      else out.push({ t: 'text', v: token })
    } else out.push({ t: 'em', v: token.slice(1, -1) })
    last = at + token.length
  }
  if (last < text.length) out.push({ t: 'text', v: text.slice(last) })
  return out
}

function renderInline(text: string, k: string): ReactNode[] {
  return parseInline(text).map((p, i) => {
    const key = `${k}-${i}`
    if (p.t === 'strong') return <strong key={key} className="font-semibold text-foreground">{p.v}</strong>
    if (p.t === 'em') return <em key={key}>{p.v}</em>
    if (p.t === 'code') return <code key={key} className="rounded bg-muted px-1.5 py-0.5 text-[0.9em]">{p.v}</code>
    if (p.t === 'link') {
      const ext = (p.href ?? '').startsWith('http')
      return (
        <a key={key} href={p.href} className="text-primary underline underline-offset-2 hover:opacity-80" {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {p.v}
        </a>
      )
    }
    return <span key={key}>{p.v}</span>
  })
}
