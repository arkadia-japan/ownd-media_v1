import { getPosts } from '@/lib/sanity.queries'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import PostCard from '@/components/cards/PostCard'
import NewsletterCTA from '@/components/cta/NewsletterCTA'
import Link from 'next/link'
import { notFound } from 'next/navigation'

// トピックマッピング
const TOPICS = {
  'nice-guy-escape': {
    title: 'いい人止まり克服',
    description: '誠実なあなたが選ばれるための具体的戦略。他人軸から自分軸へシフトし、本命女性から唯一無二の存在として認識される方法を学びます。',
    icon: '🎯',
    keywords: ['いい人止まり', '克服', '誠実', '選ばれる']
  },
  'first-date': {
    title: '初デート攻略',
    description: '初デートで緊張せずに会話が続く実践テクニック。沈黙を恐れず、自然体で魅力を伝える方法をマスターします。',
    icon: '☕',
    keywords: ['初デート', '会話', '沈黙', 'デート']
  },
  'dating-apps': {
    title: 'マッチングアプリ',
    description: 'プロフィール作成から出会いまでの完全ガイド。誠実な男性が埋もれず、理想の女性とマッチングする戦略。',
    icon: '📱',
    keywords: ['マッチングアプリ', 'プロフ', '写真', 'アプリ']
  },
  'second-date': {
    title: '2回目デート',
    description: '関係を深めるための次のステップ。1回目から2回目へ、そして告白までの自然な流れを作る方法。',
    icon: '🌟',
    keywords: ['2回目', 'デート', '関係', '深める']
  },
  'girlfriend-guide': {
    title: '彼女の作り方',
    description: '出会いから告白までのロードマップ。段階的なステップで、確実に彼女を作るための全体戦略。',
    icon: '💝',
    keywords: ['彼女', '作り方', '告白', 'ステップ']
  },
  'self-axis': {
    title: '自分軸の確立',
    description: '他人軸から抜け出し自信を持つ方法。自分の価値観で行動し、ブレない魅力を手に入れる。',
    icon: '🧭',
    keywords: ['自分軸', '自信', '他人軸', '価値観']
  },
}

export async function generateStaticParams() {
  return Object.keys(TOPICS).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const topic = TOPICS[params.slug as keyof typeof TOPICS]
  if (!topic) return {}

  return generateSEOMetadata({
    title: `${topic.title}の記事一覧`,
    description: topic.description,
    url: `/topics/${params.slug}`,
  })
}

export const revalidate = 3600 // ISR: 1時間

export default async function TopicPage({ params }: { params: { slug: string } }) {
  const topic = TOPICS[params.slug as keyof typeof TOPICS]

  if (!topic) {
    notFound()
  }

  // 全記事を取得してキーワードでフィルタリング（簡易版）
  const allPosts = await getPosts(100)
  const filteredPosts = allPosts.filter((post: any) => {
    const searchText = `${post.title} ${post.excerpt} ${post.tags?.join(' ')}`.toLowerCase()
    return topic.keywords.some(keyword => searchText.includes(keyword.toLowerCase()))
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-gray-200/50 bg-white/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-600 to-blue-600">
                <span className="text-xl font-bold text-white">T</span>
              </div>
              <div className="flex flex-col">
                <h1 className="text-xl font-bold text-gray-900">THE ONLY ONE</h1>
                <p className="text-xs text-gray-600">唯一無二の男になる恋愛理論</p>
              </div>
            </Link>
            <nav className="hidden items-center gap-8 md:flex">
              <Link href="/" className="text-sm font-medium text-gray-700 transition hover:text-primary-600">
                ホーム
              </Link>
              <Link href="/#topics" className="text-sm font-medium text-gray-700 transition hover:text-primary-600">
                カテゴリー
              </Link>
              <Link
                href={process.env.NEWSLETTER_OPTIN_URL || '#'}
                className="rounded-full bg-gradient-to-r from-primary-600 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/30 transition hover:shadow-xl hover:shadow-primary-500/40"
              >
                無料講座
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <nav className="border-b border-gray-100 bg-white py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ol className="flex items-center gap-2 text-sm text-gray-600">
            <li>
              <Link href="/" className="hover:text-primary-600">
                ホーム
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/#topics" className="hover:text-primary-600">
                カテゴリー
              </Link>
            </li>
            <li>/</li>
            <li className="font-medium text-gray-900">{topic.title}</li>
          </ol>
        </div>
      </nav>

      {/* Topic Header */}
      <section className="border-b border-gray-100 bg-gradient-to-br from-white to-gray-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 text-7xl md:text-8xl">{topic.icon}</div>
            <h1 className="section-heading mb-6 text-balance">
              {topic.title}
            </h1>
            <p className="section-subheading mb-10 leading-relaxed">
              {topic.description}
            </p>
            <div className="mt-10">
              <span className="inline-block rounded-full bg-gradient-to-r from-primary-100 to-blue-100 px-6 py-3 text-base font-bold text-primary-700 ring-2 ring-primary-200">
                {filteredPosts.length}件の記事
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredPosts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post: any) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-3xl border-2 border-dashed border-gray-300 bg-white p-16 text-center shadow-sm">
              <div className="mb-6 text-7xl">📝</div>
              <h3 className="mb-4 text-2xl font-bold text-gray-900">
                このカテゴリーの記事はまだありません
              </h3>
              <p className="mb-8 text-lg text-gray-600 leading-relaxed">
                記事を生成すると、ここに表示されます
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-600 to-blue-600 px-8 py-4 font-bold text-white shadow-lg transition hover:scale-105"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                ホームに戻る
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-gray-100 bg-gradient-to-b from-gray-50 to-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NewsletterCTA variant="opt-heavy" position="footer" />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gradient-to-b from-slate-900 to-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h3 className="mb-3 text-3xl font-bold">THE ONLY ONE</h3>
            <p className="mb-8 text-lg text-blue-200">
              本命女性の唯一無二の男になる恋愛理論
            </p>
            <Link
              href={process.env.NEWSLETTER_OPTIN_URL || '#'}
              className="inline-flex items-center gap-2 rounded-full bg-primary-600 px-8 py-3 font-semibold transition hover:bg-primary-700"
            >
              無料7日間講座を受け取る
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()} THE ONLY ONE. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
