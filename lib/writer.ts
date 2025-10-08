/**
 * 記事執筆エンジン
 * スタイルガイドに基づいたコンテンツ生成
 */

import fs from 'fs'
import path from 'path'
import { KeywordData } from './keywords'

const STYLE_GUIDE_PATH = path.join(process.cwd(), 'STYLE_GUIDE.md')

interface ArticleOutline {
  h2: string
  h3: string[]
}

export interface GeneratedArticle {
  title: string
  slug: string
  excerpt: string
  body: any[] // Portable Text format
  tags: string[]
  keywordPrimary: string
  keywordSecondary: string[]
  readingMinutes: number
  metaTitle: string
  metaDescription: string
  ctaVariant: 'opt-heavy' | 'opt-light'
}

/**
 * スタイルガイドを読み込んでプロンプトに組み込む
 */
function loadStyleGuide(): string {
  try {
    return fs.readFileSync(STYLE_GUIDE_PATH, 'utf-8')
  } catch {
    return '誠実な男性向けの恋愛メディア「THE ONLY ONE」のスタイルに従って執筆してください。'
  }
}

/**
 * 記事を生成
 */
export async function generateArticle(
  keyword: KeywordData,
  outline: ArticleOutline[],
  options: {
    wordCount?: number
    ctaVariant?: 'opt-heavy' | 'opt-light'
  } = {}
): Promise<GeneratedArticle> {
  const { wordCount = 5000, ctaVariant = 'opt-heavy' } = options
  const styleGuide = loadStyleGuide()

  // タイトル生成
  const title = await generateTitle(keyword.keyword, keyword.intent)

  // スラッグ生成
  const slug = generateSlug(title)

  // リード文生成
  const excerpt = await generateExcerpt(keyword.keyword, keyword.intent)

  // 本文生成（Portable Text形式）
  const body = await generateBody(keyword, outline, styleGuide, wordCount)

  // タグ生成
  const tags = generateTags(keyword)

  // 読了時間計算
  const readingMinutes = Math.ceil(wordCount / 600)

  // メタ情報生成
  const metaTitle = `${title} | THE ONLY ONE`
  const metaDescription = excerpt

  return {
    title,
    slug,
    excerpt,
    body,
    tags,
    keywordPrimary: keyword.keyword,
    keywordSecondary: keyword.relatedKeywords,
    readingMinutes,
    metaTitle,
    metaDescription,
    ctaVariant,
  }
}

/**
 * タイトル生成
 */
async function generateTitle(keyword: string, intent: KeywordData['intent']): Promise<string> {
  const templates = {
    'how-to': [
      `${keyword}の完全ガイド｜誠実な男性のための3ステップ`,
      `${keyword}で失敗しない方法｜いい人止まりを抜け出す`,
      `${keyword}｜唯一無二の男になる実践ロードマップ`,
    ],
    checklist: [
      `${keyword}チェックリスト｜誠実な男性が見落としがちなポイント`,
      `${keyword}｜今すぐ確認したい10の項目`,
    ],
    case: [
      `${keyword}の成功事例｜内向型男性が選ばれた理由`,
      `${keyword}｜誠実さを武器にした実例集`,
    ],
    mistakes: [
      `${keyword}でよくある3つの間違い｜いい人止まりの原因`,
      `${keyword}の落とし穴｜誠実な男性が陥るパターン`,
    ],
    informational: [
      `${keyword}とは？｜誠実な男性のための基礎知識`,
      `${keyword}｜唯一無二の男になるために知っておくべきこと`,
    ],
  }

  const options = templates[intent] || templates['how-to']
  return options[Math.floor(Math.random() * options.length)]
}

/**
 * スラッグ生成
 * 日本語をローマ字に変換し、英数字とハイフンのみのslugを生成
 */
function generateSlug(title: string): string {
  // 日本語文字マッピング（簡易版）
  const jpToRomanMap: Record<string, string> = {
    'いい人': 'iihito',
    '止まり': 'tomari',
    '克服': 'kokufuku',
    '初デート': 'first-date',
    '会話': 'kaiwa',
    '沈黙': 'chinmoku',
    '彼女': 'kanojo',
    '作り方': 'tsukurikata',
    '誠実': 'seijitsu',
    '男性': 'dansei',
    '落とし穴': 'otoshiana',
    '間違い': 'machigai',
    '原因': 'genin',
    'チェックリスト': 'checklist',
    '成功事例': 'success-case',
    '内向型': 'naikogata',
  }

  let slug = title.toLowerCase()

  // 日本語フレーズをローマ字に変換
  Object.entries(jpToRomanMap).forEach(([jp, roman]) => {
    slug = slug.replace(new RegExp(jp, 'g'), roman)
  })

  // 残りの日本語文字を削除し、英数字とハイフンのみに
  slug = slug
    .replace(/[｜|]/g, '-')
    .replace(/[^a-z0-9\s-]/g, '') // 英数字、スペース、ハイフン以外を削除
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .substring(0, 80)

  // slugが空の場合はタイムスタンプベースのslugを生成
  if (!slug) {
    slug = `post-${Date.now()}`
  }

  return slug
}

