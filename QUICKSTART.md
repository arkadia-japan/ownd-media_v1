# クイックスタートガイド

THE ONLY ONEを5分でセットアップして最初の記事を生成する手順。

---

## ⚡ 5分でセットアップ

### 1. 依存関係のインストール

```bash
pnpm install
```

### 2. 環境変数の設定

```bash
cp .env.local.example .env.local
```

`.env.local` を編集：

```bash
# 最小限の設定
SANITY_PROJECT_ID=your_project_id
SANITY_DATASET=production
SANITY_API_TOKEN=your_api_token
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEWSLETTER_OPTIN_URL=https://your-newsletter.com
```

### 3. Sanityプロジェクト作成

```bash
# Sanity CLI インストール
npm install -g @sanity/cli

# プロジェクト初期化
sanity init
```

プロジェクトIDとAPIトークンを `.env.local` に設定。

### 4. 開発サーバー起動

```bash
pnpm dev
```

http://localhost:3000 にアクセス

---

## 🎯 最初の記事を生成

### オプション1: シンプル生成（APIなし）

```bash
pnpm generate:one "いい人止まり 克服"
```

→ サムネイルは生成されませんが、記事は投稿されます。

### オプション2: 完全版（OpenAI使用）

`.env.local` にOpenAI APIキーを追加：

```bash
OPENAI_API_KEY=sk-...
```

```bash
pnpm generate:one "初デート 会話"
```

→ サムネイル画像付きで記事が生成されます。

---

## 📊 生成された記事を確認

1. http://localhost:3000 にアクセス
2. 記事一覧に新しい記事が表示される
3. クリックして詳細ページを確認

---

## 🔄 バッチ生成（3記事）

```bash
pnpm generate:batch
```

低競合キーワードを自動選定して3記事を生成・投稿。

---

## ✅ 品質チェック

```bash
pnpm quality:check
```

AI文体・重複・可読性をスコアリング。

---

## 🚀 本番デプロイ

詳細は [`DEPLOYMENT.md`](./DEPLOYMENT.md) を参照。

### 最速デプロイ（Vercel）

```bash
# Vercel CLI インストール
npm i -g vercel

# デプロイ
vercel

# 環境変数を設定
vercel env add SANITY_PROJECT_ID
vercel env add SANITY_API_TOKEN
# ...

# 本番デプロイ
vercel --prod
```

---

## 🎨 カスタマイズ

### メルマガURLを変更

`.env.local`:
```bash
NEWSLETTER_OPTIN_URL=https://your-new-url.com
```

### CTAデザインを変更

`components/cta/NewsletterCTA.tsx` を編集。

### 記事スタイルを調整

`lib/writer.ts` のテンプレートを編集。

---

## 📝 よくある質問

### Q: 画像が生成されない

A: `.env.local` に `OPENAI_API_KEY` を設定してください。未設定でも記事生成は可能です。

### Q: Sanity接続エラー

A: プロジェクトIDとAPIトークンを確認。[sanity.io/manage](https://sanity.io/manage) でトークンを再発行。

### Q: 記事が表示されない

A: Sanityで記事のステータスが `published` になっているか確認。

---

## 🆘 トラブル時のチェックリスト

- [ ] `pnpm install` を実行した
- [ ] `.env.local` に必須項目を設定した
- [ ] Sanityプロジェクトが作成されている
- [ ] APIトークンの権限がEditor以上
- [ ] `pnpm dev` でエラーが出ていない

---

**さあ、THE ONLY ONEで記事を自動生成しましょう！**
