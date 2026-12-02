import type { ReactNode } from 'react'

/**
 * Minimal markdown renderer for the beeNEO blog archive.
 * The archived articles use a small, well-defined subset of markdown
 * (headings, paragraphs, bullet lists, blockquotes, bold/italic, links),
 * so it is rendered here directly to React elements instead of pulling in
 * a markdown library.
 */

type Inline = { type: 'text' | 'strong' | 'em' | 'code' | 'link'; value: string; href?: string }

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g

function parseInline(text: string): Inline[] {
  const out: Inline[] = []
  let last = 0
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const token = match[0]
    const start = match.index ?? 0
    if (start > last) out.push({ type: 'text', value: text.slice(last, start) })
    if (token.startsWith('**')) out.push({ type: 'strong', value: token.slice(2, -2) })
    else if (token.startsWith('`')) out.push({ type: 'code', value: token.slice(1, -1) })
    else if (token.startsWith('[')) {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token)
      if (linkMatch) out.push({ type: 'link', value: linkMatch[1], href: linkMatch[2] })
      else out.push({ type: 'text', value: token })
    } else out.push({ type: 'em', value: token.slice(1, -1) })
    last = start + token.length
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) })
  return out
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return parseInline(text).map((piece, i) => {
    const key = `${keyPrefix}-${i}`
    if (piece.type === 'strong') return <strong key={key} className="font-semibold text-foreground">{piece.value}</strong>
    if (piece.type === 'em') return <em key={key}>{piece.value}</em>
    if (piece.type === 'code') return <code key={key} className="rounded bg-muted px-1.5 py-0.5 text-[0.9em]">{piece.value}</code>
    if (piece.type === 'link') {
      const external = (piece.href ?? '').startsWith('http')
      return (
        <a
          key={key}
          href={piece.href}
          className="text-primary underline underline-offset-2 hover:opacity-80"
          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {piece.value}
        </a>
      )
    }
    return <span key={key}>{piece.value}</span>
  })
}

const SEPARATOR = /^:?-{2,}:?$/

/**
 * Parses a table whose rows were flattened onto one line by the earlier HTML to
 * markdown conversion, e.g. `| A | B | |---|---| | 1 | 2 | | 3 | 4 |`.
 */
function parseFlattenedTable(line: string): { header: string[]; rows: string[][] } {
  const tokens = line.split('|').map((c) => c.trim()).filter((c) => c.length > 0)
  const sepIndex = tokens.findIndex((t) => SEPARATOR.test(t))
  if (sepIndex === -1) return { header: [], rows: [] }
  const header = tokens.slice(0, sepIndex)
  const rest = tokens.slice(sepIndex).filter((t) => !SEPARATOR.test(t))
  const width = Math.max(header.length, 1)
  const rows: string[][] = []
  for (let i = 0; i < rest.length; i += width) {
    const row = rest.slice(i, i + width)
    if (row.length) rows.push(row)
  }
  return { header, rows }
}

function renderTable(line: string, key: string): ReactNode {
  const { header, rows } = parseFlattenedTable(line)
  if (!header.length) return <p key={key} className="text-muted-foreground">{line}</p>
  return (
    <div key={key} className="my-6 overflow-x-auto rounded-xl border border-border/60">
      <table className="w-full text-sm">
        <thead className="bg-muted/60">
          <tr>
            {header.map((c, i) => (
              <th key={i} className="px-4 py-3 text-left font-semibold text-foreground">{renderInline(c, `${key}-h-${i}`)}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((c, i) => (
                <td key={i} className="px-4 py-3 align-top text-muted-foreground">{renderInline(c, `${key}-${r}-${i}`)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

const LIST_ITEM = /^([-*]|\d+\.)\s+/

/** The archived markdown separates list items with blank lines; they are merged back into one list here. */
function groupBlocks(content: string): string[] {
  const raw = content.replace(/\r\n/g, '\n').split(/\n{2,}/).map((b) => b.trim()).filter(Boolean)
  const out: string[] = []
  for (const block of raw) {
    const previous = out[out.length - 1]
    if (LIST_ITEM.test(block) && previous && LIST_ITEM.test(previous.split('\n')[0])) {
      out[out.length - 1] = `${previous}\n${block}`
      continue
    }
    out.push(block)
  }
  return out
}

export function MarkdownBody({ content }: { content: string }) {
  const blocks = groupBlocks(content)
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => {
        const key = `b${i}`
        const trimmed = block.trim()
        if (!trimmed) return null

        if (/^#{1,6}\s/.test(trimmed) && trimmed.split('\n').length === 1) {
          const level = /^#+/.exec(trimmed)![0].length
          const text = trimmed.replace(/^#{1,6}\s+/, '')
          if (level <= 2) {
            return (
              <h2 key={key} className="font-display text-xl lg:text-2xl font-bold tracking-tight pt-4">
                {renderInline(text, key)}
              </h2>
            )
          }
          return (
            <h3 key={key} className="font-display text-lg font-semibold tracking-tight pt-2">
              {renderInline(text, key)}
            </h3>
          )
        }

        // The archive marks its series label and the closing takeaway explicitly;
        // both get the styling the previously published pages used for them.
        if (/^Series:/.test(trimmed) && trimmed.split('\n').length === 1) {
          return (
            <p key={key} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {renderInline(trimmed, key)}
            </p>
          )
        }

        if (/^\*\*Practical takeaway\*\*/.test(trimmed)) {
          const text = trimmed.replace(/^\*\*Practical takeaway\*\*\s*/, '')
          return (
            <div key={key} className="border-l-4 border-primary bg-primary/5 rounded-r-lg px-5 py-4 my-6">
              <span className="block text-xs font-semibold uppercase tracking-wider text-primary mb-1">Practical takeaway</span>
              <span className="text-muted-foreground leading-relaxed">{renderInline(text, key)}</span>
            </div>
          )
        }

        if (trimmed.startsWith('> ')) {
          const text = trimmed.split('\n').map((l) => l.replace(/^>\s?/, '')).join(' ')
          return (
            <blockquote key={key} className="border-l-4 border-primary bg-primary/5 rounded-r-lg px-5 py-4 text-foreground italic">
              {renderInline(text, key)}
            </blockquote>
          )
        }

        if (LIST_ITEM.test(trimmed)) {
          const items = trimmed.split('\n').filter((l) => l.trim())
          return (
            <ul key={key} className="list-disc pl-6 space-y-2 text-muted-foreground">
              {items.map((item, j) => (
                <li key={j}>{renderInline(item.replace(/^([-*]|\d+\.)\s+/, ''), `${key}-${j}`)}</li>
              ))}
            </ul>
          )
        }

        if (trimmed.startsWith('|')) {
          return renderTable(trimmed, key)
        }

        return (
          <p key={key} className="text-muted-foreground leading-relaxed">
            {renderInline(trimmed.replace(/\n/g, ' '), key)}
          </p>
        )
      })}
    </div>
  )
}
