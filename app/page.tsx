import { getPosts } from '@/lib/sanity.queries'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import PostCard from '@/components/cards/PostCard'
import NewsletterCTA from '@/components/cta/NewsletterCTA'
import Link from 'next/link'

export const metadata = generateSEOMetadata({
  title: 'THE ONLY ONE',
  description: '本命女性の唯一無二の男になる恋愛理論。あなたの優しさは武器になる。誠実な男性専門の恋愛メディア。',
  url: '/',
})

export const revalidate = 3600 // ISR: 1時間ごとに再生成

export default async function HomePage() {
  const posts = await getPosts(12)

  return (
    <div className="min-h-screen">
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
              <Link href="#topics" className="text-sm font-medium text-gray-700 transition hover:text-primary-600">
                カテゴリー
              </Link>
              <Link href="#articles" className="text-sm font-medium text-gray-700 transition hover:text-primary-600">
                記事一覧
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

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 py-32 text-white md:py-40 lg:py-48">
        {/* Subtle Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '60px 60px'
          }}></div>
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl text-center">
            {/* Badge */}
            <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-accent-400/40 bg-accent-400/10 px-6 py-2.5 text-sm font-medium text-accent-200 backdrop-blur-sm">
              誠実な男性専門の恋愛メディア
            </div>

            <h2 className="mb-8 text-4xl font-bold leading-tight text-white text-balance md:text-5xl lg:text-6xl" style={{letterSpacing: '0.08em', lineHeight: '1.4'}}>
              本命女性の<br />
              <span className="text-accent-400">唯一無二の男</span>になる<br />
              恋愛理論
            </h2>

            <p className="mb-10 text-lg font-medium text-white/90 md:text-xl lg:text-2xl" style={{letterSpacing: '0.1em'}}>
              あなたの優しさは武器になる
            </p>

            <p className="mb-14 text-base leading-loose text-white/75 md:text-lg" style={{letterSpacing: '0.06em'}}>
              「いい人止まり」の誠実な男性が、本命女性から選ばれる唯一無二の存在になる。
              <br className="hidden sm:block" />
              自分軸×外見×出会い×会話を統合した、内向型・真面目な人のための恋愛戦略。
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Link
                href={process.env.NEWSLETTER_OPTIN_URL || '#'}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md bg-accent-500 px-12 py-5 text-base font-bold text-navy-900 shadow-lg transition-all hover:bg-accent-400 hover:shadow-xl"
                style={{letterSpacing: '0.12em'}}
              >
                無料7日間講座を受け取る
                <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>

              <Link
                href="#articles"
                className="group inline-flex items-center justify-center gap-2 rounded-md border-2 border-white/50 bg-transparent px-12 py-5 text-base font-bold backdrop-blur-sm transition-all hover:border-white hover:bg-white/10"
                style={{letterSpacing: '0.12em'}}
              >
                記事を読む
                <svg className="h-5 w-5 transition-transform group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-32 md:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3 lg:gap-16">
            <div className="group text-center">
              <div className="mb-6 text-5xl font-bold text-navy-800 lg:text-6xl" style={{letterSpacing: '0.08em'}}>3つの土台</div>
              <div className="text-base text-gray-600 leading-loose" style={{letterSpacing: '0.06em'}}>外見・出会い・会話を<br />自分軸で統合</div>
            </div>
            <div className="group text-center">
              <div className="mb-6 text-5xl font-bold text-navy-800 lg:text-6xl" style={{letterSpacing: '0.08em'}}>実践的</div>
              <div className="text-base text-gray-600 leading-loose" style={{letterSpacing: '0.06em'}}>5分でできる<br />最小行動から始める</div>
            </div>
            <div className="group text-center">
              <div className="mb-6 text-5xl font-bold text-navy-800 lg:text-6xl" style={{letterSpacing: '0.08em'}}>科学的</div>
              <div className="text-base text-gray-600 leading-loose" style={{letterSpacing: '0.06em'}}>心理学・行動科学<br />で裏付け</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Topics */}
      <section id="topics" className="bg-gray-50 py-32 md:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-24 text-center">
            <h3 className="mb-6 text-3xl font-bold text-navy-900 md:text-4xl lg:text-5xl" style={{letterSpacing: '0.08em'}}>テーマから探す</h3>
            <p className="text-base text-gray-600 md:text-lg" style={{letterSpacing: '0.06em'}}>あなたの悩みに合わせた記事を見つけてください</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {[
              {
                name: 'いい人止まり克服',
                slug: 'nice-guy-escape',
                icon: '🎯',
                description: '誠実なあなたが選ばれるための具体的戦略'
              },
              {
                name: '初デート攻略',
                slug: 'first-date',
                icon: '☕',
                description: '緊張せずに会話が続く実践テクニック'
              },
              {
                name: 'マッチングアプリ',
                slug: 'dating-apps',
                icon: '📱',
                description: 'プロフィール作成から出会いまでの完全ガイド'
              },
              {
                name: '2回目デート',
                slug: 'second-date',
                icon: '🌟',
                description: '関係を深めるための次のステップ'
              },
              {
                name: '彼女の作り方',
                slug: 'girlfriend-guide',
                icon: '💝',
                description: '出会いから告白までのロードマップ'
              },
              {
                name: '自分軸の確立',
                slug: 'self-axis',
                icon: '🧭',
                description: '他人軸から抜け出し自信を持つ方法'
              }
            ].map((topic) => (
              <Link
                key={topic.slug}
                href={`/topics/${topic.slug}`}
                className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white p-10 shadow-sm transition-all hover:shadow-md hover:-translate-y-1"
              >
                <div className="relative">
                  <div className="mb-6 text-5xl">{topic.icon}</div>
                  <h4 className="mb-4 text-xl font-bold text-navy-900" style={{letterSpacing: '0.06em'}}>{topic.name}</h4>
                  <p className="mb-6 text-sm leading-loose text-gray-600" style={{letterSpacing: '0.05em'}}>{topic.description}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-navy-600 transition group-hover:gap-3" style={{letterSpacing: '0.08em'}}>
                    <span>記事を見る</span>
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section id="articles" className="bg-white py-32 md:py-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-24 text-center">
            <h3 className="mb-6 text-3xl font-bold text-navy-900 md:text-4xl lg:text-5xl" style={{letterSpacing: '0.08em'}}>最新記事</h3>
            <p className="text-base text-gray-600 md:text-lg" style={{letterSpacing: '0.06em'}}>誠実なあなたが唯一無二の存在になるための実践的ガイド</p>
          </div>

          {posts.length > 0 ? (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post: any) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-2xl rounded-2xl border-2 border-dashed border-gray-300 bg-white p-12 text-center shadow-sm">
              <div className="mb-4 text-6xl">📝</div>
              <h4 className="mb-3 text-xl font-bold text-gray-900">記事はまだありません</h4>
              <p className="mb-6 text-gray-600">
                以下のコマンドを実行して記事を自動生成してください
              </p>
              <code className="inline-block rounded-lg bg-slate-900 px-6 py-3 font-mono text-sm text-green-400">
                npm run generate:batch
              </code>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NewsletterCTA variant="opt-heavy" position="footer" />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h3 className="mb-4 text-2xl font-bold" style={{letterSpacing: '0.1em'}}>THE ONLY ONE</h3>
            <p className="mb-10 text-base text-white/70" style={{letterSpacing: '0.06em'}}>
              本命女性の唯一無二の男になる恋愛理論
            </p>
            <Link
              href={process.env.NEWSLETTER_OPTIN_URL || '#'}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-500 px-10 py-4 text-base font-bold text-navy-900 transition hover:bg-accent-400"
              style={{letterSpacing: '0.1em'}}
            >
              無料7日間講座を受け取る
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>

          <div className="border-t border-white/10 pt-10 text-center">
            <p className="text-sm text-white/50" style={{letterSpacing: '0.05em'}}>
              © {new Date().getFullYear()} THE ONLY ONE. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
