import Link from 'next/link'
import Image from 'next/image'
import { urlForImage } from '@/lib/sanity.client'

interface PostCardProps {
  post: {
    slug: { current: string }
    title: string
    excerpt: string
    thumbnail?: any
    tags?: string[]
    readingMinutes?: number
    publishedAt: string
    topics?: { title: string; slug: { current: string } }[]
  }
}

export default function PostCard({ post }: PostCardProps) {
  const imageUrl = post.thumbnail
    ? urlForImage(post.thumbnail).width(800).height(450).url()
    : null

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all hover:shadow-md hover:-translate-y-1">
      <Link href={`/posts/${post.slug.current}`}>
        {/* Image Section */}
        <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-primary-100 via-blue-100 to-accent-100">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <div className="text-6xl opacity-20">📝</div>
            </div>
          )}
          {/* Reading Time Badge */}
          {post.readingMinutes && (
            <div className="absolute right-3 top-3 flex items-center gap-1 rounded bg-navy-900/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{post.readingMinutes}分</span>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-7">
          {/* Topics */}
          {post.topics && post.topics.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {post.topics.slice(0, 2).map((topic) => (
                <span
                  key={topic.slug.current}
                  className="inline-flex items-center gap-1 rounded bg-navy-50 px-3 py-1 text-xs font-semibold text-navy-700"
                  style={{letterSpacing: '0.06em'}}
                >
                  {topic.title}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h3 className="mb-4 text-lg font-bold leading-snug text-navy-900 transition group-hover:text-navy-700" style={{letterSpacing: '0.05em'}}>
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="mb-5 text-sm leading-loose text-gray-600 line-clamp-2" style={{letterSpacing: '0.04em'}}>{post.excerpt}</p>

          {/* Meta Info */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-5">
            <time className="flex items-center gap-1.5 text-xs text-gray-500" dateTime={post.publishedAt} style={{letterSpacing: '0.04em'}}>
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              {formattedDate}
            </time>

            {/* Read More Arrow */}
            <div className="flex items-center gap-1.5 text-sm font-semibold text-navy-600 transition group-hover:gap-2.5" style={{letterSpacing: '0.06em'}}>
              <span>続きを読む</span>
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-5">
              {post.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="text-xs text-gray-400" style={{letterSpacing: '0.04em'}}>
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </article>
  )
}
