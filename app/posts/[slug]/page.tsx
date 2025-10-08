import { getPost, getPostSlugs, getRelatedPosts } from '@/lib/sanity.queries'
import { generateMetadata as generateSEOMetadata, generateArticleStructuredData, generateBreadcrumbStructuredData } from '@/lib/seo'
import { urlForImage } from '@/lib/sanity.client'
import { PortableText } from '@portabletext/react'
import Image from 'next/image'
import Link from 'next/link'
import NewsletterCTA from '@/components/cta/NewsletterCTA'
import PostCard from '@/components/cards/PostCard'
import { notFound } from 'next/navigation'

export const revalidate = 3600 // ISR: 1時間ごとに再生成
export const dynamicParams = true // 動的パラメータを許可

export async function generateStaticParams() {
  const slugs = await getPostSlugs()
  return slugs.map((item: any) => ({
    slug: item.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const decodedSlug = decodeURIComponent(params.slug)
  const post = await getPost(decodedSlug)

  if (!post) return {}

  const imageUrl = post.ogImage
    ? urlForImage(post.ogImage).width(1200).height(630).url()
    : post.thumbnail
    ? urlForImage(post.thumbnail).width(1200).height(630).url()
    : undefined

  return generateSEOMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    image: imageUrl,
    url: `/posts/${decodedSlug}`,
    type: 'article',
    publishedTime: post.publishedAt,
    author: post.author?.name,
  })
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  // slugをデコード（Next.jsは自動的にデコードしないため）
  const decodedSlug = decodeURIComponent(params.slug)

  const post = await getPost(decodedSlug)

  if (!post) {
    notFound()
  }

  const topicRefs = post.topics?.map((t: any) => t._id) || []
  const relatedPosts = topicRefs.length > 0
    ? await getRelatedPosts(post._id, topicRefs, 3)
    : []

  const thumbnailUrl = post.thumbnail
    ? urlForImage(post.thumbnail).width(1200).height(675).url()
    : undefined

  const formattedDate = new Date(post.publishedAt).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  // Table of Contents (目次)
  const headings = post.body
    ? post.body
        .filter((block: any) => block.style === 'h2' || block.style === 'h3')
        .map((block: any, index: number) => ({
          id: `heading-${index}`,
          level: block.style,
          text: block.children?.map((child: any) => child.text).join('') || '',
        }))
    : []

  // Structured Data
  const articleStructuredData = generateArticleStructuredData({
    title: post.title,
    description: post.excerpt,
    image: thumbnailUrl || '',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/posts/${params.slug}`,
    publishedTime: post.publishedAt,
    author: post.author ? { name: post.author.name } : undefined,
  })

  const breadcrumbStructuredData = generateBreadcrumbStructuredData([
    { name: 'ホーム', url: process.env.NEXT_PUBLIC_SITE_URL || '' },
    { name: post.title, url: `${process.env.NEXT_PUBLIC_SITE_URL}/posts/${params.slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />

      <div className="min-h-screen">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <Link href="/" className="flex flex-col">
              <h1 className="text-2xl font-bold text-gray-900">THE ONLY ONE</h1>
              <p className="text-sm text-gray-600">本命女性の唯一無二の男になる恋愛理論</p>
            </Link>
          </div>
        </header>

        {/* Breadcrumb */}
        <nav className="border-b border-gray-100 bg-white py-3">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <ol className="flex items-center gap-2 text-sm text-gray-600">
              <li>
                <Link href="/" className="hover:text-primary-600">
                  ホーム
                </Link>
              </li>
              <li>/</li>
              <li className="text-gray-400 line-clamp-1">{post.title}</li>
            </ol>
          </div>
        </nav>

        <article className="py-12">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Topics */}
            {post.topics && post.topics.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {post.topics.map((topic: any) => (
                  <span
                    key={topic.slug.current}
                    className="inline-block rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-700"
                  >
                    {topic.title}
                  </span>
                ))}
              </div>
            )}

            {/* Title */}
            <h1 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-gray-600">
              <time dateTime={post.publishedAt}>{formattedDate}</time>
              {post.readingMinutes && (
                <>
                  <span>•</span>
                  <span>{post.readingMinutes}分で読める</span>
                </>
              )}
              {post.author && (
                <>
                  <span>•</span>
                  <span>by {post.author.name}</span>
                </>
              )}
            </div>

            {/* Thumbnail */}
            {thumbnailUrl && (
              <div className="relative mb-10 aspect-video overflow-hidden rounded-xl">
                <Image
                  src={thumbnailUrl}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Excerpt */}
            <div className="mb-8 rounded-lg border-l-4 border-primary-500 bg-primary-50 p-6">
              <p className="text-lg leading-relaxed text-gray-700">{post.excerpt}</p>
            </div>

            {/* Light CTA */}
            <NewsletterCTA variant="opt-light" position="inline" />

            {/* Table of Contents */}
            {headings.length > 0 && (
              <nav className="my-10 rounded-lg border border-gray-200 bg-gray-50 p-6">
                <h2 className="mb-4 text-lg font-bold text-gray-900">目次</h2>
                <ul className="space-y-2">
                  {headings.map((heading: any, index: number) => (
                    <li
                      key={index}
                      className={heading.level === 'h3' ? 'ml-4' : ''}
                    >
                      <a
                        href={`#${heading.id}`}
                        className="text-primary-600 hover:underline"
                      >
                        {heading.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Body Content */}
            <div className="prose prose-lg max-w-none">
              {post.body && (
                <PortableText
                  value={post.body}
                  components={{
                    block: {
                      h2: ({ children, value }: any) => {
                        const index = headings.findIndex(
                          (h: any) => h.text === value?.children?.map((c: any) => c.text).join('')
                        )
                        const id = index !== -1 ? headings[index].id : undefined
                        return (
                          <h2 id={id} className="mt-12 mb-6 text-2xl font-bold text-gray-900">
                            {children}
                          </h2>
                        )
                      },
                      h3: ({ children, value }: any) => {
                        const index = headings.findIndex(
                          (h: any) => h.text === value?.children?.map((c: any) => c.text).join('')
                        )
                        const id = index !== -1 ? headings[index].id : undefined
                        return (
                          <h3 id={id} className="mt-8 mb-4 text-xl font-bold text-gray-900">
                            {children}
                          </h3>
                        )
                      },
                      normal: ({ children }: any) => (
                        <p className="mb-6 leading-relaxed text-gray-700">{children}</p>
                      ),
                      blockquote: ({ children }: any) => (
                        <blockquote className="border-l-4 border-gray-300 pl-6 italic text-gray-600">
                          {children}
                        </blockquote>
                      ),
                    },
                    marks: {
                      strong: ({ children }: any) => (
                        <strong className="font-bold text-gray-900">{children}</strong>
                      ),
                      em: ({ children }: any) => (
                        <em className="italic">{children}</em>
                      ),
                    },
                    types: {
                      image: ({ value }: any) => (
                        <div className="my-8">
                          <Image
                            src={urlForImage(value).width(800).url()}
                            alt={value.alt || ''}
                            width={800}
                            height={450}
                            className="rounded-lg"
                          />
                          {value.caption && (
                            <p className="mt-2 text-center text-sm text-gray-600">
                              {value.caption}
                            </p>
                          )}
                        </div>
                      ),
                    },
                  }}
                />
              )}
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="mt-12 flex flex-wrap gap-3 border-t border-gray-200 pt-8">
                {post.tags.map((tag: string) => (
                  <span
                    key={tag}
                    className="inline-block rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Main CTA */}
            <div className="mt-12">
              <NewsletterCTA variant={post.ctaVariant || 'opt-heavy'} position="footer" />
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="mt-16">
                <h2 className="mb-8 text-2xl font-bold text-gray-900">関連記事</h2>
                <div className="grid gap-6 md:grid-cols-3">
                  {relatedPosts.map((relatedPost: any) => (
                    <PostCard key={relatedPost._id} post={relatedPost} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h3 className="mb-2 text-xl font-bold text-gray-900">THE ONLY ONE</h3>
              <p className="mb-6 text-sm text-gray-600">
                本命女性の唯一無二の男になる恋愛理論
              </p>
              <p className="text-xs text-gray-500">
                © {new Date().getFullYear()} THE ONLY ONE. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
