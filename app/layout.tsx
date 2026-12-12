
import type { ReactNode } from "react"
import type { Metadata, Viewport } from "next"
import "./globals.css"

const siteUrl = "https://www.gamigami.net"

const siteTitle =
  "大阪の内職・検品・流通加工・発送代行・倉庫保管｜株式会社GAMI"

const siteDescription =
  "大阪府守口市の株式会社GAMI。内職外注・検品代行・流通加工・セット組み・袋詰め・ギフト梱包・商品写真撮影・EC発送代行・国際物流に対応。約100坪の自社倉庫、1坪からの小ロット保管、365日発送対応。スポット・継続・小型商品の大量案件もご相談ください。"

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
    "大阪 ギフト梱包",
    "ギフト発送代行",
    "ノベルティ 発送代行",
    "キャンペーン 発送代行",
    "トレーディングカード 発送代行",
    "アニメグッズ 梱包 発送",
    "アパレル 物流代行",
    "化粧品 検品 セット組み",
    "商品写真撮影 大阪",
    "EC 商品撮影",
    "大阪 発送代行",
    "大阪 EC物流",
    "小型商品 発送代行",
    "小ロット 発送代行",
    "大量発送 代行",
    "スポット物流",
    "365日 発送代行",
    "土日祝 発送代行",
    "ネコポス 発送代行",
    "ゆうパケット 発送代行",
    "大阪 倉庫保管",
    "守口市 倉庫保管",
    "小ロット 倉庫保管",
    "1坪 倉庫保管",
    "短期保管 大阪",
    "EC 在庫管理",
    "輸入商品 国内保管",
    "海外企業 日本国内物流",
    "国際物流 大阪",
    "輸出入 物流支援",
    "日本国内物流拠点",
    "物流費 見直し",
    "教材発送代行",
    "ダンボール 見積り",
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
    "Japan product photography",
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
      "小さな商品に、強い物流。大阪の自社倉庫を拠点に、内職・検品・流通加工・セット組み・ギフト発送・商品撮影・保管・EC物流まで。1坪からの保管、365日発送対応。スポット・大量案件も歓迎します。",

    images: [
      {
        url: "/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "株式会社GAMI｜大阪の内職・検品・流通加工・発送代行・倉庫保管",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: siteTitle,

    description:
      "大阪の内職・検品・流通加工・ギフト発送・商品撮影・EC物流・倉庫保管。小型商品の物流なら株式会社GAMI。スポット・継続案件歓迎。",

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

      </body>

    </html>
  )
}
