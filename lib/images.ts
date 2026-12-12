
/**
 * 株式会社GAMI
 * 物流専用サイト 画像管理
 *
 * 既存の物流画像を優先して使用。
 * 旧事業の画像キーは互換性維持のため一時的に残す。
 */

export const IMAGES = {
  // HERO / 物流動画ポスター
  heroLogistics: "/images/warehouse-working.jpg",

  // WAREHOUSE / 自社倉庫
  cardLogistics: "/images/warehouse-exterior.jpg",
  warehouseExterior: "/images/seo-warehouse-moriguchi.webp",
  warehouseInterior: "/images/seo-warehouse-interior-nesting.webp",
  warehouseOperations: "/images/seo-warehouse-operations-clean.webp",
  warehouseDispatch: "/images/seo-warehouse-dispatch-clean.webp",
  warehouseProcessing: "/images/seo-warehouse-processing-clean.webp",

  // LOGISTICS / 発送代行
  fulfillment: "/images/seo-section-365-fulfillment.webp",
  logisticsTeam: "/images/seo-section-logistics-team.webp",

  // INSPECTION / 内職・検品・流通加工
  inspection: "/images/seo-case-inspection.webp",
  distribution: "/images/seo-case-distribution.webp",

  // PRODUCT / 取扱商品
  apparel: "/images/seo-case-apparel.webp",
  beauty: "/images/seo-case-beauty.webp",
  education: "/images/seo-section-education-kitting.webp",

  // INTERNATIONAL / 国際物流
  international: "/images/seo-section-japan-fulfillment.webp",
  japanDeliveryMap: "/images/osaka-leadtime-map-ja-v2.png",
  englishDeliveryMap: "/images/osaka-leadtime-map-en-v2.png",

  // PACKAGING / 梱包資材
  cardboard: "/images/seo-section-cardboard-supply.webp",

  // TRANSPORT / 輸送手配
  charter: "/images/seo-charter-transport.webp",

  // TEAM / 役員紹介
  president: "/images/seo-team-kazuhiro.webp",
  seniorManagingDirector: "/images/seo-team-mayu.webp",

  // LEGACY / 旧コンポーネントとの互換性維持
  // 物流以外の画像は表示しない
  heroSpa: "/images/warehouse-working.jpg",
  heroSeihin: "/images/warehouse-working.jpg",
  cardSchool: "/images/warehouse-exterior.jpg",
  cardSeihin: "/images/warehouse-exterior.jpg",

  // FALLBACK / 画像読み込み時の代替
  placeholder:
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1200' height='800' fill='%23f1f5f9'%3E%3Crect width='1200' height='800'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='24' fill='%2394a3b8' text-anchor='middle' dominant-baseline='middle'%3EImage%3C/text%3E%3C/svg%3E",
} as const
