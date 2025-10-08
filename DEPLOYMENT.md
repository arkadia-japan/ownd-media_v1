# デプロイガイド

このガイドでは、THE ONLY ONEをVercelとSanityを使って本番環境にデプロイする手順を説明します。

---

## 📋 前提条件

- [Vercel アカウント](https://vercel.com/signup)
- [Sanity アカウント](https://www.sanity.io/get-started)
- [OpenAI API キー](https://platform.openai.com/api-keys)（画像生成用）
- Git リポジトリ（GitHub/GitLab/Bitbucket）

---

## 🚀 デプロイ手順

### 1. Sanity プロジェクトのセットアップ

#### 1.1 Sanity プロジェクト作成

```bash
# Sanity CLI インストール
npm install -g @sanity/cli

# プロジェクト作成
sanity init
```

選択肢：
- **Create new project**: Yes
- **Project name**: the-only-one
- **Dataset**: production
- **Output path**: sanity/ (既にある場合はスキップ)

#### 1.2 API トークン発行

1. https://sanity.io/manage にアクセス
2. プロジェクトを選択
3. **API** → **Tokens** → **Add API token**
4. **Name**: Production Token
5. **Permissions**: Editor 以上
6. トークンをコピーして保存

#### 1.3 CORS設定

1. https://sanity.io/manage でプロジェクトを選択
2. **API** → **CORS Origins** → **Add CORS origin**
3. **Origin**: `https://your-domain.vercel.app` と `http://localhost:3000`
4. **Allow credentials**: ✅

---

### 2. Vercel へのデプロイ

#### 2.1 リポジトリ連携

1. [Vercel Dashboard](https://vercel.com/dashboard) にアクセス
2. **New Project** をクリック
3. GitリポジトリをImport
4. **Framework Preset**: Next.js を選択
5. **Root Directory**: `./` (デフォルト)

#### 2.2 環境変数の設定

**Environment Variables** セクションで以下を追加：

```bash
# Sanity
SANITY_PROJECT_ID=<your_sanity_project_id>
SANITY_DATASET=production
SANITY_API_TOKEN=<your_sanity_api_token>

# Site
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
NEXT_PUBLIC_SITE_NAME=THE ONLY ONE
NEXT_PUBLIC_SITE_TITLE=本命女性の唯一無二の男になる恋愛理論

# Newsletter
NEWSLETTER_OPTIN_URL=https://your-newsletter-lp.com

# OpenAI (画像生成用)
OPENAI_API_KEY=<your_openai_api_key>
```

すべての環境（Production / Preview / Development）にチェックを入れる。

#### 2.3 デプロイ実行

**Deploy** ボタンをクリック。

ビルドが完了すると、本番URLが発行されます：
```
https://the-only-one-xxx.vercel.app
```

---

### 3. カスタムドメインの設定（オプション）

#### 3.1 ドメイン追加

1. Vercel Dashboard → プロジェクト → **Settings** → **Domains**
2. **Add** をクリック
3. ドメイン名を入力（例: `the-only-one.com`）
4. DNS設定の指示に従う

#### 3.2 DNS設定例（Cloudflare）

| Type | Name | Value |
|------|------|-------|
| CNAME | @ | cname.vercel-dns.com |
| CNAME | www | cname.vercel-dns.com |

#### 3.3 環境変数の更新

Vercelで `NEXT_PUBLIC_SITE_URL` を更新：
```
NEXT_PUBLIC_SITE_URL=https://the-only-one.com
```

Redeploy を実行。

---

### 4. 記事の自動生成（本番環境）

#### 4.1 ローカルから生成

```bash
# .env.local を本番環境変数に設定
cp .env.local.example .env.local
# 必要な値を入力

# バッチ生成
pnpm generate:batch
```

#### 4.2 Vercel Cron Jobs（定期実行）

`vercel.json` を作成：

```json
{
  "crons": [
    {
      "path": "/api/cron/generate-articles",
      "schedule": "0 0 * * 1"
    }
  ]
}
```

`app/api/cron/generate-articles/route.ts` を作成：

```typescript
import { NextResponse } from 'next/server'
import { selectKeywords, analyzeSerpIntent, generateOutline } from '@/lib/keywords'
import { generateArticle } from '@/lib/writer'
import { generateThumbnail, uploadImageToSanity } from '@/lib/generateImages'
import { client } from '@/lib/sanity.client'

export async function GET(request: Request) {
  // Vercel Cron Secret で認証
  const authHeader = request.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const keywords = await selectKeywords(1)
    const keyword = keywords[0]

    const serpAnalysis = await analyzeSerpIntent(keyword.keyword)
    const outline = await generateOutline(keyword.keyword, serpAnalysis)
    const article = await generateArticle(keyword, outline)

    const thumbnailBuffer = await generateThumbnail(article.title, keyword.keyword)
    const thumbnailRef = thumbnailBuffer
      ? await uploadImageToSanity(thumbnailBuffer, `thumb-${Date.now()}.png`, article.title)
      : null

    const result = await client.create({
      _type: 'post',
      ...article,
      thumbnail: thumbnailRef,
      status: 'published',
      publishedAt: new Date().toISOString(),
    })

    return NextResponse.json({ success: true, postId: result._id })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Failed' }, { status: 500 })
  }
}
```

Vercel環境変数に `CRON_SECRET` を追加。

---

### 5. ISR (Incremental Static Regeneration) の確認

各ページで `revalidate` が設定されています：

- **一覧ページ** (`app/page.tsx`): 1時間ごとに再生成
- **詳細ページ** (`app/posts/[slug]/page.tsx`): 1時間ごとに再生成

新しい記事を投稿後、最大1時間で自動反映されます。

即座に反映したい場合：
```bash
# On-Demand Revalidation API を使用
curl -X POST https://your-domain.vercel.app/api/revalidate?secret=YOUR_SECRET&path=/
```

---

### 6. モニタリング & 分析

#### 6.1 Vercel Analytics

Vercelダッシュボード → **Analytics** で以下を確認：
- ページビュー
- Core Web Vitals
- リアルタイムユーザー

#### 6.2 Google Analytics 4 統合（オプション）

`app/layout.tsx` に追加：

```tsx
import Script from 'next/script'

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

---

### 7. セキュリティチェックリスト

- ✅ Sanity API トークンは環境変数で管理（ハードコード禁止）
- ✅ CORS設定を本番ドメインのみに制限
- ✅ OpenAI APIキーは環境変数で管理
- ✅ Cron Jobs は認証付き（`CRON_SECRET`）
- ✅ `.env.local` は `.gitignore` に含める

---

### 8. トラブルシューティング

#### ビルドエラー

```bash
Error: Cannot find module '@/lib/...'
```

→ `tsconfig.json` の `paths` 設定を確認

#### 画像が表示されない

```bash
Error: Invalid src prop
```

→ `next.config.mjs` の `images.remotePatterns` に `cdn.sanity.io` を追加

#### ISRが動作しない

→ Vercel Dashboard → Deployments → Function Logs で確認

---

## ✅ デプロイ完了チェック

- [ ] Vercelでビルド成功
- [ ] Sanity接続確認（記事取得）
- [ ] 画像生成動作確認
- [ ] メルマガCTAリンク確認
- [ ] OGP画像表示確認
- [ ] 構造化データ確認（Google Rich Results Test）
- [ ] モバイル表示確認
- [ ] Core Web Vitals 90+ 確認

---

**デプロイ完了！THE ONLY ONE が本番稼働しました 🎉**
