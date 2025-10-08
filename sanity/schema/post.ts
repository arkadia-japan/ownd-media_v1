import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'post',
  title: '記事',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'タイトル',
      type: 'string',
      validation: (Rule) => Rule.required().max(60),
    }),
    defineField({
      name: 'slug',
      title: 'スラッグ',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'リード文（要約）',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().min(120).max(160),
    }),
    defineField({
      name: 'body',
      title: '本文',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            { title: 'Normal', value: 'normal' },
            { title: 'H2', value: 'h2' },
            { title: 'H3', value: 'h3' },
            { title: 'Quote', value: 'blockquote' },
          ],
          marks: {
            decorators: [
              { title: 'Strong', value: 'strong' },
              { title: 'Emphasis', value: 'em' },
            ],
          },
        },
        {
          type: 'image',
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'caption',
              type: 'string',
              title: 'Caption',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'topics',
      title: 'トピック',
      type: 'array',
      of: [{ type: 'reference', to: { type: 'topic' } }],
    }),
    defineField({
      name: 'tags',
      title: 'タグ',
      type: 'array',
      of: [{ type: 'string' }],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'keywordPrimary',
      title: '主要キーワード',
      type: 'string',
      description: 'SEO用の主要キーワード（1つ）',
    }),
    defineField({
      name: 'keywordSecondary',
      title: '補助キーワード',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'SEO用の補助キーワード',
    }),
    defineField({
      name: 'thumbnail',
      title: 'サムネイル画像',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt text',
          validation: (Rule) => Rule.required(),
        },
      ],
    }),
    defineField({
      name: 'inlineImages',
      title: '見出し直下画像',
      type: 'array',
      of: [
        {
          type: 'image',
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alt text',
              validation: (Rule) => Rule.required(),
            },
            {
              name: 'sectionTitle',
              type: 'string',
              title: 'セクションタイトル',
            },
          ],
        },
      ],
    }),
    defineField({
      name: 'readingMinutes',
      title: '読了時間（分）',
      type: 'number',
      description: '推定読了時間',
    }),
    defineField({
      name: 'ctaVariant',
      title: 'CTA バリエーション',
      type: 'string',
      options: {
        list: [
          { title: 'ぶっ刺し型（強）', value: 'opt-heavy' },
          { title: '網羅型（安心）', value: 'opt-light' },
        ],
      },
      initialValue: 'opt-heavy',
    }),
    defineField({
      name: 'author',
      title: '著者',
      type: 'reference',
      to: { type: 'author' },
    }),
    defineField({
      name: 'status',
      title: 'ステータス',
      type: 'string',
      options: {
        list: [
          { title: '下書き', value: 'draft' },
          { title: '公開', value: 'published' },
        ],
      },
      initialValue: 'draft',
    }),
    defineField({
      name: 'publishedAt',
      title: '公開日時',
      type: 'datetime',
    }),
    defineField({
      name: 'metaTitle',
      title: 'メタタイトル',
      type: 'string',
      description: 'SEO用のタイトル（32文字前後）',
      validation: (Rule) => Rule.max(60),
    }),
    defineField({
      name: 'metaDescription',
      title: 'メタディスクリプション',
      type: 'text',
      rows: 3,
      description: 'SEO用の説明文（120-160文字）',
      validation: (Rule) => Rule.min(120).max(160),
    }),
    defineField({
      name: 'ogImage',
      title: 'OG画像',
      type: 'image',
      description: 'SNSシェア用の画像（未設定時はサムネイルを使用）',
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Alt text',
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'thumbnail',
    },
    prepare(selection) {
      const { author } = selection
      return { ...selection, subtitle: author && `by ${author}` }
    },
  },
})
