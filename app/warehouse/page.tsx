
import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle =
  "大阪の倉庫保管・小ロット保管・在庫管理｜1坪から対応の株式会社GAMI"

const pageDescription =
  "大阪府守口市の約100坪の自社倉庫。1坪からの小ロット保管・短期保管・EC商品保管・在庫管理に対応。内職・検品・セット組み・商品写真撮影・365日発送代行まで。国内外の企業様の物流拠点としてご活用いただけます。"

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "https://www.gamigami.net/warehouse",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://www.gamigami.net/warehouse",
    siteName: "株式会社GAMI",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "株式会社GAMI 大阪自社倉庫・小ロット保管サービス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/ogp.jpg"],
  },
}

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const label =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const labelDark =
  "text-[11px] font-bold tracking-[0.18em] text-amber-400"

const heading =
  "mt-3 text-[clamp(1.6rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"

const button =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"

const secondaryButton =
  "inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-amber-400 hover:bg-white/10"

const contactHref = "/company#contact"

const storageServices = [
  {
    number: "01",
    title: "1坪からの小ロット保管",
    english: "SMALL-LOT STORAGE",
    text: "大量の在庫や大きな保管スペースを必要としない企業様へ。1坪からの保管相談を承り、商品数量や出荷頻度に合わせた運用をご提案します。",
    points: [
      "段ボール数箱から相談可能",
      "小規模EC・新規事業",
      "少量の販売在庫",
      "必要なスペースからスタート",
    ],
  },
  {
    number: "02",
    title: "EC商品・販売在庫の保管",
    english: "ECOMMERCE STORAGE",
    text: "ECサイトや通販で販売する商品の保管・在庫管理。注文に応じたピッキング、梱包、発送までまとめてご相談いただけます。",
    points: [
      "EC・通販商品の保管",
      "入出庫・在庫管理",
      "ピッキング・梱包",
      "継続的な発送代行",
    ],
  },
  {
    number: "03",
    title: "短期保管・スポット保管",
    english: "SHORT-TERM STORAGE",
    text: "キャンペーン商品、発売前の商品、繁忙期の一時的な在庫増加など。必要な期間だけの保管についてもご相談を承ります。",
    points: [
      "短期・一時保管",
      "イベント・キャンペーン",
      "発売前商品の保管",
      "繁忙期の在庫保管",
    ],
  },
  {
    number: "04",
    title: "輸入商品の国内保管",
    english: "IMPORTED INVENTORY",
    text: "海外からまとめて輸入した商品を大阪で保管。日本国内での検品・ラベル貼り・梱包・発送まで、国内物流拠点として活用いただけます。",
    points: [
      "海外企業の日本国内在庫",
      "輸入販売商品の保管",
      "国内での流通加工",
      "日本国内への発送",
    ],
  },
  {
    number: "05",
    title: "ギフト・販促商品の保管",
    english: "GIFT & PROMOTIONAL STORAGE",
    text: "ギフトセットやノベルティ、販促物、限定商品など。商品と梱包資材を保管し、必要なタイミングでセット組みや発送を行う運用をご提案します。",
    points: [
      "ギフト商品・梱包資材",
      "記念品・ノベルティ",
      "セット組み・封入",
      "個別発送・一斉発送",
    ],
  },
  {
    number: "06",
    title: "保管・作業・発送の一括委託",
    english: "ONE-STOP LOGISTICS",
    text: "保管だけでなく、検品、内職、流通加工、商品写真撮影、発送代行まで。必要な工程を組み合わせてご依頼いただけます。",
    points: [
      "商品検品・仕分け",
      "セット組み・袋詰め",
      "商品写真撮影",
      "365日発送対応",
    ],
  },
]

const products = [
  "アパレル・衣類",
  "帽子・ファッション小物",
  "アクセサリー",
  "生活雑貨・小物雑貨",
  "化粧品・美容商材",
  "アニメ・キャラクターグッズ",
  "トレーディングカード",
  "ノベルティ・販促品",
  "ギフト・詰め合わせ商品",
  "教材・パンフレット",
  "印刷物・紙製品",
  "その他の小型EC商品",
]

const warehouseInfo = [
  {
    label: "拠点名",
    value: "GAMI OSAKA BASE",
  },
  {
    label: "所在地",
    value: "大阪府守口市大日町1-8-18",
  },
  {
    label: "倉庫面積",
    value: "約100坪",
  },
  {
    label: "保管対応",
    value: "1坪から相談可能",
  },
  {
    label: "主な取扱商品",
    value: "小型商品・EC商品・アパレル・雑貨・美容商材など",
  },
  {
    label: "対応業務",
    value: "保管・在庫管理・検品・内職・流通加工・商品撮影・梱包・発送",
  },
  {
    label: "発送対応",
    value: "365日対応（事前相談・条件による）",
  },
  {
    label: "利用形態",
    value: "小ロット・短期・スポット・継続利用",
  },
  {
    label: "海外企業",
    value: "日本国内物流拠点としての利用相談可能",
  },
]

