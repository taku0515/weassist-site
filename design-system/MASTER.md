# weassist.jp 画面の決まり（MASTER）

サイト全体の画面の正本。ページを新しく作る・作り直すときは、まずこのファイルを読み、
ページ固有の決まりがあれば `design-system/pages/<ページ名>.md` を読む（そちらが優先）。

> このリポジトリは公開されている。ここには画面の決まりだけを書き、
> 社内の経緯・お客様の情報・内部のパスは書かない。

## 1. 型と方針

| 項目 | 決まり |
|---|---|
| 型 | 縦長の LP（価格つき）＋ 最後にフォーム。価格の段は「入口 → 有償の入口 → 月額 → 枝」の階段で見せる |
| スタイル | Trust & Authority（信頼と根拠）を、サイト共通のダーク紺の上で表現する。出典・実数・「しないこと」を必ず見せる |
| トーン | 中小企業の社長に向けた、現場の言葉。誇張しない。数値は実数か出典つきだけ |
| やらないこと | 絵文字のアイコン、紫やピンクの「AIっぽい」グラデーション、根拠のない数字、検索順位や「止まらないこと」の保証 |

## 2. 色（Tailwind の既存クラスで使う。独自の色は足さない）

| 役割 | クラス | 値 |
|---|---|---|
| 背景（交互） | `bg-slate-900` / `bg-slate-950` | #0F172A / #020617 |
| カード | `bg-slate-900/70`・`bg-slate-950/60` ＋ `border-slate-700/60` | |
| 強調カード（おすすめ） | `bg-slate-950/80 border-cyan-500/50 shadow-2xl shadow-cyan-950/40` | |
| 見出しの文字 | `text-white` | |
| 本文 | `text-slate-300`（主）・`text-slate-400`（従） | slate-400 は slate-900 上で約 6.9:1 |
| 強調色（線・ラベル） | `text-cyan-400`・`text-cyan-300` | |
| 主ボタン・強調語 | `from-blue-600 to-cyan-500`（ボタン）・`from-blue-400 to-cyan-300`（文字） | |
| 注意 | `text-red-300` + `border-red-500/40`（フォームの誤り） | |

- 文字に `text-slate-500` 以下の暗さは使わない（暗い背景で 4.5:1 を割る）
- 色だけで意味を伝えない（信号の印には必ず文字を添える）

## 3. 文字

- **欧文と和文を組み合わせたスタック**を `tailwind.config.js` の `fontFamily.sans` に置く
  - 欧文: OS の UI フォント（`system-ui` → Windows は Segoe UI 系、iPhone は SF Pro）
  - 和文: `Hiragino Sans`（iPhone・Mac）→ `Yu Gothic UI`（Windows）→ `Noto Sans JP`（Android・Linux）→ `Meiryo`
- **Web フォントは読み込まない**（`Layout.astro` と `public/_headers` の CSP の決まり。表示を遅らせるだけで見た目が変わらなかった実測がある）。Noto Sans JP を Web フォントで配るときは、`_headers` の CSP に fonts.googleapis.com / fonts.gstatic.com を戻すこと
- 本文の行間 `leading-relaxed`（1.625）〜`leading-loose`。段落は `max-w-3xl` までに収める
- 英字の小見出し（Eyebrow）は `font-mono text-cyan-400 tracking-widest`。巨大な透かし文字は `.watermark`（`global.css`）
- 値段は `font-black`。単位（月・円・税別）は値段と同じ行に置き、読み違いを防ぐ

## 4. 部品の型

