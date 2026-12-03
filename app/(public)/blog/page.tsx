import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getAllPosts, getHeroUrl } from '@/lib/blog'

export default function BlogPage() {
  const posts = getAllPosts()
  return (
    <>
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-3 mb-3">
            <img src="/logo-beeneo.svg" alt="beeNEO" className="h-8 dark:hidden" />
            <img src="/logo-beeneo-white.svg" alt="beeNEO" className="h-8 hidden dark:block" />
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">/ Blog</span>
          </div>
          <h1 className="font-display text-4xl lg:text-5xl font-bold tracking-tight mb-4">Intelligent Lean Management.<br/>Powered by AI.</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Neutral, education-first articles on process excellence, ISO 29110 / ISO 15288 and compliant agile engineering — for aerospace, MedTech, energy, defence and industrial automation.</p>
        </div>
      </section>
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="group rounded-xl border border-border/50 bg-card overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all">
                <div className="relative aspect-video bg-muted">
                  <Image src={getHeroUrl(post)} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <div className="p-5">
                  {post.kicker ? (
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 line-clamp-1">{post.kicker}</p>
                  ) : null}
                  <h3 className="font-display font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{post.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{post.dateLabel}</span>
                    <ArrowUpRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
