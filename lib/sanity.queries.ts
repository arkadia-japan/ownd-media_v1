import { client } from './sanity.client'

// 記事一覧取得
export async function getPosts(limit = 100) {
  return client.fetch(
    `*[_type == "post" && status == "published"] | order(publishedAt desc) [0...$limit] {
      _id,
      title,
      slug,
      excerpt,
      thumbnail,
      tags,
      readingMinutes,
      publishedAt,
      "topics": topics[]->{ _id, title, slug },
      "author": author->{ name, slug, image }
    }`,
    { limit }
  )
}

// 記事詳細取得
export async function getPost(slug: string) {
  return client.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
      _id,
      title,
      slug,
      excerpt,
      body,
      thumbnail,
      inlineImages,
      tags,
      keywordPrimary,
      keywordSecondary,
      readingMinutes,
      ctaVariant,
      publishedAt,
      metaTitle,
      metaDescription,
      ogImage,
      "topics": topics[]->{ _id, title, slug },
      "author": author->{ name, slug, image, bio }
    }`,
    { slug }
  )
}

// スラッグ一覧取得（SSG用）
export async function getPostSlugs() {
  return client.fetch(
    `*[_type == "post" && status == "published"]{ "slug": slug.current }`
  )
}

// 関連記事取得
export async function getRelatedPosts(currentPostId: string, topics: string[], limit = 3) {
  return client.fetch(
    `*[_type == "post"
      && status == "published"
      && _id != $currentPostId
      && count((topics[]._ref)[@ in $topics]) > 0
    ] | order(publishedAt desc) [0...$limit] {
      _id,
      title,
      slug,
      excerpt,
      thumbnail,
      readingMinutes,
      publishedAt
    }`,
    { currentPostId, topics, limit }
  )
}

// サイト設定取得
export async function getSiteSettings() {
  return client.fetch(`*[_type == "siteSetting"][0]`)
}

// トピック一覧取得
export async function getTopics() {
  return client.fetch(
    `*[_type == "topic"] | order(title asc) {
      _id,
      title,
      slug,
      description
    }`
  )
}