| 部品 | 型 |
|---|---|
| セクション | `section.relative.py-20.md:py-28.overflow-hidden` ＋ グリッド模様（`/grid-pattern.svg` opacity 0.07）＋ `.watermark` ＋ `container mx-auto px-6 max-w-5xl`（価格は `max-w-6xl`） |
| 見出し | Eyebrow（英字）→ `h2.text-3xl.md:text-4xl.font-black.text-white` → 補足 `text-slate-400 font-bold` |
| カード | `rounded-xl border p-6〜8`。価格カードは `rounded-2xl p-8 flex flex-col`、項目は `✓`（文字）＋ `text-sm` |
| おすすめ | カード上端の中央に丸いラベル（`-top-3.5 left-1/2 -translate-x-1/2`） |
| 主ボタン | `rounded-full` ＋ 青→シアン。`focus-visible:ring-2 ring-cyan-300` を付ける。浮き上がりは `md:hover:` だけ |
| 副ボタン | `border border-slate-600 rounded-full` |
| 流れ図 | `ol` の中で各段を `li.contents[role=listitem]` ＋ 矢印の `span[aria-hidden]`。スマホは縦、`md:` から横（`display: contents` は Safari でリストの意味が落ちることがあるので role を付ける） |
| よくある質問 | `details/summary`（`cursor-pointer`）。同じ配列から FAQPage の JSON-LD も作る（`toJsonLd` で `<` を逃がす） |
| フォーム | `/api/contact` へ POST。`form_source` と `_subject` の隠し項目でページを見分ける。項目は 会社名・お名前・メール・自由記入 の4つまで（`functions/api/contact.js` の許可リストと揃える）。送信ボタンの直前に `FormSpamGuard` と `FormPrivacyNote` |
| アイコン | `src/components/MiniIcon.astro` の自作線画（48×48・青→シアン・線幅3）。汎用アイコン集や絵文字は使わない |
| 外部リンクの印 | `src/components/ExternalMark.astro`（線画の右上向き矢印）。文字の「↗」は iPhone の Safari で絵文字として描かれるので使わない |

## 5. 動きと重さ（iPhone の Safari が基準）

- `filter: blur` の大きな円・`backdrop-filter` は**スマホで使わない**（`hidden md:block` か `md:` 接頭辞）。スマホの雰囲気は `radial-gradient` で出す
- `translateZ(0)` でのレイヤー化はしない（メモリが増えて逆効果）
- 浮き上がり・拡大などの hover 演出は `md:` 以上だけ。色の変化は 150〜300ms
- 点滅・脈動（`animate-ping` など）は `motion-reduce:animate-none` を付ける
- 画像は WebP・`width`/`height` を書く・画面外は `loading="lazy"`

## 6. 画面の幅と確かめ方

- 確かめる幅: **360・768・1024・1440px**。どの幅でも横スクロール 0、はみ出し・重なり 0
- 表はスマホで横スクロールにしない（行をカードに組み替える。`homepage.astro` の `.cost-table`）
- 固定ヘッダー（80px）に内容が隠れない（`main.pt-20`・`html { scroll-padding-top: 5rem }`）
- 撮影は Playwright（Chromium と WebKit）。WebKit で「描画中の filter 要素 0 件」も見る

## 7. 文の決まり

- 料金は**すべて税別**と書く（サイト共通）
- 月額は「1か月ごとの更新・長期の縛りなし（1か月前のご連絡で解約）」と書く
- 「しないこと」「保証しないこと」を、できることと同じ大きさで並べる
- 結果を約束しない書き方にする（例: 「止まったら気づいてご連絡する」はよいが「その日のうちに直す」とは書かない）
- 日付で古くなる言葉（「年明け」「今朝」など）を例文やボタンに入れない
- 出典は本文の近くに、媒体名と年月を書く
- 過去の日付のお知らせ（`src/content/news/`）は書き換えない

## 8. 仕上げの点検（Pre-Delivery Checklist）

- [ ] 絵文字をアイコンに使っていない（自作 SVG か文字の `✓`・`✕`）
- [ ] 押せる物すべてにポインター・hover の手応え・キーボードの focus の輪がある
- [ ] hover で配置がずれない（スマホでは浮き上がりなし）
- [ ] 文字のコントラスト 4.5:1 以上（slate-400 より暗い文字を使っていない）
- [ ] 360・768・1024・1440px で横スクロール・はみ出し・重なりが無い
- [ ] 固定ヘッダーの下に内容が隠れない
- [ ] 画像に alt、フォームの入力に label がある
- [ ] 色だけで意味を伝えていない
- [ ] `prefers-reduced-motion` で点滅が止まる
- [ ] スマホで blur・backdrop-filter が描画されていない
