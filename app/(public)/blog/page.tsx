import PageHero from '@/components/cinematic/PageHero'
import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import SafeImage from '@/components/ui/SafeImage'
import { Calendar, ArrowRight } from 'lucide-react'

export default async function BlogPage() {
  const supabase = await createClient()

  let posts: any[] = []

  if (supabase) {
    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .order('published_at', { ascending: false })

    if (error) {
      console.error('Supabase Error in BlogPage:', error)
    } else {
      posts = data || []
    }
  }

  return (
    <div className="min-h-screen bg-prestige-cream">
      <PageHero eyebrow="Journal" title="Insights" subtitle="Analysis on real estate trends, architecture and living well." image="/images/9d5db6cd-62b8-4eea-8faa-37b323c7ac23.png" />

      {/* Blog Posts Grid */}
      <section className="py-24">
        <div className="container-custom">
          {posts.length === 0 ? (
            <div className="text-center py-32 bg-white rounded-3xl border border-dashed border-gray-200 shadow-sm">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="text-gray-300" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-prestige-navy mb-2">The press is quiet today.</h2>
              <p className="text-gray-400">We are currently curating more insights. Please check back shortly.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="group flex flex-col border-t border-slate-950/20 pt-6"
                >
                  <div className="relative aspect-[4/5] overflow-hidden rounded-t-[10rem]">
                    <SafeImage
                      src={post.featured_image_url}
                      alt={post.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-prestige-navy/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  <div className="pt-6 flex-grow flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-[1px] bg-prestige-gold" />
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                        <Calendar size={14} className="mr-2 text-prestige-gold" />
                        {new Date(post.published_at).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </span>
                    </div>

                    <h2 className="text-3xl text-slate-950 mb-4 group-hover:text-prestige-gold transition-colors line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-gray-500 font-[family-name:var(--font-outfit)] leading-relaxed mb-8 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center text-prestige-navy font-bold group/link"
                      >
                        <span className="relative pb-1">
                          Read article
                          <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-prestige-gold group-hover/link:w-full transition-all duration-300" />
                        </span>
                        <div className="ml-3 w-10 h-10 border border-gray-100 rounded-full flex items-center justify-center group-hover/link:bg-prestige-gold group-hover/link:border-prestige-gold group-hover/link:text-prestige-navy transition-all">
                          <ArrowRight size={18} />
                        </div>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}





