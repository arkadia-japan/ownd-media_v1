/**
 * 画像生成モジュール
 * OpenAI DALL-E等を使用してサムネイル・見出し下画像を生成
 */

import OpenAI from 'openai'
import fs from 'fs'
import path from 'path'
import { client } from './sanity.client'

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null

interface ImageGenerationOptions {
  prompt: string
  style?: 'clean' | 'hopeful' | 'professional'
  aspectRatio?: '16:9' | '1:1'
}

/**
 * 画像生成（メイン関数）
 */
export async function generateImage(options: ImageGenerationOptions): Promise<Buffer | null> {
  const { prompt, style = 'clean', aspectRatio = '16:9' } = options

  if (!openai) {
    console.warn('OpenAI API key not found. Returning placeholder.')
    return null
  }

  try {
    // スタイル適用したプロンプト
    const enhancedPrompt = enhancePrompt(prompt, style)

    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: enhancedPrompt,
      size: aspectRatio === '16:9' ? '1792x1024' : '1024x1024',
      quality: 'standard',
      n: 1,
    })

    const imageUrl = response.data[0]?.url
    if (!imageUrl) {
      throw new Error('No image URL returned')
    }

    // 画像をダウンロード
    const imageResponse = await fetch(imageUrl)
    const arrayBuffer = await imageResponse.arrayBuffer()
    return Buffer.from(arrayBuffer)
  } catch (error) {
    console.error('Image generation failed:', error)
    return null
  }
}

/**
 * プロンプト強化（スタイル適用）
 */
function enhancePrompt(basePrompt: string, style: 'clean' | 'hopeful' | 'professional'): string {
  const styleModifiers = {
    clean: 'clean, bright, minimalist design with soft colors, professional photography style',
    hopeful: 'hopeful, warm atmosphere, bright lighting, inspiring mood, positive energy',
    professional: 'professional, modern, sophisticated, high-quality photography',
  }

  const themeGuideline =
    'sincere and genuine atmosphere, avoid overly flashy or aggressive imagery, Japanese aesthetic, approachable and trustworthy feel'

  return `${basePrompt}, ${styleModifiers[style]}, ${themeGuideline}`
}

/**
 * サムネイル画像生成
 */
export async function generateThumbnail(articleTitle: string, keyword: string): Promise<Buffer | null> {
  const prompt = `A high-quality, conceptual image representing "${keyword}" for a relationship advice article titled "${articleTitle}". Show a sincere, genuine Japanese man in his 20s-30s, expressing confidence and authenticity. The scene should convey hope, personal growth, and meaningful connection.`

  return generateImage({
    prompt,
    style: 'hopeful',
    aspectRatio: '16:9',
  })
}

/**
 * 見出し下画像生成
 */
export async function generateInlineImage(heading: string, context: string): Promise<Buffer | null> {
  const prompt = `A conceptual illustration for the section "${heading}" in a relationship advice article about "${context}". Visual metaphor representing personal growth, self-confidence, and authentic connection. Professional, clean design with warm tones.`

  return generateImage({
    prompt,
    style: 'clean',
    aspectRatio: '16:9',
  })
}

/**
 * Sanityに画像をアップロード
 */
export async function uploadImageToSanity(
  imageBuffer: Buffer,
  filename: string,
  altText: string
): Promise<any> {
  try {
    const asset = await client.assets.upload('image', imageBuffer, {
      filename,
      contentType: 'image/png',
    })

    return {
      _type: 'image',
      asset: {
        _type: 'reference',
        _ref: asset._id,
      },
      alt: altText,
    }
  } catch (error) {
    console.error('Failed to upload image to Sanity:', error)
    return null
  }
}

/**
 * 複数の見出し用画像を一括生成
 */
export async function generateInlineImages(
  headings: string[],
  articleContext: string
): Promise<Array<{ heading: string; imageRef: any }>> {
  const images: Array<{ heading: string; imageRef: any }> = []

  for (const heading of headings) {
    const imageBuffer = await generateInlineImage(heading, articleContext)
    if (imageBuffer) {
      const imageRef = await uploadImageToSanity(
        imageBuffer,
        `inline-${Date.now()}-${heading.substring(0, 20)}.png`,
        `Illustration for ${heading}`
      )
      if (imageRef) {
        images.push({ heading, imageRef })
      }
    }
  }

  return images
}

/**
 * プレースホルダー画像生成（API未設定時）
 */
export function generatePlaceholderImage(text: string): string {
  // Simple placeholder URL (can be replaced with actual placeholder service)
  return `https://placehold.co/1200x630/0ea5e9/white?text=${encodeURIComponent(text)}`
}
