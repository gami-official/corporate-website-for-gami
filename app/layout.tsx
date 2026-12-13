
import type { ReactNode } from "react"
import type { Metadata, Viewport } from "next"
import { FloatingCta } from "@/components/floating-cta"
import "./globals.css"

const siteUrl = "https://www.gamigami.net"

const siteTitle =
  "大阪の発送代行・EC物流・内職・検品・流通加工｜株式会社GAMI"

const siteDescription =
  "早く返す。早く動く。大阪府守口市の株式会社GAMI。発送代行・EC物流・内職外注・検品・流通加工・セット組み・ギフト発送・倉庫保管・段ボールに対応。約100坪の自社倉庫、1坪からの小ロット保管、365日発送対応。条件が整えば最短当日から作業開始。小ロット・スポット・相見積り歓迎。全国からご相談いただけます。"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#111111",
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s｜株式会社GAMI",
  },

  description: siteDescription,

  applicationName: "株式会社GAMI",

  keywords: [
    "株式会社GAMI",
    "GAMI",
    "大阪 物流会社",
    "守口市 物流会社",

    "大阪 発送代行",
    "大阪 EC物流",
    "小型商品 発送代行",
    "小ロット 発送代行",
    "大量発送 代行",
    "スポット物流",
    "単発 発送代行",
    "急ぎ 発送代行",
    "365日 発送代行",
    "土日祝 発送代行",
    "ネコポス 発送代行",
    "ゆうパケット 発送代行",

    "大阪 内職 外注",
    "大阪 内職 作業代行",
    "大阪 軽作業 外注",
    "大阪 検品代行",
    "大阪 流通加工",
    "大阪 セット組み",
    "大阪 アッセンブリ",
    "大阪 袋詰め 外注",
    "大阪 封入作業",
    "大阪 シール貼り 外注",
    "大阪 ラベル貼り",
    "大阪 タグ付け",
    "小ロット 検品代行",
    "スポット 検品代行",
    "急ぎ 検品 外注",
    "流通加工 見積り",

    "大阪 ギフト梱包",
    "ギフト発送代行",
    "ノベルティ 発送代行",
    "キャンペーン 発送代行",
    "トレーディングカード 発送代行",
    "アニメグッズ 梱包 発送",
    "アパレル 物流代行",
    "化粧品 検品 セット組み",

    "大阪 倉庫保管",
    "守口市 倉庫保管",
    "小ロット 倉庫保管",
    "1坪 倉庫保管",
    "短期保管 大阪",
    "EC 在庫管理",

    "物流費 見直し",
    "物流会社 切り替え",
    "物流 外注 見積り",
    "物流 相見積り",
    "発送代行 見積り",
    "物流会社 作業外注",
    "繁忙期 物流 外注",
    "ダンボール 見積り",
    "段ボール 大阪",
    "梱包資材 見積り",

    "輸入商品 国内保管",
    "海外企業 日本国内物流",
    "国際物流 大阪",
    "輸出入 物流支援",
    "日本国内物流拠点",

    "Japan fulfillment",
    "Japan 3PL",
    "Japan logistics partner",
    "Osaka fulfillment",
    "Japan warehousing",
    "Japan domestic shipping",
    "Japan ecommerce fulfillment",
    "Japan kitting services",
    "Japan gift fulfillment",
    "Japan bulk mailing",
    "Japan product inspection",
    "Japan inventory management",
    "Japan small lot fulfillment",
  ],

  authors: [
    {
      name: "株式会社GAMI",
      url: siteUrl,
    },
  ],

  creator: "株式会社GAMI",
  publisher: "株式会社GAMI",

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },

  openGraph: {
    type: "website",
    locale: "ja_JP",

    alternateLocale: ["en_US"],

    url: `${siteUrl}/`,
    siteName: "株式会社GAMI",

    title: siteTitle,

    description:
      "早く返す。早く動く。大阪の自社倉庫を拠点に、発送代行・EC物流・内職・検品・流通加工に対応。1坪からの保管、365日発送。条件が整えば最短当日から作業開始。小ロット・スポット・相見積り歓迎。",

    images: [
      {
        url: "/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "株式会社GAMI｜発送代行・EC物流・内職・検品・流通加工",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: siteTitle,

    description:
      "早く返す。早く動く。発送代行・EC物流・内職・検品・流通加工なら株式会社GAMI。小ロット・スポット・相見積り歓迎。全国からご相談いただけます。",

    images: ["/ogp.jpg"],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>

      <head>

        {/* EXISTING GOOGLE TAG MANAGER — DO NOT CHANGE */}

        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){
                w[l]=w[l]||[];
                w[l].push({'gtm.start':
                new Date().getTime(),event:'gtm.js'});
                var f=d.getElementsByTagName(s)[0],
                j=d.createElement(s),
                dl=l!='dataLayer'?'&l='+l:'';
                j.async=true;
                j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
                f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-TJWG5GT5');
            `,
          }}
        />

      </head>

      <body className="bg-[#fbfaf7] font-sans text-[#111111] antialiased">

        {/* EXISTING GOOGLE TAG MANAGER NOSCRIPT */}

        <noscript>
          <iframe
            title="Google Tag Manager"
            src="https://www.googletagmanager.com/ns.html?id=GTM-TJWG5GT5"
            height="0"
            width="0"
            style={{
              display: "none",
              visibility: "hidden",
            }}
          />
        </noscript>

        {children}

        {/* MOBILE CONTACT & FREE QUOTE */}

        <FloatingCta />

      </body>

    </html>
  )
}
