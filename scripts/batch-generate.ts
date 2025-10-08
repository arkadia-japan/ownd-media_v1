#!/usr/bin/env tsx

/**
 * バッチ記事生成スクリプト
 * 使い方: pnpm generate:batch
 */

import 'dotenv/config'
import { selectKeywords, analyzeSerpIntent, generateOutline } from '../lib/keywords'
import { generateArticle } from '../lib/writer'
import { generateThumbnail, uploadImageToSanity, generateInlineImages } from '../lib/generateImages'
import { client } from '../lib/sanity.client'

async function main() {
  const COUNT = 3 // 生成する記事数（デフォルト3本）

  console.log(`\n🚀 Starting batch article generation (${COUNT} articles)\n`)

  // 1. キーワード選定
  console.log(`🔍 Selecting keywords...`)
  const keywords = await selectKeywords(COUNT, {
    preferLowCompetition: true,
    focusIntent: ['how-to', 'checklist', 'mistakes'],
  })

  console.log(`✅ Selected keywords:`)
  keywords.forEach((kw, i) => {
    console.log(`   ${i + 1}. ${kw.keyword} (${kw.intent}, difficulty: ${kw.difficulty})`)
  })

  // 2. 各キーワードで記事生成
  for (let i = 0; i < keywords.length; i++) {
    const keyword = keywords[i]
    console.log(`\n\n📝 [${i + 1}/${keywords.length}] Processing: ${keyword.keyword}`)
    console.log(`${'='.repeat(60)}`)

    try {
      // SERP分析
      const serpAnalysis = await analyzeSerpIntent(keyword.keyword)
      console.log(`   Intent: ${serpAnalysis.intent}`)

      // 構成生成
      const outline = await generateOutline(keyword.keyword, serpAnalysis)
      console.log(`   Outline: ${outline.length} sections`)

      // 記事生成
      const article = await generateArticle(keyword, outline, {
        wordCount: 4500 + Math.floor(Math.random() * 1500),
        ctaVariant: Math.random() > 0.5 ? 'opt-heavy' : 'opt-light',
      })
      console.log(`   ✅ Article: ${article.title}`)

      // サムネイル生成
      const thumbnailBuffer = await generateThumbnail(article.title, keyword.keyword)
      let thumbnailRef = null
      if (thumbnailBuffer) {
        thumbnailRef = await uploadImageToSanity(
          thumbnailBuffer,
          `thumbnail-${Date.now()}-${i}.png`,
          article.title
        )
        console.log(`   ✅ Thumbnail uploaded`)
      }

      // 見出し画像生成（最初の2つ）
      const mainHeadings = outline.slice(0, 2).map((s) => s.h2)
      const inlineImages = await generateInlineImages(mainHeadings, keyword.keyword)
      console.log(`   ✅ ${inlineImages.length} inline images`)

      // Sanity投稿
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

      const result = await client.create(postData)
      console.log(`   ✅ Published: ${result._id}`)
      console.log(`   🔗 URL: ${process.env.NEXT_PUBLIC_SITE_URL}/posts/${article.slug}`)

      // レート制限対策
      await new Promise((resolve) => setTimeout(resolve, 2000))
    } catch (error) {
      console.error(`   ❌ Failed to generate article for "${keyword.keyword}":`, error)
    }
  }

  console.log(`\n\n🎉 Batch generation complete! Generated ${keywords.length} articles.\n`)
}

main().catch((error) => {
  console.error('Error:', error)
  process.exit(1)
})