const photos = [
  {
    src: "/images/seo-warehouse-moriguchi.webp",
    alt: "大阪府守口市のGAMI OSAKA BASE倉庫外観",
    english: "EXTERIOR",
    caption: "大阪自社倉庫外観",
  },
  {
    src: "/images/seo-warehouse-interior-nesting.webp",
    alt: "ネステナーを使用した倉庫内の保管運用イメージ",
    english: "WAREHOUSING",
    caption: "倉庫内・保管運用イメージ",
  },
  {
    src: "/images/seo-warehouse-operations-clean.webp",
    alt: "物流作業スペースのイメージ",
    english: "OPERATIONS",
    caption: "物流作業スペースのイメージ",
  },
  {
    src: "/images/seo-warehouse-dispatch-clean.webp",
    alt: "商品の保管と発送準備のイメージ",
    english: "STORAGE & DISPATCH",
    caption: "商品保管・発送準備のイメージ",
  },
  {
    src: "/images/seo-warehouse-processing-clean.webp",
    alt: "箱組立・梱包・流通加工のイメージ",
    english: "PROCESSING",
    caption: "箱組立・流通加工のイメージ",
  },
]

const strengths = [
  {
    number: "01",
    title: "1坪から、無理なく始める。",
    text: "最初から大きな倉庫を借りる必要はありません。保管量や事業規模に応じて、必要なスペースをご相談いただけます。",
  },
  {
    number: "02",
    title: "自社倉庫だから、現場が近い。",
    text: "大阪府守口市の自社倉庫を主軸に運営。商品の取り扱いや作業内容について、現場と連携しながら対応します。",
  },
  {
    number: "03",
    title: "保管だけで終わらない。",
    text: "検品・内職・セット組み・商品撮影・梱包・発送まで。商品を別の業者に移動する手間を減らせます。",
  },
  {
    number: "04",
    title: "365日の発送体制。",
    text: "土日祝・年末年始も見据えた出荷体制をご提案。事前に取り決めた条件で発送業務を行います。",
  },
  {
    number: "05",
    title: "スポットから継続まで。",
    text: "一時的な保管、発売前の準備、毎月のEC物流など、事業の状況に合わせた運用をご相談いただけます。",
  },
  {
    number: "06",
    title: "国内外の企業様の物流拠点に。",
    text: "遠方の企業様や海外企業様も、大阪に自社の物流機能を持つような形でGAMIをご活用いただけます。",
  },
]

const workflow = [
  {
    title: "お問い合わせ",
    text: "商品種類・数量・保管期間・発送の有無を、分かる範囲でお知らせください。",
  },
  {
    title: "保管・作業条件の確認",
    text: "商品サイズ・重量・保管条件・入出庫頻度・必要な作業内容を確認します。",
  },
  {
    title: "お見積り・運用のご提案",
    text: "保管料・入出庫料・作業料・発送費など、必要な業務に応じてご提案します。",
  },
  {
    title: "商品・資材の入荷",
    text: "取り決めた入荷条件に沿って商品や資材を受け入れます。",
  },
  {
    title: "保管・在庫管理",
    text: "商品を保管し、合意した運用方法に沿って在庫や入出庫情報を管理します。",
  },
  {
    title: "加工・発送・納品",
    text: "必要に応じて検品・セット組み・梱包・発送などを行います。",
  },
]

