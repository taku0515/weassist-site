// お知らせ（news）をMarkdownで管理するContent Collections定義
// 記事は src/content/news/*.md に置く。ファイル名がURLになる（ASCIIのみ）
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.string().optional(),
    // 検索結果とSNSに出る説明文。未指定ならタイトルから機械的に組み立てる
    summary: z.string().optional(),
    // trueにするとビルドから除外される（下書き）
    draft: z.boolean().default(false),
  }),
});

// 実績（works）。記事は src/content/works/*.md に置く
const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // 一覧カードに表示する1〜2文
    category: z.string(), // 例: 自社プロダクト / 社内システム / 自動化基盤
    tech: z.array(z.string()), // 技術タグ
    date: z.coerce.date(), // 並び順用（新しい順）
    accent: z.enum(['blue', 'purple', 'emerald', 'cyan', 'amber', 'rose']).default('blue'), // カードの色
    // 実物スクリーンショット（public/works/ 配下、機密はダミー化済みのもののみ）。
    // この値は imageSize.ts がそのままファイルパスに使うため、public/ の外へ出られないよう
    // ここで形を縛る（先頭スラッシュ必須・空セグメント不可・".." を含まない）。診断 [L-9]
    image: z
      .string()
      .regex(/^\/(?:[\w\-.]+\/)*[\w\-.]+$/, 'public/ 配下の絶対パスで指定してください（例: /works/foo.webp）')
      .refine((s) => !s.split('/').includes('..'), '".." は使えません')
      .optional(),
    featured: z.boolean().default(false), // トップページに掲載するか
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, works };
