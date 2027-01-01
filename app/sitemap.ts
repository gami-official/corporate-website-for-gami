import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.gamigami.net"

  const languageAlternates = {
    ja: `${baseUrl}/`,
    en: `${baseUrl}/international`,
    "x-default": `${baseUrl}/`,
  }

  return [
    // トップページ
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: {
        languages: languageAlternates,
      },
    },

    // 発送代行・EC物流
    {
      url: `${baseUrl}/logistics`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // 内職・検品・流通加工
    {
      url: `${baseUrl}/naishoku`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // リバースロジスティクス・返品・回収物流
    {
      url: `${baseUrl}/reverse-logistics`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // 着払いロジスティクス
    {
      url: `${baseUrl}/collect-logistics`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // ギフト発送・セット組み
    {
      url: `${baseUrl}/gift`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // クリエイター・グッズ発送代行
    {
      url: `${baseUrl}/creator`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // 段ボール・梱包資材
    {
      url: `${baseUrl}/danbo`,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // 国際物流・海外企業向け英語ページ
    {
      url: `${baseUrl}/international`,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: {
        languages: languageAlternates,
      },
    },

    // 会社概要・物流お問い合わせ
    {
      url: `${baseUrl}/company`,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // 海外企業向けお問い合わせ
    {
      url: `${baseUrl}/international/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ]
}
