// 最初の画面の「ホームページの見本」（src/components/SitePreview.astro）の中身。
// ビルド時の初期表示と、ブラウザでの書き換えの両方で同じ物を使う

export const DEFAULT_NAME = '見本工務店';
export const MAX_NAME = 20;

export const TRADES = [
  {
    id: 'build',
    label: '工務店',
    sample: '見本工務店',
    copy: ['家の困りごとは、', 'まず見に伺います。'],
    lead: '雨漏り、建て付け、手すり1本から。',
    button: '見積りを頼む',
    links: ['できること', '施工例', '会社案内'],
    items: [
      ['直す', '雨漏り・床・建具'],
      ['広げる', '増築・間取り変更'],
      ['建てる', '新築・離れ'],
    ],
  },
  {
    id: 'food',
    label: '飲食店',
    sample: '見本食堂',
    copy: ['炊きたてと、', '今日の魚。'],
    lead: '昼は定食、夜は一品とお酒。',
    button: '席を予約する',
    links: ['お品書き', '店内', '道順'],
    items: [
      ['昼', '日替わり定食'],
      ['夜', '刺身と煮魚'],
      ['休み', '日曜・祝日'],
    ],
  },
  {
    id: 'salon',
    label: '美容室',
    sample: '美容室みほん',
    copy: ['朝、手ぐしで', '決まる髪に。'],
    lead: '乾かすだけでまとまる長さをご提案します。',
    button: '空き時間を見る',
    links: ['メニュー', '髪型', 'スタッフ'],
    items: [
      ['切る', 'カット・前髪'],
      ['染める', '白髪染め・カラー'],
      ['整える', 'トリートメント'],
    ],
  },
  {
    id: 'office',
    label: '士業',
    sample: '見本事務所',
    copy: ['難しい手続きを、', 'ふだんの言葉で。'],
    lead: '初めてのご相談は、書類がなくても大丈夫です。',
    button: '相談日を決める',
    links: ['取扱業務', '費用', '所員紹介'],
    items: [
      ['相続', '名義変更・遺言'],
      ['会社', '設立・変更'],
      ['許認可', '申請と更新'],
    ],
  },
  {
    id: 'factory',
    label: '製造業',
    sample: '見本製作所',
    copy: ['1個から、', '図面どおりに。'],
    lead: '手描きの図面や、現物からでも作ります。',
    button: '図面を送る',
    links: ['加工内容', '設備', '採用'],
    items: [
      ['削る', '旋盤・フライス'],
      ['曲げる', '板金・溶接'],
      ['測る', '検査成績書つき'],
    ],
  },
] as const;

/** 看板の幅に収まる文字の大きさ。英数字は和文の約0.6字ぶんで数える */
export function fitSize(name: string, width: number, max: number): number {
  const units = [...name].reduce((n, c) => n + (/[\x20-\x7e]/.test(c) ? 0.62 : 1), 0);
  return Math.min(max, Math.floor((width / Math.max(units, 1)) * 10) / 10);
}
