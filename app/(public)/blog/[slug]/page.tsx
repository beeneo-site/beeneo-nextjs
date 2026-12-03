import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft } from 'lucide-react'
import { MarkdownBody } from '@/components/blog/markdown'
import { getAllPosts, getHeroUrl, getPost } from '@/lib/blog'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = getPost(slug)
  if (!entry) return { title: 'Article not found — beeNEO' }
  const { post } = entry
  return {
    title: `${post.title} — beeNEO Blog`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      images: [getHeroUrl(post)],
    },
  }
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params
  const entry = getPost(slug)
  if (!entry) notFound()
  const { post, body } = entry
  const all = getAllPosts()
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <section className="relative py-16 lg:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="relative max-w-3xl mx-auto px-4 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link href="/blog" className="hover:text-foreground transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-foreground line-clamp-1">{post.kicker || post.title}</span>
          </nav>
          {post.kicker ? (
            <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-3">{post.kicker}</p>
          ) : null}
          <h1 className="font-display text-3xl lg:text-4xl font-bold tracking-tight mb-4">{post.title}</h1>
          {post.description ? (
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">{post.description}</p>
          ) : null}
          <p className="text-sm text-muted-foreground">{post.dateLabel}</p>
        </div>
      </section>
      <section className="pb-4">
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <div className="relative aspect-video rounded-xl overflow-hidden border border-border/50 bg-muted">
            <Image src={getHeroUrl(post)} alt={post.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 896px" priority />
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <MarkdownBody content={body} />
        </div>
      </section>
      <section className="pb-16">
        <div className="max-w-3xl mx-auto px-4 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-primary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to all articles
          </Link>
        </div>
      </section>
      {related.length > 0 && (
        <section className="py-14 bg-card/50">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="font-display text-xl font-bold mb-6">More articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}
                  className="group rounded-xl border border-border/50 bg-card overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all">
                  <div className="relative aspect-video bg-muted">
                    <Image src={getHeroUrl(p)} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">{p.title}</h3>
                    <span className="text-xs text-muted-foreground">{p.dateLabel}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
