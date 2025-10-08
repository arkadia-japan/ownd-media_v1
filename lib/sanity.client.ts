import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

// Load environment variables if not already loaded
if (!process.env.SANITY_PROJECT_ID) {
  require('dotenv').config({ path: '.env.local' })
}

export const client = createClient({
  projectId: process.env.SANITY_PROJECT_ID || '69rzyvmm',
  dataset: process.env.SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  useCdn: process.env.NODE_ENV === 'production',
  token: process.env.SANITY_API_TOKEN,
})

const builder = imageUrlBuilder(client)

export function urlForImage(source: any) {
  return builder.image(source)
}
