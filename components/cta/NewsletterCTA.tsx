import Link from 'next/link'

interface NewsletterCTAProps {
  variant?: 'opt-heavy' | 'opt-light'
  position?: 'inline' | 'hero' | 'footer'
}

export default function NewsletterCTA({ variant = 'opt-heavy', position = 'footer' }: NewsletterCTAProps) {
  const newsletterUrl = process.env.NEWSLETTER_OPTIN_URL || '#'

  if (variant === 'opt-heavy') {
    return (
      <div className={`rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-white ${
        position === 'inline' ? 'my-8' : position === 'hero' ? 'my-12' : 'my-16'
      }`}>
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="mb-4 text-2xl font-bold md:text-3xl">
            もう「いい人」で終わる恋愛は、今日で終わりにしませんか?
          </h3>
          <p className="mb-6 text-lg opacity-90">
            彼女いない歴=年齢でも大丈夫。誠実なあなたが、本命女性から「唯一無二の存在」として選ばれる。
            <br />
            その具体的なロードマップを、今すぐ無料で手に入れてください。
          </p>
          <div className="mb-6 space-y-3 text-left">
            <div className="flex items-start gap-3">
              <svg className="mt-1 h-6 w-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p>
                <strong>いい人止まりを抜け出す3つの土台</strong>
                <br />
                外見・出会い・会話を"誠実さ"で束ねる設計図
              </p>
            </div>
            <div className="flex items-start gap-3">
              <svg className="mt-1 h-6 w-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p>
                <strong>今すぐできる5分アクション</strong>
                <br />
                マッチングアプリ、初デート、2回目デートの最小行動リスト
              </p>
            </div>
            <div className="flex items-start gap-3">
              <svg className="mt-1 h-6 w-6 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <p>
                <strong>自分軸で選ばれる心理学</strong>
                <br />
                他人軸から脱却し、唯一無二の存在になる思考法
              </p>
            </div>
          </div>
          <Link
            href={newsletterUrl}
            className="inline-block rounded-lg bg-white px-8 py-4 text-lg font-bold text-primary-700 transition hover:bg-gray-100"
          >
            無料7日間講座に今すぐ登録する →
          </Link>
          <p className="mt-4 text-sm opacity-75">
            ※登録後すぐに1通目が届きます。いつでも解除できます。
          </p>
        </div>
      </div>
    )
  }

  // opt-light variant
  return (
    <div className={`rounded-2xl border-2 border-primary-200 bg-primary-50 p-8 ${
      position === 'inline' ? 'my-8' : position === 'hero' ? 'my-12' : 'my-16'
    }`}>
      <div className="mx-auto max-w-3xl text-center">
        <h3 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl">
          あなたの優しさを武器にする、7日間の無料講座
        </h3>
        <p className="mb-6 text-lg text-gray-700">
          「いい人止まり」から抜け出し、本命女性に選ばれる唯一無二の男になる。
          <br />
          誠実な男性専門の恋愛戦略を、メールで7日間かけてお伝えします。
        </p>
        <div className="mb-6 grid gap-4 text-left md:grid-cols-3">
          <div className="rounded-lg bg-white p-4">
            <div className="mb-2 text-3xl">📊</div>
            <h4 className="mb-2 font-bold text-gray-900">戦略の全体像</h4>
            <p className="text-sm text-gray-600">自分軸×外見×出会い×会話の4つの柱を体系的に学ぶ</p>
          </div>
          <div className="rounded-lg bg-white p-4">
            <div className="mb-2 text-3xl">✅</div>
            <h4 className="mb-2 font-bold text-gray-900">実践チェックリスト</h4>
            <p className="text-sm text-gray-600">今週から始められる具体的なToDoリスト付き</p>
          </div>
          <div className="rounded-lg bg-white p-4">
            <div className="mb-2 text-3xl">🧠</div>
            <h4 className="mb-2 font-bold text-gray-900">心理学の裏付け</h4>
            <p className="text-sm text-gray-600">行動科学・認知科学に基づいた再現性の高い方法論</p>
          </div>
        </div>
        <Link
          href={newsletterUrl}
          className="inline-block rounded-lg bg-primary-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-primary-700"
        >
          無料で7日間講座を受け取る
        </Link>
        <p className="mt-4 text-sm text-gray-600">
          登録無料・いつでも解除可能
        </p>
      </div>
    </div>
  )
}
