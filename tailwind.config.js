/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      // 欧文（OSのUIフォント）と和文を組み合わせたスタック。Webフォントは読み込まない
      // （Layout.astro と public/_headers のCSPの決まり）。
      // 和文は iPhone・Mac → Windows → Android・Linux の順。並びの意図は design-system/MASTER.md の3章
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          '"Hiragino Sans"',
          '"Hiragino Kaku Gothic ProN"',
          '"Yu Gothic UI"',
          '"Noto Sans JP"',
          'Meiryo',
          'sans-serif',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
          '"Segoe UI Symbol"',
          '"Noto Color Emoji"',
        ],
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
