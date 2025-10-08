import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSetting',
  title: 'サイト設定',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'サイトタイトル',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'サイト説明',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'siteUrl',
      title: 'サイトURL',
      type: 'url',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'newsletterUrl',
      title: 'メルマガLP URL',
      type: 'url',
    }),
    defineField({
      name: 'ogImage',
      title: 'デフォルトOG画像',
      type: 'image',
      description: 'SNSシェア用のデフォルト画像',
    }),
    defineField({
      name: 'twitterHandle',
      title: 'Twitter ハンドル',
      type: 'string',
      description: '@なしで入力',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube URL',
      type: 'url',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Instagram URL',
      type: 'url',
    }),
  ],
})
