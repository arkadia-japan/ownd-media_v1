#!/usr/bin/env tsx

import 'dotenv/config'
import { getPostSlugs } from '../lib/sanity.queries'

async function main() {
  console.log('Testing getPostSlugs()...\n')

  try {
    const slugs = await getPostSlugs()
    console.log(`✅ Found ${slugs.length} slugs:\n`)

    slugs.forEach((item: any, index: number) => {
      console.log(`${index + 1}. Raw:`, JSON.stringify(item))
      console.log(`   Slug value:`, item.slug)
      console.log(`   generateStaticParams output:`, { slug: item.slug })
      console.log('')
    })
  } catch (error) {
    console.error('❌ Error:', error)
  }
}

main()
