#!/usr/bin/env tsx

import 'dotenv/config'
import { getPosts } from '../lib/sanity.queries'

async function main() {
  console.log('Testing Sanity connection...\n')

  try {
    const posts = await getPosts(10)
    console.log(`✅ Successfully connected to Sanity`)
    console.log(`Found ${posts.length} published posts:\n`)

    if (posts.length === 0) {
      console.log('⚠️  No published posts found in Sanity.')
      console.log('Run: npm run generate:one "いい人止まり 克服" to create a post')
    } else {
      posts.forEach((post: any, index: number) => {
        console.log(`${index + 1}. ${post.title}`)
        console.log(`   Slug: ${post.slug?.current || 'N/A'}`)
        console.log(`   URL: /posts/${post.slug?.current || 'N/A'}`)
        console.log('')
      })
    }
  } catch (error) {
    console.error('❌ Failed to connect to Sanity:')
    console.error(error)
  }
}

main()
