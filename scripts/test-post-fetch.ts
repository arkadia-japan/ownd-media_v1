#!/usr/bin/env tsx

import 'dotenv/config'
import { getPost } from '../lib/sanity.queries'

async function main() {
  const testSlugs = [
    'いい人止まり-克服の落とし穴-誠実な男性が陥るパターン',
    decodeURIComponent('%E3%81%84%E3%81%84%E4%BA%BA%E6%AD%A2%E3%81%BE%E3%82%8A-%E5%85%8B%E6%9C%8D%E3%81%AE%E8%90%BD%E3%81%A8%E3%81%97%E7%A9%B4-%E8%AA%A0%E5%AE%9F%E3%81%AA%E7%94%B7%E6%80%A7%E3%81%8C%E9%99%A5%E3%82%8B%E3%83%91%E3%82%BF%E3%83%BC%E3%83%B3')
  ]

  for (const slug of testSlugs) {
    console.log(`\nTesting slug: "${slug}"`)
    try {
      const post = await getPost(slug)
      if (post) {
        console.log(`✅ Found: ${post.title}`)
      } else {
        console.log(`❌ Not found`)
      }
    } catch (error) {
      console.error(`❌ Error:`, error)
    }
  }
}

main()
