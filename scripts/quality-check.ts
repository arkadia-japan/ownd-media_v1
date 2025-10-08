#!/usr/bin/env tsx

/**
 * 品質検査スクリプト
 * AI文体検出・重複チェック・可読性評価
 */

import 'dotenv/config'
import { client } from '../lib/sanity.client'

interface QualityReport {
  postId: string
  title: string
  issues: string[]
  score: number
}

const AI_CLICHES = [
  '結論から言うと',
  'いかがでしたか',
  'いかがだったでしょうか',
  '〜について解説します',
  '〜についてご紹介します',
  '〜することが大切です。〜することが大切です。', // 重複パターン
  'まとめると',
  '是非参考にしてください',
]

const PASSIVE_VOICE_PATTERNS = [
  'られる',
  'される',
  'せられる',
]

async function main() {
  console.log(`\n🔍 Starting quality check...\n`)

  // 公開済み記事を取得
  const posts = await client.fetch(`
    *[_type == "post" && status == "published"] {
      _id,
      title,
      body,
      excerpt
    }
  `)

  console.log(`📊 Checking ${posts.length} posts...\n`)

  const reports: QualityReport[] = []

  for (const post of posts) {
    const issues: string[] = []
    let score = 100

    // 本文テキスト抽出
    const bodyText = post.body
      ?.filter((block: any) => block._type === 'block')
      .map((block: any) => block.children?.map((c: any) => c.text).join('') || '')
      .join('\n') || ''

    const fullText = `${post.excerpt}\n${bodyText}`

    // 1. AI文体検出
    AI_CLICHES.forEach((cliche) => {
      const count = (fullText.match(new RegExp(cliche, 'g')) || []).length
      if (count > 0) {
        issues.push(`AI定型文検出: "${cliche}" (${count}回)`)
        score -= count * 5
      }
    })

    // 2. 受動態比率チェック
    const sentences = fullText.split(/[。\n]/).filter((s) => s.length > 5)
    const passiveCount = sentences.filter((s) =>
      PASSIVE_VOICE_PATTERNS.some((p) => s.includes(p))
    ).length
    const passiveRatio = sentences.length > 0 ? passiveCount / sentences.length : 0

    if (passiveRatio > 0.3) {
      issues.push(`受動態比率が高い: ${(passiveRatio * 100).toFixed(1)}%`)
      score -= 10
    }

    // 3. 1文の長さチェック
    const longSentences = sentences.filter((s) => s.length > 80)
    if (longSentences.length > 0) {
      issues.push(`長すぎる文: ${longSentences.length}文 (80文字超)`)
      score -= longSentences.length * 3
    }

    // 4. n-gram重複チェック（簡易版）
    const ngrams = extractNgrams(bodyText, 10)
    const duplicates = findDuplicates(ngrams)
    if (duplicates.length > 3) {
      issues.push(`重複フレーズ検出: ${duplicates.length}個`)
      score -= duplicates.length * 2
    }

    // 5. 心理学用語の過剰使用チェック
    const psychTerms = ['心理学', '認知科学', '行動科学', '自己効力感', '自己有用感']
    const psychCount = psychTerms.reduce(
      (sum, term) => sum + (fullText.match(new RegExp(term, 'g')) || []).length,
      0
    )
    const h2Count = post.body?.filter((b: any) => b.style === 'h2').length || 1
    const psychRatio = psychCount / h2Count

    if (psychRatio > 1.5) {
      issues.push(`心理学用語の過剰使用: 1章あたり${psychRatio.toFixed(1)}個`)
      score -= 10
    }

    reports.push({
      postId: post._id,
      title: post.title,
      issues,
      score: Math.max(0, score),
    })
  }

  // レポート出力
  console.log(`\n📋 Quality Report\n${'='.repeat(80)}\n`)

  reports.forEach((report) => {
    const status = report.score >= 80 ? '✅' : report.score >= 60 ? '⚠️' : '❌'
    console.log(`${status} [Score: ${report.score}] ${report.title}`)
    if (report.issues.length > 0) {
      report.issues.forEach((issue) => console.log(`   - ${issue}`))
    }
    console.log()
  })

  const avgScore = reports.reduce((sum, r) => sum + r.score, 0) / reports.length
  console.log(`\n📊 Average Score: ${avgScore.toFixed(1)}/100`)
  console.log(`✅ High Quality (≥80): ${reports.filter((r) => r.score >= 80).length}`)
  console.log(`⚠️  Needs Improvement (60-79): ${reports.filter((r) => r.score >= 60 && r.score < 80).length}`)
  console.log(`❌ Low Quality (<60): ${reports.filter((r) => r.score < 60).length}\n`)
}

function extractNgrams(text: string, n: number): string[] {
  const chars = text.replace(/\s+/g, '')
  const ngrams: string[] = []
  for (let i = 0; i <= chars.length - n; i++) {
    ngrams.push(chars.substring(i, i + n))
  }
  return ngrams
}

function findDuplicates(arr: string[]): string[] {
  const counts: { [key: string]: number } = {}
  arr.forEach((item) => {
    counts[item] = (counts[item] || 0) + 1
  })
  return Object.entries(counts)
    .filter(([_, count]) => count > 2)
    .map(([ngram]) => ngram)
}

main().catch((error) => {
  console.error('Error:', error)
  process.exit(1)
})
