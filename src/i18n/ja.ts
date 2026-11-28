import type { Dictionary } from './es'

export const ja: Dictionary = {
  meta: {
    title: 'Oscar Estrada — フルスタック開発者',
    description: 'Oscar David Estrada — フルスタック開発者。Python、FastAPI、Django、React、TypeScript。',
  },
  nav: {
    projects: 'プロジェクト',
    experience: '経歴',
    about: '自己紹介',
    contact: '連絡先',
    cv: '履歴書 ↓',
    home: 'Oscar Estrada、ホーム',
    label: 'メイン',
    language: '言語',
  },
  hero: {
    role: 'フルスタック開発者',
    intro: '実際の業務で使われるソフトウェアを作っています。産業設備の保守プラットフォーム、CRM、AI ツールなど。',
    hint: 'あなたのカーソルにも重力があります',
    canvas: '重力で曲がった降着円盤をもつブラックホール',
  },
  projects: {
    title: '主な制作物',
    eyebrow: '01 — プロジェクト',
    private: '非公開',
    items: {
      mmaintenance: '産業設備の保守管理システム。Celco S.A.S で本番稼働中。',
      naturalsql: 'SQL スキーマをコンテキストに変換し、LLM が正確な SQL を書けるようにする RAG。',
      nolimitai: 'ラウンドロビン負荷分散とプロバイダ間のフェイルオーバーを備えた LLM ルーター。',
      estructuras: '産業用溶接会社のための Web サイト。実際のクライアント案件。',
      explorapulmones: 'インタラクティブな 3D モデルとミニゲームで学ぶ肺の解剖学。',
      turifa: '抽選会を作成・管理・参加できるプラットフォーム。',
    },
  },
  experience: {
    title: '経歴',
    eyebrow: '02 — キャリア',
    remote: 'リモート',
    items: {
      rgHolding: {
        role: 'フルスタック開発者',
        period: '2026年3月 — 現在',
        summary:
          'ドロップシッピング EC 企業向け CRM の開発。要件定義と PRD 作成、FastAPI のバックエンドと Preact のフロントエンドをモジュラーアーキテクチャで構築し、TDD・DDD・KISS を実践。',
      },
      estructuras: {
        role: 'フリーランス開発者',
        period: '2026年',
        summary: '溶接・鉄骨構造物の会社のために本番公開した Web サイト。',
      },
      siesa: {
        role: 'ジュニア開発者・インターン',
        period: '2025年9月 — 2026年2月',
        summary: 'アクセス制御付きの社内 IT テンプレート基盤を開発。本番環境の障害対応と Freshdesk でのユーザーサポートも担当。',
      },
      celco: {
        role: 'フルスタック開発者 / DevOps',
        period: '2025年1月 — 2025年8月',
        summary:
          'MMaintenance を設計・導入し、手作業の文書作成時間を 80% 削減。現場技術者向けに、オフライン対応・電子署名・PDF レポートを備えたモバイルアプリも開発。',
      },
    },
  },
  about: {
    eyebrow: '03 — 自己紹介',
    lead: 'Python、FastAPI、Django、React、TypeScript の経験を持つフルスタック開発者です。現場の業務課題を解決するソフトウェアに関心があります。',
    body: 'Universidad del Valle でソフトウェア開発テクノロジスト課程を修了。コード以外では天文学が好きです。',
    stack: { backend: 'バックエンド', frontend: 'フロントエンド', data: 'データと AI', infra: 'インフラ' },
  },
  contact: {
    eyebrow: '04 — 連絡先',
    title: '話しましょう。',
    downloadCv: '履歴書をダウンロード ↓',
  },
  footer: {
    made: 'React と少しの一般相対性理論で制作',
  },
  notFound: {
    eyebrow: 'エラー 404',
    title: 'このページは事象の地平面を越えてしまいました。',
    back: '← ホームに戻る',
  },
}
