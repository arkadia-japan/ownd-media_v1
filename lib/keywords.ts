/**
 * キーワードリサーチモジュール
 * SEO需要×競合難易度を分析してターゲットキーワードを選定
 */

export interface KeywordData {
  keyword: string
  searchVolume: 'high' | 'medium' | 'low'
  difficulty: 'high' | 'medium' | 'low'
  intent: 'how-to' | 'checklist' | 'case' | 'mistakes' | 'informational'
  relatedKeywords: string[]
}

// 初期キーワード候補群
const INITIAL_KEYWORDS = [
  '彼女の作り方',
  'いい人止まり 克服',
  'マッチングアプリ',
  'デート 誘い方',
  '初デート',
  '2回目デート',
  'デート 会話',
  '恋愛 自信がない',
  '彼女いない歴年齢',
  'モテる男 外見',
  '30代 婚活',
  '彼女の作り方 ステップ',
  'いい人止まり 克服 具体例',
  '初デート 会話 沈黙',
  '2回目デート うまくいかない 理由',
  'マッチングアプリ プロフ 写真 誠実',
  '30代 婚活 彼女いない歴',
  'デート 誘い方 断られない',
  '恋愛 自信がない 内向型',
]

/**
 * キーワード選定（シンプル版）
 * 本番環境ではSerpAPI等の外部APIを使用
 */
export async function selectKeywords(
  count: number = 5,
  options: {
    preferLowCompetition?: boolean
    focusIntent?: KeywordData['intent'][]
  } = {}
): Promise<KeywordData[]> {
  const { preferLowCompetition = true, focusIntent = [] } = options

  // シミュレーション: 実際のAPI呼び出しの代わりにランダムで選定
  const keywords: KeywordData[] = INITIAL_KEYWORDS.map((kw) => {
    const difficultyOptions: KeywordData['difficulty'][] = ['low', 'medium', 'high']
    const intentOptions: KeywordData['intent'][] = [
      'how-to',
      'checklist',
      'case',
      'mistakes',
      'informational',
    ]
    const volumeOptions: KeywordData['searchVolume'][] = ['low', 'medium', 'high']

    return {
      keyword: kw,
      searchVolume: volumeOptions[Math.floor(Math.random() * volumeOptions.length)],
      difficulty: difficultyOptions[Math.floor(Math.random() * difficultyOptions.length)],
      intent: intentOptions[Math.floor(Math.random() * intentOptions.length)],
      relatedKeywords: generateRelatedKeywords(kw),
    }
  })

  // フィルタリング
  let filtered = keywords

  if (preferLowCompetition) {
    filtered = filtered.filter((k) => k.difficulty === 'low' || k.difficulty === 'medium')
  }

  if (focusIntent.length > 0) {
    filtered = filtered.filter((k) => focusIntent.includes(k.intent))
  }

  // ランダムに選定
  const shuffled = filtered.sort(() => 0.5 - Math.random())
  return shuffled.slice(0, count)
}

/**
 * 関連キーワード生成
 */
function generateRelatedKeywords(baseKeyword: string): string[] {
  const suffixes = [
    '方法',
    'コツ',
    'ステップ',
    '具体例',
    'やり方',
    'ポイント',
    '注意点',
    '失敗',
    '成功',
  ]

  return suffixes.slice(0, 3).map((suffix) => `${baseKeyword} ${suffix}`)
}

/**
 * SERP意図分析（シミュレーション）
 */
export async function analyzeSerpIntent(keyword: string): Promise<{
  intent: KeywordData['intent']
  topHeadings: string[]
  gaps: string[]
}> {
  // 実際の実装ではSerpAPIで上位10件のタイトル・見出しを取得
  const intents: KeywordData['intent'][] = ['how-to', 'checklist', 'case', 'mistakes']
  const intent = intents[Math.floor(Math.random() * intents.length)]

  const headings =
    intent === 'how-to'
      ? [
          `${keyword}の基本ステップ`,
          `${keyword}のコツと注意点`,
          `${keyword}で失敗しないために`,
        ]
      : intent === 'checklist'
      ? [`${keyword}チェックリスト`, `${keyword}で確認すべきポイント`]
      : intent === 'case'
      ? [`${keyword}の成功事例`, `${keyword}の失敗事例`]
      : [`${keyword}でよくある間違い`, `${keyword}の落とし穴`]

  const gaps = [
    '誠実な男性向けの具体例が少ない',
    '内向型・真面目な人向けの視点が弱い',
    '心理学・行動科学の裏付けが不足',
  ]

  return { intent, topHeadings: headings, gaps }
}

/**
 * 記事構成案を生成
 */
export async function generateOutline(
  keyword: string,
  serpAnalysis: Awaited<ReturnType<typeof analyzeSerpIntent>>
): Promise<{ h2: string; h3: string[] }[]> {
  const { intent, topHeadings } = serpAnalysis

  // 基本構成
  const outline: { h2: string; h3: string[] }[] = [
    {
      h2: `なぜ「${keyword}」で悩むのか（構造）`,
      h3: ['他人軸と陽キャ設計のミスマッチ', '誠実な男性が陥りがちな思考パターン'],
    },
  ]

  if (intent === 'how-to') {
    outline.push({
      h2: `${keyword}の3つの土台`,
      h3: ['自分軸を確立する', '外見・出会い・会話を統合する', '環境を味方につける'],
    })
    outline.push({
      h2: `今週からできる具体的ステップ`,
      h3: ['5分でできる最小行動', '1週間で変化を実感する習慣', '継続のコツ'],
    })
  } else if (intent === 'checklist') {
    outline.push({
      h2: `${keyword}のチェックリスト`,
      h3: ['外見の基本チェック', '会話・コミュニケーションチェック', '出会いの設計チェック'],
    })
  } else if (intent === 'mistakes') {
    outline.push({
      h2: `${keyword}でよくある3つの間違い`,
      h3: ['間違い1: テクニック偏重', '間違い2: 他人軸での行動', '間違い3: 環境無視'],
    })
  }

  outline.push({
    h2: '心理学の支えを1つだけ',
    h3: [],
  })

  outline.push({
    h2: 'まとめ：今日から始める3つのアクション',
    h3: [],
  })

  return outline
}
