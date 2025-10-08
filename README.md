# THE ONLY ONE

**本命女性の唯一無二の男になる恋愛理論**

あなたの優しさは武器になる。誠実な男性専門の恋愛オウンドメディア。

---

## 🎯 プロジェクト概要

「THE ONLY ONE」は、いい人止まりの誠実な男性向け恋愛メディアです。

### 特徴

- **自動記事生成パイプライン**: キーワードリサーチ → 執筆 → 画像生成 → Sanity投稿まで完全自動化
- **SEO最適化**: メタデータ、OGP、構造化データ（Article/BlogPosting）完備
- **2種類のメルマガCTA**: ぶっ刺し型（強）と網羅型（安心）を記事ごとに出し分け
- **スタイル一貫性**: ブランドトーンを守った自然な口調での執筆
- **Next.js 14 + Sanity CMS**: 最新技術スタックでSSG/ISR対応

---

## 🛠️ 技術スタック

- **フロントエンド**: Next.js 14 (App Router) + React + TypeScript
- **スタイリング**: Tailwind CSS
- **CMS**: Sanity v3
- **画像生成**: OpenAI DALL-E 3
- **デプロイ**: Vercel (推奨)
- **自動化**: Node.js scripts (tsx)

---

## 📦 セットアップ

### 1. 依存関係のインストール

```bash
pnpm install
# または
npm install
# または
yarn install
```

### 2. 環境変数の設定

`.env.local.example` を `.env.local` にコピーして編集：

```bash
cp .env.local.example .env.local
```

`.env.local` の内容：

```bash
# Sanity Configuration
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_SITE_NAME=THE ONLY ONE
NEXT_PUBLIC_SITE_TITLE=本命女性の唯一無二の男になる恋愛理論

# Newsletter
NEWSLETTER_OPTIN_URL=https://your-newsletter-lp.com

# API Keys (Optional)
OPENAI_API_KEY=your_openai_api_key
SERP_API_KEY=your_serp_api_key  # 将来の拡張用
```

### 3. Sanity プロジェクトの初期化

```bash
# Sanity CLI をインストール（初回のみ）
npm install -g @sanity/cli

# Sanity プロジェクト作成
sanity init

# プロジェクトIDとデータセットを.env.localに設定

# API トークン発行（https://sanity.io/manage）
# Permissions: Editor 以上を推奨
```

### 4. 開発サーバーの起動

```bash
pnpm dev
```

http://localhost:3000 でアクセス

---

## 🚀 記事の自動生成

### 単一記事の生成

```bash
pnpm generate:one "いい人止まり 克服"
```

実行内容：
1. SERP意図分析
2. 記事構成生成
3. 本文執筆（スタイルガイド準拠）
4. サムネイル画像生成
5. 見出し下画像生成
6. Sanityへ自動投稿

### バッチ生成（3記事）

```bash
pnpm generate:batch
```

低競合キーワードを自動選定し、3記事を一括生成・投稿。

---

## 📊 品質検査

```bash
pnpm quality:check
```

以下をチェック：
- AI文体検出（定型句の排除）
- 受動態比率
- 文の長さ
- n-gram重複
- 心理学用語の過剰使用

---

## 📁 ディレクトリ構造

```
.
├── app/                    # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx            # 一覧ページ
│   ├── posts/[slug]/       # 記事詳細ページ
│   └── globals.css
├── components/
│   ├── cta/                # CTAコンポーネント
│   │   └── NewsletterCTA.tsx
│   └── cards/
│       └── PostCard.tsx
├── lib/
│   ├── sanity.client.ts    # Sanityクライアント
│   ├── sanity.queries.ts   # GROQクエリ
│   ├── seo.ts              # SEO/メタデータ
│   ├── keywords.ts         # キーワードリサーチ
│   ├── writer.ts           # 記事執筆エンジン
│   └── generateImages.ts   # 画像生成
├── sanity/
│   ├── schema/
│   │   ├── index.ts
│   │   ├── post.ts
│   │   ├── author.ts
│   │   ├── topic.ts
│   │   └── siteSetting.ts
│   └── sanity.config.ts
├── scripts/
│   ├── generate-and-publish.ts  # 単一記事生成
│   ├── batch-generate.ts        # バッチ生成
│   └── quality-check.ts         # 品質検査
├── STYLE_GUIDE.md          # スタイルガイド
├── package.json
└── README.md
```

