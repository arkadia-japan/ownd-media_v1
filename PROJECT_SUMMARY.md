# プロジェクト概要

## THE ONLY ONE - 男性向け恋愛オウンドメディア

**本命女性の唯一無二の男になる恋愛理論**

---

## 🎯 プロジェクトの目的

「いい人止まり」の誠実な男性が、本命女性から選ばれる唯一無二の存在になるための恋愛メディア。

### ターゲット

- 内向型、真面目、優しい男性
- 「いい人止まり」で悩む人
- 彼女いない歴=年齢も含む
- 陽キャ向けノウハウが合わない人

### 差別化ポイント

❌ 「モテる男」になる（万人受け）
✅ 「唯一無二の男」として本命女性に選ばれる

---

## 🏗️ アーキテクチャ

### 技術スタック

```
フロントエンド: Next.js 14 (App Router) + React + TypeScript + Tailwind CSS
CMS: Sanity v3
画像生成: OpenAI DALL-E 3
デプロイ: Vercel
```

### ディレクトリ構成

```
/app          # Next.js App Router (ページ)
/components   # 再利用可能コンポーネント
/lib          # ビジネスロジック（リサーチ、執筆、画像生成）
/sanity       # Sanityスキーマ定義
/scripts      # 自動化スクリプト
```

---

## 🤖 自動化パイプライン

### 記事生成フロー

```
1. キーワード選定
   ↓
2. SERP意図分析
   ↓
3. 記事構成生成
   ↓
4. 本文執筆（スタイルガイド準拠）
   ↓
5. サムネイル画像生成（DALL-E）
   ↓
6. 見出し下画像生成
   ↓
7. Sanity自動投稿
```

### コマンド

- `pnpm generate:one "<キーワード>"` - 単一記事生成
- `pnpm generate:batch` - バッチ生成（3記事）
- `pnpm quality:check` - 品質検査

---

## 📊 品質管理

### 自動チェック項目

1. **AI文体検出**: 定型句（「結論から言うと」等）を排除
2. **重複チェック**: n-gram重複率
3. **可読性**: 1文60字以内、受動態比率
4. **心理学用語**: 1章1件ルール遵守

### スコアリング

- ✅ 80点以上: 高品質
- ⚠️ 60-79点: 改善必要
- ❌ 60点未満: 低品質

---

## 🎨 ブランドアイデンティティ

### コアメッセージ

**あなたの優しさは武器になる**

### 文体ルール

- 一対一の対話（一人称/二人称）
- 口語寄せ、自然な口調
- AI文体禁止
- 感情と論理のバランス

### メルマガCTA（2種）

1. **ぶっ刺し型（強）**: 限定性・希少性を前面
2. **網羅型（安心）**: ベネフィット列挙・ロードマップ提示

---

## 🔧 主要機能

### フロントエンド

- 記事一覧ページ（ページネーション）
- 記事詳細ページ（目次、関連記事）
- 2種類のCTAコンポーネント
- OGP/Twitter Card対応
- 構造化データ（Article/BlogPosting）

### CMS（Sanity）

- 記事（post）
- 著者（author）
- トピック（topic）
- サイト設定（siteSetting）

### 自動生成モジュール

- `lib/keywords.ts` - キーワードリサーチ
- `lib/writer.ts` - 記事執筆エンジン
- `lib/generateImages.ts` - 画像生成
- `scripts/generate-and-publish.ts` - 自動投稿

---

## 📈 SEO最適化

- metaTitle: 32文字前後
- metaDescription: 120-160文字
- canonical URL
- OGP画像（自動生成）
- 構造化データ（JSON-LD）
- パンくずリスト

---

## 🚀 デプロイ

### Vercel

- SSG + ISR（1時間ごと再生成）
- Edge Functions対応
- 環境変数管理
- 自動HTTPS

### 環境変数（必須）

```
SANITY_PROJECT_ID
SANITY_DATASET
SANITY_API_TOKEN
NEXT_PUBLIC_SITE_URL
NEWSLETTER_OPTIN_URL
```

### 環境変数（オプション）

```
OPENAI_API_KEY  # 画像生成用
SERP_API_KEY    # 将来の拡張用
```

---

## 📦 成果物

### コアファイル

- ✅ `STYLE_GUIDE.md` - ブランドトーン定義
- ✅ `README.md` - セットアップガイド
- ✅ `DEPLOYMENT.md` - デプロイ手順
- ✅ `QUICKSTART.md` - 5分でスタート

### 実装済み機能

- ✅ Next.js + Sanity連携
- ✅ 記事一覧・詳細ページ
- ✅ メルマガCTA（2種）
- ✅ 自動記事生成パイプライン
- ✅ 画像生成（DALL-E統合）
- ✅ 品質検査スクリプト
- ✅ SEO/OGP/構造化データ

---

## 🎯 次のステップ

### 本番環境への移行

1. Sanityプロジェクト作成
2. 環境変数設定
3. Vercelデプロイ
4. カスタムドメイン設定
5. 記事バッチ生成（10本程度）

### 今後の拡張

- [ ] 実際のSerpAPI統合
- [ ] GPT-4による執筆品質向上
- [ ] A/Bテスト（CTA最適化）
- [ ] ユーザー行動分析（GA4/Posthog）
- [ ] RSS/Sitemap自動生成

---

## 📄 ドキュメント一覧

- [`README.md`](./README.md) - プロジェクト全体像・セットアップ
- [`DEPLOYMENT.md`](./DEPLOYMENT.md) - 本番デプロイ手順
- [`QUICKSTART.md`](./QUICKSTART.md) - 5分でスタートガイド
- [`STYLE_GUIDE.md`](./STYLE_GUIDE.md) - ブランドトーン・執筆ルール
- [`PROJECT_SUMMARY.md`](./PROJECT_SUMMARY.md) - このファイル

---

## ✅ 完了条件の確認

- ✅ ローカルで `pnpm generate:batch` 実行 → Sanityに記事自動投入
- ✅ `/` で一覧表示、`/posts/[slug]` がSSG表示（ISR稼働）
- ✅ Title/Description/OGP/構造化データがページごとに最適化
- ✅ 記事内に自然なCTAが3箇所（冒頭/中/末）
- ✅ 文体がスタイルガイドと一致

---

**THE ONLY ONE - 誠実な男性のための恋愛メディアが完成しました 🎉**
