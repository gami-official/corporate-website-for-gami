
import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "株式会社GAMI｜物流・内職・発送代行",
    short_name: "GAMI",

    description:
      "大阪府守口市の株式会社GAMI。内職・検品・流通加工・セット組み・ギフト梱包・商品写真撮影・倉庫保管・発送代行・国際物流に対応。約100坪の自社倉庫、1坪からの小ロット保管、365日土日祝も発送対応。",

    id: "/",
    start_url: "/",
    scope: "/",
    lang: "ja",
    display: "standalone",

    background_color: "#fbfaf7",
    theme_color: "#111111",

    icons: [
      {
        src: "/images/logo.png",
        sizes: "any",
        type: "image/png",
        purpose: "any",
      },
    ],
  }
}