---

## 🎨 スタイルガイド

すべての記事は `STYLE_GUIDE.md` に基づいて執筆されます。

### 重要な原則

- **ターゲット**: いい人止まりの誠実な男性、内向型、真面目、優しい人
- **トーン**: 一対一の対話、口語寄せ、AI文体禁止
- **ゴール**: 「モテる男」ではなく「唯一無二の男」として本命女性に選ばれる
- **心理学**: 1章につき1個まで（過度な引用禁止）

詳細は [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) を参照。

---

## 🔧 カスタマイズ

### メルマガCTAの変更

`components/cta/NewsletterCTA.tsx` を編集：

- **opt-heavy**: 限定性・希少性を強調（ぶっ刺し型）
- **opt-light**: ベネフィット列挙・安心感（網羅型）

### 記事執筆スタイルの調整

`lib/writer.ts` の以下を編集：
- `generateTitle()`: タイトルテンプレート
- `generateExcerpt()`: リード文テンプレート
- `generateSectionContent()`: 本文生成ロジック

### キーワード候補の追加

`lib/keywords.ts` の `INITIAL_KEYWORDS` 配列に追加。

---

## 🌐 デプロイ

### Vercel へのデプロイ

```bash
# Vercel CLI をインストール
npm i -g vercel

# デプロイ
vercel

# 環境変数を設定
vercel env add SANITY_PROJECT_ID
vercel env add SANITY_DATASET
vercel env add SANITY_API_TOKEN
vercel env add OPENAI_API_KEY
vercel env add NEWSLETTER_OPTIN_URL

# 本番デプロイ
vercel --prod
```

---

## 📝 コマンド一覧

| コマンド | 説明 |
|---------|------|
| `pnpm dev` | 開発サーバー起動 |
| `pnpm build` | 本番ビルド |
| `pnpm start` | 本番サーバー起動 |
| `pnpm generate:one "<keyword>"` | 単一記事生成 |
| `pnpm generate:batch` | バッチ生成（3記事） |
| `pnpm quality:check` | 品質検査 |

---

## 🧪 テストワークフロー

1. **ローカル開発**: `pnpm dev` で起動
2. **記事生成**: `pnpm generate:one "初デート 会話"` でテスト投稿
3. **品質確認**: `pnpm quality:check` でスコア確認
4. **ビルド確認**: `pnpm build` でエラーチェック
5. **デプロイ**: `vercel --prod`

---

## 🔍 トラブルシューティング

### Sanity接続エラー

```bash
Error: Invalid project ID or dataset
```

→ `.env.local` の `SANITY_PROJECT_ID` と `SANITY_DATASET` を確認

### 画像生成スキップ

```bash
⚠️ Thumbnail generation skipped (no API key)
```

→ `.env.local` に `OPENAI_API_KEY` を設定

### ビルドエラー

```bash
Module not found: Can't resolve '@/lib/...'
```

→ `tsconfig.json` のパスマッピングを確認

---

## 🎯 今後の拡張

- [ ] 実際のSerpAPI統合（キーワードリサーチ精度向上）
- [ ] OpenAI GPT-4統合（記事執筆の質向上）
- [ ] ユーザー行動分析（GA4/Posthog）
- [ ] A/Bテスト機能（CTA最適化）
- [ ] RSS/Sitemap自動生成
- [ ] 多言語対応

---

## 📄 ライセンス

MIT License

---

## 🙋 サポート

質問や問題がある場合は、Issue を作成してください。

---

**あなたの優しさを武器にする恋愛メディア「THE ONLY ONE」**
