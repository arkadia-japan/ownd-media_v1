#!/usr/bin/env tsx

/**
 * 記事自動生成→Sanity投稿スクリプト
 * 使い方: pnpm generate:one "<キーワード>"
 */

import 'dotenv/config'
import { selectKeywords, analyzeSerpIntent, generateOutline, KeywordData } from '../lib/keywords'
import { generateArticle } from '../lib/writer'
import { generateThumbnail, uploadImageToSanity, generateInlineImages } from '../lib/generateImages'
import { client } from '../lib/sanity.client'

async function main() {
  const seedKeyword = process.argv[2]

  if (!seedKeyword) {
    console.error('Usage: pnpm generate:one "<keyword>"')
    console.error('Example: pnpm generate:one "いい人止まり 克服"')
    process.exit(1)
  }

  console.log(`\n🔍 Analyzing keyword: ${seedKeyword}\n`)

  // 1. SERP意図分析
  const serpAnalysis = await analyzeSerpIntent(seedKeyword)
  console.log(`✅ SERP Intent: ${serpAnalysis.intent}`)
  console.log(`📋 Top Headings:`, serpAnalysis.topHeadings)
  console.log(`🎯 Content Gaps:`, serpAnalysis.gaps)

  // 2. 記事構成生成
  const outline = await generateOutline(seedKeyword, serpAnalysis)
  console.log(`\n📝 Article Outline:`)
  outline.forEach((section) => {
    console.log(`  - ${section.h2}`)
    section.h3.forEach((h3) => console.log(`    - ${h3}`))
  })

  // 3. 記事生成
  console.log(`\n✍️  Generating article...`)
  const keywordData: KeywordData = {
    keyword: seedKeyword,
    searchVolume: 'medium',
    difficulty: 'low',
    intent: serpAnalysis.intent,
    relatedKeywords: [seedKeyword + ' 方法', seedKeyword + ' コツ'],
  }

  const article = await generateArticle(keywordData, outline, {
    wordCount: 5000,
    ctaVariant: Math.random() > 0.5 ? 'opt-heavy' : 'opt-light',
  })

  console.log(`✅ Article generated:`)
  console.log(`   Title: ${article.title}`)
  console.log(`   Slug: ${article.slug}`)
  console.log(`   Reading time: ${article.readingMinutes} min`)

  // 4. サムネイル画像生成
  console.log(`\n🎨 Generating thumbnail...`)
  const thumbnailBuffer = await generateThumbnail(article.title, seedKeyword)
  let thumbnailRef = null

  if (thumbnailBuffer) {
    thumbnailRef = await uploadImageToSanity(
      thumbnailBuffer,
      `thumbnail-${Date.now()}.png`,
      article.title
    )
    console.log(`✅ Thumbnail uploaded`)
  } else {
    console.log(`⚠️  Thumbnail generation skipped (no API key)`)
  }

  // 5. 見出し下画像生成（最初の2つのH2のみ）
  console.log(`\n🖼️  Generating inline images...`)
  const mainHeadings = outline.slice(0, 2).map((s) => s.h2)
  const inlineImages = await generateInlineImages(mainHeadings, seedKeyword)
  console.log(`✅ ${inlineImages.length} inline images uploaded`)

  // 6. Sanityに投稿
  console.log(`\n📤 Publishing to Sanity...`)

  const postData = {
    _type: 'post',
    title: article.title,
    slug: { _type: 'slug', current: article.slug },
    excerpt: article.excerpt,
    body: article.body,
    tags: article.tags,
    keywordPrimary: article.keywordPrimary,
    keywordSecondary: article.keywordSecondary,
    thumbnail: thumbnailRef,
    inlineImages: inlineImages.map((img) => ({
      ...img.imageRef,
      sectionTitle: img.heading,
    })),
    readingMinutes: article.readingMinutes,
    ctaVariant: article.ctaVariant,
    metaTitle: article.metaTitle,
    metaDescription: article.metaDescription,
    status: 'published',
    publishedAt: new Date().toISOString(),
  }

  try {
    const result = await client.create(postData)
    console.log(`✅ Post published successfully!`)
    console.log(`   Post ID: ${result._id}`)
    console.log(`   URL: ${process.env.NEXT_PUBLIC_SITE_URL}/posts/${article.slug}`)
  } catch (error) {
    console.error(`❌ Failed to publish:`, error)
    process.exit(1)
  }

  console.log(`\n🎉 Done!\n`)
}

main().catch((error) => {
  console.error('Error:', error)
  process.exit(1)
})