/**
 * リード文生成
 */
async function generateExcerpt(keyword: string, intent: KeywordData['intent']): Promise<string> {
  const templates = {
    'how-to': `${keyword}について悩んでいませんか？誠実なあなたが本命女性から選ばれる唯一無二の存在になるための具体的なステップをお伝えします。いい人止まりを抜け出し、自分軸で愛される方法を今すぐ手に入れてください。`,
    checklist: `${keyword}で見落としがちなポイントを完全網羅。誠実な男性が陥りやすい落とし穴を避け、本命女性に選ばれる準備を整えましょう。`,
    mistakes: `${keyword}でよくある間違いを知っていますか？いい人止まりの原因を解明し、誠実なあなたが唯一無二の存在として選ばれるための正しい道筋を示します。`,
  }

  return (
    templates[intent as keyof typeof templates] ||
    `${keyword}について、誠実な男性が本命女性から選ばれるための本質的なアプローチをお伝えします。`
  )
}

/**
 * 本文生成（Portable Text形式）
 */
async function generateBody(
  keyword: KeywordData,
  outline: ArticleOutline[],
  styleGuide: string,
  wordCount: number
): Promise<any[]> {
  const body: any[] = []

  // 各セクションを生成
  for (const section of outline) {
    // H2見出し
    body.push({
      _type: 'block',
      style: 'h2',
      children: [{ _type: 'span', text: section.h2, marks: [] }],
    })

    // セクション本文（シミュレーション）
    const sectionText = await generateSectionContent(
      section.h2,
      keyword.keyword,
      styleGuide
    )
    body.push({
      _type: 'block',
      style: 'normal',
      children: [{ _type: 'span', text: sectionText, marks: [] }],
    })

    // H3サブセクション
    for (const h3 of section.h3) {
      body.push({
        _type: 'block',
        style: 'h3',
        children: [{ _type: 'span', text: h3, marks: [] }],
      })

      const subsectionText = await generateSectionContent(
        h3,
        keyword.keyword,
        styleGuide
      )
      body.push({
        _type: 'block',
        style: 'normal',
        children: [{ _type: 'span', text: subsectionText, marks: [] }],
      })
    }
  }

  return body
}

/**
 * セクション内容生成（シミュレーション）
 */
async function generateSectionContent(
  heading: string,
  keyword: string,
  styleGuide: string
): Promise<string> {
  // 実際の実装ではOpenAI API等を使用
  // ここではシミュレーション
  const templates = [
    `${heading}について考えてみましょう。${keyword}で悩む誠実なあなたには、独自の強みがあります。それは「優しさ」という武器です。陽キャ向けのテクニックに振り回される必要はありません。あなた自身の魅力を活かす方法を見つけることが、本命女性から選ばれる第一歩です。`,
    `${heading}というテーマは、いい人止まりを抜け出すために欠かせません。${keyword}において重要なのは、他人軸ではなく自分軸で行動すること。心理学的にも、自己有用感を満たす行動が相手からの信頼を生むことが分かっています。具体的には、5分でできる最小行動から始めましょう。`,
    `${heading}について、誠実な男性が見落としがちなポイントがあります。${keyword}で成功するためには、外見・出会い・会話の3つを統合的に設計することが大切です。それぞれを個別に改善するのではなく、自分軸を中心に全体像を描くことで、唯一無二の魅力が生まれます。`,
  ]

  return templates[Math.floor(Math.random() * templates.length)]
}

/**
 * タグ生成
 */
function generateTags(keyword: KeywordData): string[] {
  const baseTags = [
    'いい人止まり',
    '誠実な男性',
    '唯一無二',
    '自分軸',
  ]

  const keywordTags = keyword.keyword
    .split(/\s+/)
    .filter((w) => w.length > 1)
    .slice(0, 3)

  return [...new Set([...baseTags, ...keywordTags])].slice(0, 6)
}