const faqs = [
  {
    q: "1坪だけでも保管を依頼できますか？",
    a: "はい。1坪からの保管相談を承っています。商品数量・サイズ・保管条件・空き状況に応じてご案内します。",
  },
  {
    q: "段ボール数箱だけの保管も相談できますか？",
    a: "はい。少量の在庫や段ボール数箱からご相談いただけます。最低料金や受託条件は商品や契約内容によって異なります。",
  },
  {
    q: "保管だけの依頼でも大丈夫ですか？",
    a: "はい。発送や流通加工を伴わない保管のみのご相談も歓迎します。必要な業務だけをご依頼いただけます。",
  },
  {
    q: "短期間だけ倉庫を利用できますか？",
    a: "短期保管・スポット保管・一時保管もご相談いただけます。期間や数量、保管スペースの空き状況に応じて対応をご案内します。",
  },
  {
    q: "保管料はいくらですか？",
    a: "保管料金は商品サイズ、数量、使用スペース、保管期間、入出庫頻度などによって異なります。必要な条件を確認してお見積りします。",
  },
  {
    q: "現在の倉庫との相見積もりは可能ですか？",
    a: "はい。現在の保管料・入出庫料・作業料・発送費などを参考に、比較しやすい条件でご提案します。現在の料金の共有は任意です。",
  },
  {
    q: "倉庫を自社の物流拠点として利用できますか？",
    a: "はい。GAMIが商品の保管・入出庫・加工・発送を担う形で、お客様の物流拠点としてご利用いただくことも相談可能です。利用条件は個別に取り決めます。",
  },
  {
    q: "海外企業でも利用できますか？",
    a: "はい。海外企業様からの直接のお問い合わせも歓迎します。海外からまとめて輸入した商品を大阪で保管し、日本国内へ発送する物流をご相談いただけます。",
  },
  {
    q: "輸出入や通関も相談できますか？",
    a: "輸出入に伴う物流についてもご相談いただけます。通関手続き、輸入者の手配、関係法令への対応などは、必要に応じて協力会社と連携し、役割分担を事前に確認します。",
  },
  {
    q: "在庫管理や出荷データの管理は可能ですか？",
    a: "はい。在庫管理、入出庫管理、出荷情報の管理をご相談いただけます。商品コード、管理項目、データ連携方法、報告頻度などは事前に取り決めます。",
  },
  {
    q: "保管中の商品を撮影してもらえますか？",
    a: "はい。ECサイトなどに使用する商品写真撮影もご相談いただけます。撮影内容、カット数、用途、納品形式などを確認してお見積りします。",
  },
  {
    q: "土日祝も発送してもらえますか？",
    a: "365日の発送対応体制をご提案できます。出荷日、受付締切、当日出荷条件、休日の作業体制や費用は案件ごとに事前に取り決めます。",
  },
  {
    q: "化粧品の保管や流通加工は可能ですか？",
    a: "商品条件を確認のうえご相談いただけます。化粧品製造業の許可が必要な作業は、同一倉庫内の許可保有会社と連携し、許可範囲に応じて対応をご案内します。",
  },
  {
    q: "大型商品や重量物も保管できますか？",
    a: "GAMIは小型商品を中心とした物流会社です。大型商品や重量物については、商品寸法・重量・取り扱い条件を確認し、対応可否をご案内します。",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gamigami.net/warehouse#service",
  name: "大阪の倉庫保管・小ロット保管・在庫管理サービス",
  description: pageDescription,
  url: "https://www.gamigami.net/warehouse",
  provider: {
    "@type": "Organization",
    "@id": "https://www.gamigami.net/#organization",
    name: "株式会社GAMI",
    url: "https://www.gamigami.net/",
    address: {
      "@type": "PostalAddress",
      streetAddress: "大日町1-8-18",
      addressLocality: "守口市",
      addressRegion: "大阪府",
      postalCode: "570-0003",
      addressCountry: "JP",
    },
  },
  areaServed: {
    "@type": "Country",
    name: "Japan",
  },
  serviceType: [
    "倉庫保管",
    "小ロット保管",
    "在庫管理",
    "短期保管",
    "EC物流",
    "輸入商品保管",
    "流通加工",
    "発送代行",
  ],
}

export default function WarehousePage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] font-sans text-zinc-900">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Header />

      <main>

        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className={`${container} relative py-12 sm:py-20 lg:py-24`}>

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">

              <div className="min-w-0">

                <p className={labelDark}>
                  GAMI OSAKA BASE / WAREHOUSING
                </p>

                <p className="mt-5 inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-200">
                  大阪府守口市・約100坪の自社倉庫
                </p>

                <h1 className="mt-6 text-[clamp(2rem,6.7vw,3.8rem)] font-black leading-[1.35] tracking-tight">
                  御社の物流拠点を、
                  <br />
                  <span className="text-amber-400">
                    大阪に。
                  </span>
                </h1>

                <p className="mt-6 text-lg font-bold leading-8 sm:text-2xl">
                  1坪から始める倉庫保管。
                  <br />
                  保管だけでも、発送まででも。
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
                  大阪府守口市の自社倉庫を拠点に、
                  小ロット保管・商品在庫管理・短期保管に対応。
                  検品・流通加工・セット組み・商品写真撮影から、
                  365日の発送対応までご相談いただけます。
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2">

                  {[
                    "1坪から保管相談",
                    "短期・スポット歓迎",
                    "保管だけでも相談可能",
                    "国内外の企業様歓迎",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/15 bg-white/5 px-2 py-3 text-center text-xs font-bold leading-5"
                    >
                      <span className="mr-1 text-amber-400">
                        ✓
                      </span>
                      {item}
                    </span>
                  ))}

                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                  <Link
                    href={contactHref}
                    className={button}
                  >
                    倉庫保管のお見積り →
                  </Link>

                  <a
                    href="#warehouse"
                    className={secondaryButton}
                  >
                    倉庫・アクセスを見る
                  </a>

                </div>

                <p className="mt-4 text-xs leading-6 text-zinc-400">
                  現在の倉庫との相見積もりも歓迎します。
                  保管量が未定でもご相談ください。
                </p>

              </div>

              <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/15">

                <img
                  src="/images/seo-warehouse-interior-nesting.webp"
                  alt="GAMI大阪倉庫の保管運用を表現したイメージ"
                  width={1536}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />

                <figcaption className="bg-black/80 px-4 py-3 text-[10px] leading-5 text-zinc-400">
                  倉庫内の保管運用を表現したイメージです。
                </figcaption>

              </figure>

            </div>
          </div>
        </section>

        {/* EXISTING GAMI METRICS */}
        <MetricsBar />

        {/* PAGE NAVIGATION */}
        <nav
          aria-label="倉庫保管ページ内の案内"
          className="border-b border-black/10 bg-white"
        >
          <div className={`${container} flex flex-wrap gap-2 py-4`}>

            {[
              ["#small-lot", "1坪からの保管"],
              ["#services", "保管サービス"],
              ["#products", "取扱商品"],
              ["#one-stop", "保管・作業・発送"],
              ["#international", "海外企業向け"],
              ["#warehouse", "倉庫・アクセス"],
              ["#quotation", "料金・相見積もり"],
              ["#workflow", "ご利用の流れ"],
              ["#faq", "よくある質問"],
            ].map(([href, text]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-[44px] items-center rounded-full border border-black/10 px-3 py-2 text-xs font-bold text-zinc-700 transition hover:border-amber-400 hover:bg-amber-50"
              >
                {text}
              </a>
            ))}

          </div>
        </nav>

        {/* SMALL LOT STORAGE */}
        <section
          id="small-lot"
          aria-labelledby="small-lot-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

              <div>

                <p className={label}>
                  SMALL-LOT WAREHOUSING
                </p>

                <h2
                  id="small-lot-heading"
                  className={heading}
                >
                  大きな倉庫を借りなくても、
                  <br />
                  <span className="text-amber-700">
                    物流は始められる。
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-600 sm:text-base">
                  EC事業を始めたばかりの企業様や、
                  商品の置き場所にお困りの企業様へ。
                  最初から大きな倉庫を契約する必要はありません。
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-600">
                  GAMIでは1坪からの保管相談に対応。
                  事業の成長や在庫の増減に合わせて、
                  必要な保管スペースや作業内容をご提案します。
                </p>

                <Link
                  href={contactHref}
                  className={`${button} mt-7 w-full sm:w-auto`}
                >
                  小ロット保管を相談する →
                </Link>

              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-10">

                <p className="text-xs font-bold tracking-widest text-amber-800">
                  FLEXIBLE STORAGE
                </p>

                <div className="mt-5 flex items-baseline gap-2">

                  <span className="text-[clamp(4rem,14vw,7rem)] font-black leading-none tracking-tighter">
                    1
                  </span>

                  <span className="text-2xl font-bold text-amber-700 sm:text-4xl">
                    坪〜
                  </span>

                </div>

                <p className="mt-3 text-lg font-bold">
                  約3.3㎡からの保管相談
                </p>

                <ul className="mt-6 space-y-3 border-t border-amber-200 pt-6 text-sm leading-7">

                  {[
                    "段ボール数箱から相談可能",
                    "小型商品の販売在庫",
                    "短期・一時保管",
                    "保管のみのご依頼も歓迎",
                    "事業拡大に合わせた運用相談",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2"
                    >
                      <span className="shrink-0 font-bold text-amber-700">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}

                </ul>

                <p className="mt-5 text-xs leading-6 text-zinc-600">
                  ※保管スペース・最低料金・利用条件は、
                  商品や数量、倉庫の空き状況に応じてご案内します。
                </p>

              </div>
            </div>
          </div>
        </section>

        {/* STORAGE SERVICES */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-24 py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>
              STORAGE SERVICES
            </p>

            <h2
              id="services-heading"
              className={heading}
            >
              必要な保管を、
              <br />
              必要な期間だけ。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              一時的な在庫の保管から、
              継続的なEC物流や海外企業の国内在庫管理まで。
              商品特性・保管量・作業内容に合わせてご提案します。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {storageServices.map((item) => (
                <article
                  key={item.number}
                  className="flex min-w-0 flex-col rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
                >

                  <p className="text-[10px] font-bold tracking-[0.12em] text-amber-700">
                    {item.number} / {item.english}
                  </p>

                  <h3 className="mt-4 text-xl font-bold leading-8">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    {item.text}
                  </p>

                  <ul className="mb-5 mt-5 space-y-2">

                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm leading-7"
                      >
                        <span className="shrink-0 font-bold text-amber-700">
                          ✓
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}

                  </ul>

                  <Link
                    href={contactHref}
                    className="mt-auto inline-flex min-h-[44px] items-center border-t border-black/10 pt-3 text-sm font-bold text-amber-800 underline underline-offset-4"
                  >
                    このサービスを相談する →
                  </Link>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* TARGET CUSTOMERS */}
        <section className="bg-amber-50 py-14 sm:py-20">

          <div className={container}>

            <p className={label}>
              YOUR LOGISTICS PARTNER
            </p>

            <h2 className={heading}>
              こんなお悩みはありませんか？
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {[
                "事務所に商品が増えて置き場所がない",
                "少量の在庫だけ外部倉庫に預けたい",
                "現在の保管料・物流費を見直したい",
                "ECの発送作業に時間を取られている",
                "繁忙期だけ保管スペースが足りない",
                "大阪に新たな物流拠点を持ちたい",
                "海外から毎回発送する費用を抑えたい",
                "ギフト商品の保管とセット組みを任せたい",
                "倉庫・作業・発送をまとめて外注したい",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-xl border border-amber-200 bg-white p-5 text-sm font-semibold leading-7"
                >

                  <span
                    aria-hidden="true"
                    className="shrink-0 font-bold text-amber-700"
                  >
                    ✓
                  </span>

                  <span>{item}</span>

                </div>
              ))}

            </div>

            <p className="mt-7 max-w-3xl text-sm leading-8 text-zinc-700">
              自社で倉庫を新設したり、
              物流専任スタッフを採用したりする前に、
              GAMIの物流拠点をご活用ください。
            </p>

            <Link
              href={contactHref}
              className={`${button} mt-6 w-full sm:w-auto`}
            >
              物流拠点について相談する →
            </Link>

          </div>
        </section>

        {/* PRODUCTS */}
        <section
          id="products"
          aria-labelledby="products-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>
              PRODUCTS &amp; INDUSTRIES
            </p>

            <h2
              id="products-heading"
              className={heading}
            >
              小型商品を中心とした
              <br />
              倉庫保管・物流サービス。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              小型商品の保管から、
              ネコポス・ゆうパケットなどの小型配送、
              60・80・100サイズを中心とした発送まで。
              商品に合わせて必要な物流業務をご相談いただけます。
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">

              {products.map((item) => (
                <div
                  key={item}
                  className="flex min-h-[72px] items-center gap-2 rounded-xl border border-black/10 bg-[#fafaf9] p-3 text-xs font-bold leading-6 sm:p-4 sm:text-sm"
                >

                  <span className="shrink-0 text-amber-700">
                    ✓
                  </span>

                  <span>{item}</span>

                </div>
              ))}

            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">

              {[
                {
                  src: "/images/seo-case-apparel.webp",
                  alt: "アパレル商品の保管・梱包イメージ",
                  caption: "アパレル・服飾小物",
                },
                {
                  src: "/images/seo-case-beauty.webp",
                  alt: "化粧品・美容商材の取り扱いイメージ",
                  caption: "化粧品・美容商材",
                },
                {
                  src: "/images/seo-section-education-kitting.webp",
                  alt: "教材や印刷物のセット組みイメージ",
                  caption: "教材・印刷物・販促品",
                },
              ].map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-2xl border border-black/10"
                >

                  <img
                    src={item.src}
                    alt={item.alt}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />

                  <figcaption className="p-4 text-sm font-bold">
                    {item.caption}
                    <span className="mt-1 block text-[10px] font-normal text-zinc-500">
                      イメージ画像
                    </span>
                  </figcaption>

                </figure>
              ))}

            </div>

            <p className="mt-5 text-xs leading-6 text-zinc-500">
              ※特殊商品・危険物・温度管理が必要な商品・大型重量物などは、
              商品条件を確認し、取り扱い可否をご案内します。
              配送方法も商品サイズ・重量などに応じて選定します。
            </p>

          </div>
        </section>

        {/* ONE STOP */}
        <section
          id="one-stop"
          aria-labelledby="one-stop-heading"
          className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-24"
        >

          <div className={container}>

            <p className={labelDark}>
              ONE-STOP LOGISTICS
            </p>

            <h2
              id="one-stop-heading"
              className={heading}
            >
              保管するだけではない。
              <br />
              <span className="text-amber-400">
                作業から発送までできる倉庫。
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">
              商品を保管する倉庫、商品撮影をする会社、
              セット組みをする会社、発送する会社。
              それぞれに商品を移動する手間を減らすため、
              GAMIでは必要な物流工程をまとめてご相談いただけます。
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">

              {[
                ["01", "商品入庫"],
                ["02", "検品・仕分け"],
                ["03", "商品写真撮影"],
                ["04", "内職・流通加工"],
                ["05", "ギフト・セット組み"],
                ["06", "保管・在庫管理"],
                ["07", "梱包・発送"],
                ["08", "返品・交換対応"],
              ].map(([number, text]) => (
                <article
                  key={number}
                  className="rounded-xl border border-white/15 bg-white/5 p-4 sm:p-6"
                >

                  <p className="text-xs font-bold tracking-widest text-amber-400">
                    {number}
                  </p>

                  <h3 className="mt-3 text-sm font-bold leading-7 sm:text-base">
                    {text}
                  </h3>

                </article>
              ))}

            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <Link
                href="/naishoku"
                className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition hover:border-amber-500"
              >

                <img
                  src="/images/seo-case-inspection.webp"
                  alt="商品検品・流通加工のイメージ"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="p-6">

                  <p className="text-[10px] text-zinc-400">
                    サービスイメージ
                  </p>

                  <h3 className="mt-3 text-xl font-bold">
                    内職・検品・流通加工 →
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-300">
                    袋詰め・封入・シール貼り・セット組み。
                    必要な作業だけのご依頼も歓迎します。
                  </p>

                </div>

              </Link>

              <Link
                href="/logistics"
                className="overflow-hidden rounded-2xl border border-white/15 bg-white/5 transition hover:border-amber-500"
              >

                <img
                  src="/images/seo-section-365-fulfillment.webp"
                  alt="EC商品・ギフト発送代行のイメージ"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="p-6">

                  <p className="text-[10px] text-zinc-400">
                    サービスイメージ
                  </p>

                  <h3 className="mt-3 text-xl font-bold">
                    発送代行・EC物流 →
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-300">
                    ギフト発送・個別発送・大量発送。
                    365日の出荷体制をご提案します。
                  </p>

                </div>

              </Link>

            </div>

            <p className="mt-6 text-xs leading-6 text-zinc-400">
              ※返品・交換対応や在庫管理の方法、各作業の対応範囲は、
              契約内容に応じて事前に取り決めます。
            </p>

          </div>
        </section>

        {/* INTERNATIONAL */}
        <section
          id="international"
          aria-labelledby="international-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

              <div>

                <p className={label}>
                  JAPAN INVENTORY BASE
                </p>

                <h2
                  id="international-heading"
                  className={heading}
                >
                  海外から毎回発送するより、
                  <br />
                  <span className="text-amber-700">
                    日本に在庫を持つ。
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-600">
                  日本のお客様から注文が入るたびに、
                  海外から国際発送していませんか？
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-600">
                  商品をまとめて日本へ輸入し、
                  GAMIの大阪倉庫で保管。
                  注文に応じて日本国内から発送することで、
                  国際送料や配送時間、
                  個別発送に伴う通関の負担などの改善を目指します。
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-600">
                  日本に自社倉庫を持たない海外企業様も、
                  日本市場への参入を検討している企業様も、
                  GAMIを日本国内の物流拠点として
                  ご活用いただけます。
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-7">

                  {[
                    "海外からの一括輸入・国内在庫",
                    "日本国内での検品・ラベル貼り",
                    "商品撮影・セット組み・梱包",
                    "日本国内への個別発送",
                    "返品・交換品発送の運用相談",
                    "在庫・出荷情報の管理",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2"
                    >

                      <span className="shrink-0 font-bold text-amber-700">
                        ✓
                      </span>

                      <span>{item}</span>

                    </li>
                  ))}

                </ul>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                  <Link
                    href={contactHref}
                    className={button}
                  >
                    日本国内物流拠点を相談する →
                  </Link>

                  <Link
                    href="/international"
                    className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-black/15 px-6 py-3 text-center text-sm font-bold transition hover:border-amber-400 hover:bg-amber-50"
                  >
                    ENGLISH
                  </Link>

                </div>

              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 sm:p-7">

                <p className={label}>
                  INTERNATIONAL TO DOMESTIC
                </p>

                <div className="mt-5 space-y-2">

                  {[
                    {
                      title: "海外メーカー・海外倉庫",
                      text: "在庫をまとめて日本へ輸送。",
                    },
                    {
                      title: "GAMI OSAKA BASE",
                      text: "大阪で入庫・保管・在庫管理。",
                    },
                    {
                      title: "日本国内で流通加工",
                      text: "検品・ラベル貼り・セット組み。",
                    },
                    {
                      title: "日本国内のお客様",
                      text: "注文ごとに国内配送。",
                    },
                  ].map((item, index) => (
                    <div key={item.title}>

                      <div
                        className={`rounded-xl border p-5 text-center ${
                          index === 1
                            ? "border-amber-500 bg-zinc-950 text-white"
                            : "border-amber-200 bg-white"
                        }`}
                      >

                        <p
                          className={`text-[10px] font-bold tracking-widest ${
                            index === 1
                              ? "text-amber-400"
                              : "text-amber-700"
                          }`}
                        >
                          STEP 0{index + 1}
                        </p>

                        <h3 className="mt-2 text-base font-bold">
                          {item.title}
                        </h3>

                        <p
                          className={`mt-2 text-xs leading-6 ${
                            index === 1
                              ? "text-zinc-300"
                              : "text-zinc-600"
                          }`}
                        >
                          {item.text}
                        </p>

                      </div>

                      {index < 3 && (
                        <p
                          aria-hidden="true"
                          className="py-2 text-center font-bold text-amber-700"
                        >
                          ↓
                        </p>
                      )}

                    </div>
                  ))}

                </div>
              </div>
            </div>

            <p className="mt-6 text-xs leading-6 text-zinc-500">
              ※費用や配送時間の改善効果は、
              商品・輸送条件・物量・在庫回転率などによって異なります。
              輸出入・通関・許認可が必要な商品の取り扱いについては、
              関係法令と役割分担を確認し、必要に応じて協力会社と連携します。
            </p>

          </div>
        </section>

        {/* 365 DAY OPERATIONS */}
        <section
          id="operations-365"
          className="scroll-mt-24 bg-amber-50 py-14 sm:py-20"
        >

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>
                365-DAY FULFILLMENT
              </p>

              <h2 className={heading}>
                在庫があるから、
                <br />
                必要なときに発送できる。
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-700">
                GAMIでは、土日祝・年末年始を含む
                365日の発送体制をご提案しています。
                商品の保管から出荷までを一つの拠点で行い、
                お客様の事業に合わせた物流を支えます。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-700">
                ECの継続発送、ギフトの一斉発送、
                定期便、キャンペーンなど。
                必要な時期・数量に合わせてご相談ください。
              </p>

              <Link
                href="/logistics"
                className={`${button} mt-6 w-full sm:w-auto`}
              >
                発送代行・365日対応を見る →
              </Link>

              <p className="mt-5 text-xs leading-6 text-zinc-600">
                ※365日対応は24時間受付・作業を意味するものではありません。
                出荷日・受付締切・休日の対応条件・費用は、
                案件ごとに事前に取り決めます。
              </p>

            </div>

            <figure className="overflow-hidden rounded-2xl border border-amber-200 bg-white">

              <img
                src="/images/seo-section-365-fulfillment.webp"
                alt="保管商品をピッキングして発送する物流サービスのイメージ"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />

              <figcaption className="p-3 text-xs text-zinc-500">
                サービスのイメージです。
              </figcaption>

            </figure>

          </div>
        </section>

        {/* WHY GAMI */}
        <section className="py-14 sm:py-24">

          <div className={container}>

            <p className={label}>
              WHY GAMI
            </p>

            <h2 className={heading}>
              GAMIの倉庫保管が
              <br />
              選ばれる理由。
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {strengths.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-white p-6"
                >

                  <p className="text-xs font-bold tracking-widest text-amber-700">
                    {item.number}
                  </p>

                  <h3 className="mt-4 text-lg font-bold leading-8">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-zinc-600">
                    {item.text}
                  </p>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* WAREHOUSE & ACCESS */}
        <section
          id="warehouse"
          aria-labelledby="warehouse-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <span
              id="osaka-base"
              className="block scroll-mt-24"
            />

            <span
              id="osaka"
              className="block scroll-mt-24"
            />

            <p className={label}>
              GAMI OSAKA BASE
            </p>

            <h2
              id="warehouse-heading"
              className={heading}
            >
              大阪府守口市。
              <br />
              約100坪の自社倉庫。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              大阪の自社倉庫を主軸に、
              小型商品の保管・検品・流通加工・梱包・発送に対応。
              案件内容に応じて福岡・神戸の協力会社とも連携します。
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">

              {photos.map((photo, index) => (
                <figure
                  key={photo.src}
                  className={`overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9] ${
                    index === 0
                      ? "col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >

                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={900}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />

                  <figcaption className="p-4">

                    <p className="text-[10px] font-bold tracking-widest text-amber-700">
                      {photo.english}
                    </p>

                    <p className="mt-2 text-xs font-semibold leading-6 sm:text-sm">
                      {photo.caption}
                    </p>

                  </figcaption>

                </figure>
              ))}

            </div>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">

              <section
                aria-labelledby="facility-heading"
                className="rounded-2xl border border-black/10 bg-[#fafaf9] p-5 sm:p-6"
              >

                <h3
                  id="facility-heading"
                  className="text-lg font-bold"
                >
                  大阪自社倉庫概要
                </h3>

                <dl className="mt-5">

                  {warehouseInfo.map((item) => (
                    <div
                      key={item.label}
                      className="grid grid-cols-[85px_minmax(0,1fr)] gap-3 border-t border-black/10 py-4 text-sm sm:grid-cols-[110px_minmax(0,1fr)]"
                    >

                      <dt className="font-semibold text-zinc-500">
                        {item.label}
                      </dt>

                      <dd className="min-w-0 break-words leading-7">
                        {item.value}
                      </dd>

                    </div>
                  ))}

                </dl>

                <p className="mt-4 text-xs leading-6 text-zinc-500">
                  ※保管可能数量や作業スペースは、
                  商品条件・在庫状況・案件内容に応じて確認します。
                </p>

              </section>

              <section
                id="access"
                aria-labelledby="access-heading"
                className="scroll-mt-24 rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
              >

                <h3
                  id="access-heading"
                  className="text-lg font-bold"
                >
                  所在地・アクセス
                </h3>

                <p className="mt-4 text-xs font-bold tracking-widest text-amber-700">
                  GAMI OSAKA BASE
                </p>

                <address className="mt-3 text-sm not-italic leading-8 text-zinc-600">
                  〒570-0003
                  <br />
                  大阪府守口市大日町1-8-18
                </address>

                <iframe
                  title="GAMI OSAKA BASEの所在地"
                  src="https://www.google.com/maps?q=大阪府守口市大日町1-8-18&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="mt-5 h-[300px] w-full rounded-xl border-0 sm:h-[340px]"
                />

                <a
                  href="https://www.google.com/maps/search/?api=1&query=大阪府守口市大日町1-8-18"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
                >
                  Googleマップで開く ↗
                </a>

                <p className="mt-4 text-xs leading-6 text-zinc-500">
                  倉庫見学や商品の直接持ち込みをご希望の場合は、
                  事前にお問い合わせください。
                </p>

              </section>

            </div>
          </div>
        </section>

        {/* OSAKA ADVANTAGE */}
        <section
          id="osaka-leadtime"
          className="scroll-mt-24 bg-amber-50 py-14 sm:py-20"
        >

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>
                THE OSAKA ADVANTAGE
              </p>

              <h2 className={heading}>
                大阪から、
                <br />
                全国のお客様へ。
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-700">
                会社の所在地と物流拠点は、
                必ずしも同じ場所である必要はありません。
                大切なのは、商品をどこから発送すれば、
                お客様に効率よく届けられるかということです。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-700">
                GAMIの大阪倉庫を活用し、
                九州から関東までの配送ルートや
                出荷スケジュールの改善を目指します。
              </p>

              <Link
                href={contactHref}
                className={`${button} mt-6 w-full sm:w-auto`}
              >
                大阪の物流拠点を相談する →
              </Link>

            </div>

            <figure className="min-w-0">

              <img
                src="/images/osaka-leadtime-map-ja-v2.png"
                alt="大阪を起点とした九州・中国・四国・中部・関東への配送ルート概略図"
                width={2400}
                height={2000}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-2xl border border-amber-200"
              />

              <figcaption className="mt-3 text-xs leading-6 text-zinc-600">
                配送ルートの概略です。
                配送日数は配送会社・宛先・受付締切・配送条件・
                道路状況・天候などにより異なります。
              </figcaption>

            </figure>

          </div>
        </section>

        {/* QUOTATION */}
        <section
          id="quotation"
          aria-labelledby="quotation-heading"
          className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-24"
        >

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={labelDark}>
                LOGISTICS COST REVIEW
              </p>

              <h2
                id="quotation-heading"
                className={heading}
              >
                今の倉庫代・物流費を、
                <br />
                <span className="text-amber-400">
                  見直しませんか？
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-300 sm:text-base">
                現在ご利用中の物流会社や倉庫との
                相見積もりも歓迎しています。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-300">
                保管料だけではなく、
                入出庫料・作業料・梱包資材・発送費など、
                物流全体のコストと運用を確認し、
                お客様に合った物流体制をご提案します。
              </p>

              <Link
                href={contactHref}
                className={`${button} mt-7 w-full sm:w-auto`}
              >
                倉庫・物流費の比較見積もり →
              </Link>

            </div>

            <div className="rounded-2xl border border-amber-400/30 bg-white/5 p-6 sm:p-8">

              <h3 className="text-lg font-bold text-amber-300">
                お見積りに必要な情報
              </h3>

              <p className="mt-3 text-xs leading-6 text-zinc-400">
                分かる範囲でお知らせください。
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-7 text-zinc-200">

                {[
                  "商品種類・商品サイズ・重量",
                  "保管希望数量・段ボール数",
                  "希望する保管スペース",
                  "商品点数・SKU数",
                  "保管開始時期・利用期間",
                  "入出庫頻度・月間発送件数",
                  "検品・セット組みなどの作業内容",
                  "保管のみ、または発送代行も希望",
                  "現在の保管料・物流費（任意）",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2"
                  >

                    <span className="shrink-0 font-bold text-amber-400">
                      ✓
                    </span>

                    <span>{item}</span>

                  </li>
                ))}

              </ul>

              <p className="mt-6 rounded-xl border border-amber-400/25 bg-amber-400/10 p-4 text-xs font-bold leading-6 text-amber-200">
                数量や保管スペースが未定でも大丈夫です。
                まずはご相談ください。
              </p>

            </div>
          </div>
        </section>

        {/* WORKFLOW */}
        <section
          id="workflow"
          aria-labelledby="workflow-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>
              WORKFLOW
            </p>

            <h2
              id="workflow-heading"
              className={heading}
            >
              ご利用の流れ
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {workflow.map((item, index) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-6"
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 text-sm font-bold text-amber-400">
                    0{index + 1}
                  </div>

                  <h3 className="mt-4 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.text}
                  </p>

                </article>
              ))}

            </div>

            <Link
              href={contactHref}
              className={`${button} mt-7 w-full sm:w-auto`}
            >
              倉庫保管について相談する →
            </Link>

          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>
              FAQ
            </p>

            <h2
              id="faq-heading"
              className={heading}
            >
              よくある質問
            </h2>

            <div className="mt-8 space-y-3">

              {faqs.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-xl border border-black/10 bg-white p-5 sm:p-6"
                >

                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-3 font-bold leading-7 [&::-webkit-details-marker]:hidden">

                    <span className="shrink-0 text-lg font-bold text-amber-700">
                      Q.
                    </span>

                    <span className="min-w-0 flex-1 text-sm sm:text-base">
                      {item.q}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl text-amber-700 transition group-open:rotate-45"
                    >
                      +
                    </span>

                  </summary>

                  <div className="mt-4 flex items-start gap-3 border-t border-black/10 pt-4">

                    <span className="shrink-0 font-bold text-zinc-500">
                      A.
                    </span>

                    <p className="text-sm leading-8 text-zinc-600">
                      {item.a}
                    </p>

                  </div>

                </details>
              ))}

            </div>
          </div>
        </section>

      </main>

      <Footer />

    </div>
  )
}
