
import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const pageTitle =
  "大阪の発送代行・EC物流・ギフト発送・小型商品物流｜株式会社GAMI"

const pageDescription =
  "大阪府守口市の株式会社GAMI。小型商品の発送代行・EC物流・ギフト梱包・セット組み・大量発送に対応。ネコポス・ゆうパケット・60・80・100サイズを中心に、スポット・継続案件歓迎。約100坪の自社倉庫、1坪からの保管、365日発送対応。"

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "https://www.gamigami.net/logistics",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://www.gamigami.net/logistics",
    siteName: "株式会社GAMI",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/seo-section-365-fulfillment.webp",
        width: 1536,
        height: 1024,
        alt: "大阪の小型商品発送代行・EC物流サービス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/seo-section-365-fulfillment.webp"],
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

const services = [
  {
    number: "01",
    english: "EC FULFILLMENT",
    title: "EC物流・発送代行",
    image: "/images/seo-section-365-fulfillment.webp",
    description:
      "ECサイトや通販で販売された商品を、注文に応じてピッキング・梱包・発送。小ロットから継続的な物流委託までご相談いただけます。",
    points: [
      "EC・通販商品の個別発送",
      "ピッキング・梱包",
      "送り状作成・出荷管理",
      "同梱物・販促物の封入",
    ],
  },
  {
    number: "02",
    english: "GIFT FULFILLMENT",
    title: "ギフト梱包・発送代行",
    image: null,
    description:
      "ギフトセットや贈答品、企業向け記念品など。商品の詰め合わせから包装、個別発送・一斉発送までご相談いただけます。",
    points: [
      "ギフトセットの詰め合わせ",
      "包装・メッセージカード封入",
      "季節ギフト・企業向け贈答品",
      "指定先への個別発送",
    ],
  },
  {
    number: "03",
    english: "KITTING & ASSEMBLY",
    title: "セット組み・流通加工",
    image: "/images/seo-section-education-kitting.webp",
    description:
      "複数商品のセット組み、特典封入、袋詰め、シール貼りなど。発送前に必要な作業をまとめてお任せいただけます。",
    points: [
      "販売用セット・限定セット",
      "袋詰め・封入・丁合",
      "ラベル貼り・タグ付け",
      "検品・仕分け・梱包",
    ],
  },
  {
    number: "04",
    english: "BULK SHIPPING",
    title: "小型商品の大量発送",
    image: "/images/seo-section-japan-fulfillment.webp",
    description:
      "キャンペーン商品、カード、キャラクターグッズ、販促品など。小型商品の大量作業・一斉発送についても積極的にご相談を承ります。",
    points: [
      "キャンペーン商品の一斉発送",
      "カード・グッズの大量発送",
      "ノベルティ・記念品発送",
      "協力会社との連携による体制検討",
    ],
  },
  {
    number: "05",
    english: "WAREHOUSING",
    title: "商品保管・在庫管理",
    image: "/images/seo-warehouse-interior-nesting.webp",
    description:
      "大阪府守口市の約100坪の自社倉庫を拠点に、1坪からの小ロット保管をご相談いただけます。商品の保管から注文ごとの発送まで対応します。",
    points: [
      "1坪からの小ロット保管",
      "EC商品・販売在庫の保管",
      "入出庫・在庫管理",
      "短期保管・継続保管",
    ],
  },
  {
    number: "06",
    english: "EDUCATIONAL LOGISTICS",
    title: "教材・印刷物・販促物発送",
    image: "/images/seo-warehouse-processing-clean.webp",
    description:
      "教材、パンフレット、案内状、印刷物など。丁合・折り・封入・セット組みから指定先への発送までご相談いただけます。",
    points: [
      "教材・パンフレットの発送",
      "印刷物の丁合・セット組み",
      "受講者・教室への個別発送",
      "販促物・案内状の一斉発送",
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

const shippingMethods = [
  {
    name: "ネコポス",
    description: "薄型商品・小型グッズなど",
  },
  {
    name: "ゆうパケット",
    description: "カード・雑貨・薄型商品など",
  },
  {
    name: "60サイズ",
    description: "化粧品・小物雑貨など",
  },
  {
    name: "80サイズ",
    description: "衣類・ギフトセットなど",
  },
  {
    name: "100サイズ",
    description: "複数商品の詰め合わせなど",
  },
]

const giftItems = [
  {
    title: "企業向けギフト・記念品",
    text: "周年記念品、企業からの贈答品、イベント記念品などのセット組み・梱包・発送。",
  },
  {
    title: "季節ギフト",
    text: "お中元・お歳暮・母の日・クリスマスなど、期間限定のギフト発送。",
  },
  {
    title: "化粧品・美容セット",
    text: "限定セット、サンプルの同梱、販売用ギフトセットの梱包・発送。",
  },
  {
    title: "ノベルティ・キャンペーン",
    text: "販促品、購入特典、キャンペーン景品などのセット組みと一斉発送。",
  },
  {
    title: "キャラクターグッズ",
    text: "複数グッズの組み合わせ、限定セット、特典封入、個別発送。",
  },
  {
    title: "定期便・サブスク",
    text: "毎月の商品セット組み、定期的な梱包・発送業務。",
  },
]

const strengths = [
  {
    number: "01",
    title: "365日、発送できる体制。",
    text: "土日祝・年末年始も含めた発送体制をご提案。事前に取り決めた出荷条件に合わせて対応します。",
  },
  {
    number: "02",
    title: "小型商品に特化。",
    text: "ネコポス・ゆうパケットなどの小型配送や、100サイズまでの商品を中心に、効率的な物流をご提案します。",
  },
  {
    number: "03",
    title: "スポットから継続まで。",
    text: "一度限りの発送、期間限定のキャンペーン、毎日のEC発送など、必要な期間・数量に合わせてご相談いただけます。",
  },
  {
    number: "04",
    title: "ひと手間かかる作業にも。",
    text: "セット組み、ギフト包装、検品、シール貼りなど、発送前の作業もまとめてご相談いただけます。",
  },
  {
    number: "05",
    title: "大阪の自社倉庫が主軸。",
    text: "大阪府守口市の自社倉庫を物流拠点として活用。案件に応じて協力物流会社とも連携します。",
  },
  {
    number: "06",
    title: "現場との距離が近い。",
    text: "日々の出荷や細かな作業についても、現場と連携しながら柔軟な物流体制をご提案します。",
  },
]

const workflow = [
  {
    title: "お問い合わせ",
    text: "商品・サイズ・数量・発送頻度など、分かる範囲でお知らせください。",
  },
  {
    title: "物流条件の確認",
    text: "梱包仕様、発送方法、作業工程、保管条件、納期などを確認します。",
  },
  {
    title: "お見積り・運用のご提案",
    text: "必要な作業や費用、発送の流れをご提案します。",
  },
  {
    title: "商品・資材の入荷",
    text: "お客様や仕入先から商品を受け入れ、必要な確認・保管を行います。",
  },
  {
    title: "検品・加工・梱包",
    text: "取り決めた品質基準と作業内容に沿って、発送準備を行います。",
  },
  {
    title: "発送・出荷管理",
    text: "発送指示に応じて出荷し、取り決めた方法で発送情報を管理・報告します。",
  },
]

const faqs = [
  {
    question: "一度限りの発送依頼でも大丈夫ですか？",
    answer:
      "はい。スポット発送、キャンペーン、イベント、短期間のみの物流案件も歓迎しています。商品・数量・納期を確認して対応をご案内します。",
  },
  {
    question: "毎日発生するEC発送を委託できますか？",
    answer:
      "はい。継続的なEC発送・通販物流をご相談いただけます。注文データの受け渡し方法、受付締切、出荷頻度などを事前に取り決めます。",
  },
  {
    question: "小ロットでも依頼できますか？",
    answer:
      "小ロットからご相談いただけます。最低料金や受託条件は商品、数量、作業内容などによって異なります。",
  },
  {
    question: "数万件以上の大量発送も可能ですか？",
    answer:
      "小型商品の大量発送も積極的にご相談を承ります。商品仕様、作業工程、数量、納期などを確認し、協力会社との連携を含めて対応体制を検討します。",
  },
  {
    question: "ギフト包装やセット組みもお願いできますか？",
    answer:
      "はい。商品の詰め合わせ、ギフト梱包、カードの同梱、特典封入などをご相談いただけます。包装方法や資材については仕様を確認します。",
  },
  {
    question: "どのくらいのサイズの商品に対応していますか？",
    answer:
      "小型配送および60・80・100サイズを中心としています。商品の実寸、重量、内容物などによって配送方法や取り扱い可否が異なります。",
  },
  {
    question: "土日祝や年末年始も発送できますか？",
    answer:
      "365日の発送対応体制があります。出荷日、受付締切、当日出荷の条件、休日の作業体制や費用は案件ごとに事前に取り決めます。",
  },
  {
    question: "保管せずに、発送作業だけ依頼できますか？",
    answer:
      "はい。短期の入荷、検品、セット組み、梱包、一斉発送など、必要な工程だけのご依頼も歓迎します。",
  },
  {
    question: "海外から輸入した商品を国内発送できますか？",
    answer:
      "はい。海外からまとめて輸入した商品をGAMIの大阪倉庫で保管し、日本国内から発送する物流をご相談いただけます。輸出入・通関に関する業務は条件に応じて協力会社と連携します。",
  },
  {
    question: "返品や交換品の発送も依頼できますか？",
    answer:
      "返品商品の受け入れ、確認、交換品発送なども、事前に取り決めた条件に応じてご相談いただけます。",
  },
  {
    question: "商品写真撮影もお願いできますか？",
    answer:
      "はい。商品写真撮影もご相談いただけます。画像の用途、撮影内容、カット数、納品形式などを確認のうえお見積りします。",
  },
  {
    question: "現在の物流会社との相見積もりはできますか？",
    answer:
      "はい。相見積もりも歓迎します。現在の保管料、作業料、資材料、発送費などを分かる範囲でお知らせいただければ、比較しやすい条件でご提案します。",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gamigami.net/logistics#service",
  name: "小型商品発送代行・EC物流・ギフト発送サービス",
  description: pageDescription,
  url: "https://www.gamigami.net/logistics",
  provider: {
    "@type": "Organization",
    "@id": "https://www.gamigami.net/#organization",
    name: "株式会社GAMI",
    url: "https://www.gamigami.net/",
  },
  areaServed: {
    "@type": "Country",
    name: "Japan",
  },
  serviceType: [
    "発送代行",
    "EC物流",
    "ギフト発送",
    "セット組み",
    "大量発送",
    "スポット物流",
    "倉庫保管",
    "流通加工",
  ],
}

export default function LogisticsPage() {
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

            <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">

              <div className="min-w-0">

                <p className={labelDark}>
                  SMALL PRODUCT FULFILLMENT / GAMI
                </p>

                <p className="mt-5 inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-200">
                  土日祝・年末年始も、365日発送対応。
                </p>

                <h1 className="mt-6 text-[clamp(2rem,6.7vw,3.8rem)] font-black leading-[1.35] tracking-tight">
                  小型商品の発送なら、
                  <br />
                  <span className="text-amber-400">
                    GAMIに。
                  </span>
                </h1>

                <p className="mt-6 text-base font-bold leading-8 sm:text-xl">
                  EC物流・ギフト発送・セット組み。
                  <br />
                  1回だけでも、毎日でも。
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
                  大阪府守口市の自社倉庫を拠点に、
                  小型商品の保管・検品・加工・梱包・発送をサポート。
                  スポット案件から継続的なEC物流、
                  小型商品の大量発送までご相談いただけます。
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2">

                  {[
                    "100サイズまでを中心に",
                    "ギフト・セット組み歓迎",
                    "スポット・継続案件歓迎",
                    "小型商品の大量発送",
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
                    発送代行のお見積り →
                  </Link>

                  <a
                    href="#services"
                    className={secondaryButton}
                  >
                    物流サービスを見る
                  </a>

                </div>

                <p className="mt-4 text-xs leading-6 text-zinc-400">
                  現在の物流会社との相見積もりも歓迎します。
                  詳細が未定でもご相談ください。
                </p>

              </div>

              <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/15">

                <img
                  src="/images/seo-section-365-fulfillment.webp"
                  alt="小型商品のピッキング・梱包・EC発送代行のイメージ"
                  width={1536}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />

                <figcaption className="bg-black/80 px-4 py-3 text-[10px] text-zinc-400">
                  サービス内容を表現したイメージです。
                </figcaption>

              </figure>
            </div>
          </div>
        </section>

        {/* METRICS */}
        <section
          aria-label="GAMIの物流拠点と発送体制"
          className="border-t border-white/10 bg-[#0c0c0c] text-white"
        >

          <div className={`${container} py-7 sm:py-10`}>

            <div className="grid grid-cols-3 divide-x divide-white/15">

              {[
                {
                  value: "100",
                  unit: "坪",
                  text: "大阪自社倉庫・約",
                },
                {
                  value: "1",
                  unit: "坪〜",
                  text: "小ロット保管",
                },
                {
                  value: "365",
                  unit: "日",
                  text: "土日祝も発送対応",
                },
              ].map((item) => (
                <div
                  key={item.text}
                  className="px-1 text-center sm:px-5"
                >

                  <p className="whitespace-nowrap text-[clamp(1.9rem,6vw,3.6rem)] font-bold leading-none tracking-tight">
                    {item.value}
                    <span className="ml-1 text-xs text-amber-400 sm:text-lg">
                      {item.unit}
                    </span>
                  </p>

                  <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-sm">
                    {item.text}
                  </p>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* PAGE NAVIGATION */}
        <nav
          aria-label="発送代行ページ内の案内"
          className="border-b border-black/10 bg-white"
        >
          <div className={`${container} flex flex-wrap gap-2 py-4`}>

            {[
              ["#services", "物流サービス"],
              ["#gift", "ギフト発送"],
              ["#shipping-size", "発送サイズ"],
              ["#spot", "スポット・大量発送"],
              ["#products", "取扱商品"],
              ["#international", "海外企業向け"],
              ["#operations-365", "365日対応"],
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

        {/* INTRODUCTION */}
        <section className="bg-white py-14 sm:py-20">

          <div className={container}>

            <p className={label}>
              FLEXIBLE FULFILLMENT
            </p>

            <h2 className={heading}>
              発送だけでも。
              <br />
              <span className="text-amber-700">
                作業からまとめてでも。
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              GAMIは、必要な物流業務だけを外注できる会社です。
              商品保管・検品・セット組み・写真撮影・梱包・発送。
              すべてをまとめて委託することも、
              一部の工程だけをご依頼いただくことも可能です。
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">

              {[
                "発送だけ",
                "ギフト梱包だけ",
                "セット組みだけ",
                "保管から発送まで",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-center text-sm font-bold sm:p-5"
                >
                  <span className="mr-2 text-amber-700">✓</span>
                  {item}
                </div>
              ))}

            </div>

            <Link
              href={contactHref}
              className={`${button} mt-7 w-full sm:w-auto`}
            >
              必要な物流業務を相談する →
            </Link>

          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="scroll-mt-24 py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>
              OUR LOGISTICS SERVICES
            </p>

            <h2
              id="services-heading"
              className={heading}
            >
              小型商品の物流を、
              <br />
              幅広くサポート。
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {services.map((item) => (
                <article
                  key={item.number}
                  className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white"
                >

                  {item.image ? (
                    <figure>

                      <img
                        src={item.image}
                        alt={`${item.title}のサービスイメージ`}
                        width={1536}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/10] w-full object-cover"
                      />

                      <figcaption className="px-5 pt-2 text-[10px] text-zinc-500">
                        画像はイメージです。
                      </figcaption>

                    </figure>
                  ) : (
                    <div className="flex aspect-[16/10] flex-col items-center justify-center bg-zinc-950 p-6 text-center text-white">

                      <svg
                        viewBox="0 0 80 80"
                        className="h-16 w-16 text-amber-400"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="12" y="31" width="56" height="13" rx="2" />
                        <path d="M17 44v25h46V44M40 31v38" />
                        <path d="M40 31C13 31 13 7 26 11c9 3 14 20 14 20ZM40 31C67 31 67 7 54 11c-9 3-14 20-14 20Z" />
                      </svg>

                      <p className="mt-4 text-xs font-bold tracking-widest text-amber-400">
                        GIFT FULFILLMENT
                      </p>

                      <p className="mt-2 text-lg font-bold">
                        大切な贈り物を、丁寧に。
                      </p>

                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5 sm:p-6">

                    <p className={label}>
                      {item.number} / {item.english}
                    </p>

                    <h3 className="mt-3 text-xl font-bold leading-8">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-8 text-zinc-600">
                      {item.description}
                    </p>

                    <ul className="mb-5 mt-5 space-y-2">

                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm leading-7"
                        >
                          <span
                            aria-hidden="true"
                            className="shrink-0 text-amber-700"
                          >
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
                      このサービスについて相談する →
                    </Link>

                  </div>
                </article>
              ))}

            </div>
          </div>
        </section>

        {/* GIFT FULFILLMENT */}
        <section
          id="gift"
          aria-labelledby="gift-heading"
          className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-24"
        >

          <div className={container}>

            <p className={labelDark}>
              GIFT FULFILLMENT &amp; KITTING
            </p>

            <h2
              id="gift-heading"
              className={heading}
            >
              大切な贈り物を、
              <br />
              <span className="text-amber-400">
                一つひとつ、丁寧に。
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">
              ギフト発送には、通常の物流とは異なる細かな作業が必要です。
              複数商品の詰め合わせ、包装、特典封入、
              メッセージカードの同梱、送り状作成、個別発送まで。
              GAMIは、こうしたひと手間かかる物流を積極的に承ります。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {giftItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-6"
                >

                  <h3 className="text-lg font-bold leading-8 text-amber-300">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-8 text-zinc-300">
                    {item.text}
                  </p>

                </article>
              ))}

            </div>

            <div className="mt-8 rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 sm:p-8">

              <p className="text-lg font-bold leading-8">
                ギフトのセット組みだけでも、
                <br className="sm:hidden" />
                発送まで一括でも。
              </p>

              <p className="mt-3 text-sm leading-8 text-zinc-300">
                単発のイベントから毎月の定期便まで、
                商品・数量・包装仕様に合わせた物流をご提案します。
              </p>

              <Link
                href={contactHref}
                className={`${button} mt-6 w-full sm:w-auto`}
              >
                ギフト梱包・発送を相談する →
              </Link>

              <p className="mt-4 text-xs leading-6 text-zinc-400">
                ※特殊な包装方法・資材・商品条件については、
                内容を確認のうえ対応をご案内します。
              </p>

            </div>
          </div>
        </section>

        {/* SHIPPING SIZE */}
        <section
          id="shipping-size"
          aria-labelledby="shipping-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-20"
        >

          <div className={container}>

            <p className={label}>
              SMALL PRODUCT SHIPPING
            </p>

            <h2
              id="shipping-heading"
              className={heading}
            >
              小型商品だからこそ、
              <br />
              効率的な物流を。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              GAMIでは、ネコポス・ゆうパケットなどの小型配送と、
              60・80・100サイズまでの商品を中心に、
              商品に適した発送方法をご提案します。
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">

              {shippingMethods.map((item) => (
                <article
                  key={item.name}
                  className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-center sm:p-5"
                >

                  <svg
                    viewBox="0 0 48 48"
                    className="mx-auto h-10 w-10 text-amber-700"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M7 14 24 5l17 9v21l-17 9L7 35V14Z" />
                    <path d="m7 14 17 9 17-9M24 23v21M15 10l18 9" />
                  </svg>

                  <h3 className="mt-4 text-base font-bold">
                    {item.name}
                  </h3>

                  <p className="mt-3 text-xs leading-6 text-zinc-600">
                    {item.description}
                  </p>

                </article>
              ))}

            </div>

            <p className="mt-5 text-xs leading-6 text-zinc-500">
              ※配送方法は梱包後の商品サイズ・重量・内容物・配送先などに応じて選定します。
              各配送サービスの利用可否や料金は個別に確認します。
            </p>

            <Link
              href={contactHref}
              className={`${button} mt-7 w-full sm:w-auto`}
            >
              発送方法・運賃について相談する →
            </Link>

          </div>
        </section>

        {/* SPOT & BULK */}
        <section
          id="spot"
          aria-labelledby="spot-heading"
          className="scroll-mt-24 bg-amber-50 py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>
              SPOT &amp; BULK SHIPPING
            </p>

            <h2
              id="spot-heading"
              className={heading}
            >
              1回だけでも、毎日でも。
              <br />
              大量発送もGAMIへ。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-700">
              小型商品に特化していますが、
              小規模案件だけに限定しているわけではありません。
              数千件・数万件以上の大量発送や、
              繁忙期だけの作業についても積極的にご相談を承ります。
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">

              {[
                {
                  title: "スポット・一斉発送",
                  text: "キャンペーン、イベント、クラウドファンディング返礼品、限定商品などの単発発送。",
                },
                {
                  title: "継続・EC発送",
                  text: "ECサイトでの日々の注文や、定期的な出荷業務。保管・在庫管理も合わせてご相談可能です。",
                },
                {
                  title: "大量作業・大量発送",
                  text: "カード、販促品、キャラクターグッズなど。協力会社との連携を含め、数量と納期に応じた体制を検討します。",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-amber-200 bg-white p-6"
                >

                  <h3 className="text-xl font-bold leading-8">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    {item.text}
                  </p>

                </article>
              ))}

            </div>

            <figure className="mt-8 overflow-hidden rounded-2xl border border-amber-200 bg-white">

              <img
                src="/images/seo-section-japan-fulfillment.webp"
                alt="小型商品の大量梱包と一斉発送のイメージ"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover"
              />

              <figcaption className="p-3 text-xs text-zinc-500">
                サービス内容を表現したイメージです。
              </figcaption>

            </figure>

            <Link
              href={contactHref}
              className={`${button} mt-7 w-full sm:w-auto`}
            >
              スポット・大量発送を相談する →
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

            <p className={label}>PRODUCTS</p>

            <h2
              id="products-heading"
              className={heading}
            >
              取り扱い商品
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              アパレル・化粧品・雑貨・グッズ・ギフトなど、
              小型商品を中心に幅広い商材の物流をご相談いただけます。
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">

              {products.map((item) => (
                <div
                  key={item}
                  className="flex min-h-[72px] items-center gap-2 rounded-xl border border-black/10 bg-[#fafaf9] p-3 text-xs font-bold leading-6 sm:p-4 sm:text-sm"
                >
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-amber-700"
                  >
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
                  alt: "アパレル・帽子・衣類の梱包発送イメージ",
                  name: "アパレル・服飾小物",
                },
                {
                  src: "/images/seo-case-beauty.webp",
                  alt: "化粧品・美容商材の発送イメージ",
                  name: "化粧品・美容商材",
                },
                {
                  src: "/images/seo-section-education-kitting.webp",
                  alt: "教材・印刷物のセット組み発送イメージ",
                  name: "教材・印刷物",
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
                    {item.name}
                    <span className="mt-1 block text-[10px] font-normal text-zinc-500">
                      イメージ画像
                    </span>
                  </figcaption>

                </figure>
              ))}

            </div>

            <p className="mt-5 text-xs leading-6 text-zinc-500">
              ※特殊商品・危険物・法令上の管理が必要な商品は、
              取り扱い条件を個別に確認します。
            </p>

          </div>
        </section>

        {/* INTERNATIONAL */}
        <section
          id="international"
          aria-labelledby="international-heading"
          className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-24"
        >

          <div className={container}>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

              <div>

                <p className={labelDark}>
                  INTERNATIONAL FULFILLMENT
                </p>

                <h2
                  id="international-heading"
                  className={heading}
                >
                  海外から毎回発送するより、
                  <br />
                  <span className="text-amber-400">
                    日本に物流拠点を。
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-300">
                  海外から日本のお客様へ、
                  注文のたびに国際発送していませんか？
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-300">
                  商品をまとめて日本へ輸入し、
                  GAMIの大阪自社倉庫で保管。
                  注文が入るたびに日本国内から発送することで、
                  国際送料や通関に伴う負担、配送時間の改善を目指します。
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-300">
                  日本に倉庫を持たない海外企業様、
                  国内の輸入販売事業者様、
                  日本市場へ新規参入する企業様もご相談ください。
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2">

                  {[
                    "物流コストの見直し",
                    "国内在庫から発送",
                    "返品・交換対応",
                    "国内で検品・加工",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-white/15 bg-white/5 p-3 text-center text-xs font-bold leading-6"
                    >
                      <span className="mr-1 text-amber-400">
                        ✓
                      </span>
                      {item}
                    </div>
                  ))}

                </div>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                  <Link
                    href={contactHref}
                    className={button}
                  >
                    国内物流拠点を相談する →
                  </Link>

                  <Link
                    href="/international"
                    className={secondaryButton}
                  >
                    ENGLISH
                  </Link>

                </div>

              </div>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-7">

                <p className="text-xs font-bold tracking-widest text-amber-400">
                  JAPAN DOMESTIC FULFILLMENT
                </p>

                <div className="mt-5 space-y-2">

                  {[
                    {
                      title: "海外メーカー・海外倉庫",
                      text: "商品をまとめて日本へ輸送。",
                    },
                    {
                      title: "GAMI OSAKA BASE",
                      text: "大阪で入庫・保管・在庫管理。",
                    },
                    {
                      title: "日本国内での作業",
                      text: "検品・ラベル貼り・セット組み・梱包。",
                    },
                    {
                      title: "日本国内のお客様へ",
                      text: "注文に応じた個別発送・一斉発送。",
                    },
                  ].map((item, index) => (
                    <div key={item.title}>

                      <div
                        className={`rounded-xl border p-5 text-center ${
                          index === 1
                            ? "border-amber-500/50 bg-amber-500/10"
                            : "border-white/10 bg-black/30"
                        }`}
                      >

                        <p className="text-[10px] font-bold tracking-widest text-amber-400">
                          STEP 0{index + 1}
                        </p>

                        <h3 className="mt-2 text-base font-bold">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-xs leading-6 text-zinc-400">
                          {item.text}
                        </p>

                      </div>

                      {index < 3 && (
                        <p
                          aria-hidden="true"
                          className="py-2 text-center text-amber-400"
                        >
                          ↓
                        </p>
                      )}

                    </div>
                  ))}

                </div>
              </div>

            </div>

            <p className="mt-6 text-xs leading-6 text-zinc-400">
              ※一括輸入・国内保管による費用削減や配送時間の改善効果は、
              商品、物量、輸送条件、在庫回転率などによって異なります。
              輸出入・通関・特殊商品の取り扱いは、
              関係法令や条件を確認し、協力会社と連携してご案内します。
            </p>

          </div>
        </section>

        {/* 365 DAYS */}
        <section
          id="operations-365"
          aria-labelledby="operations-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>
                365-DAY OPERATIONS
              </p>

              <h2
                id="operations-heading"
                className={heading}
              >
                土日祝も、年末年始も。
                <br />
                発送を止めない365日対応。
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-600">
                ECサイトでは、休日にも注文が入ります。
                GAMIでは、土日祝や年末年始も見据えた出荷体制をご提案。
                お客様の事業に合わせた発送スケジュールを整えます。
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-7">

                {[
                  "休日のEC注文にも対応する出荷体制",
                  "ギフト・キャンペーン時期の発送",
                  "事前に取り決めた条件での即日出荷",
                  "継続的な商品保管・在庫管理",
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

              <p className="mt-5 text-xs leading-6 text-zinc-500">
                ※365日対応は24時間の受付・作業を意味するものではありません。
                出荷日、受付締切、当日出荷の条件、
                休日の作業体制や費用は案件ごとに取り決めます。
              </p>

              <Link
                href={contactHref}
                className={`${button} mt-6 w-full sm:w-auto`}
              >
                365日発送について相談する →
              </Link>

            </div>

            <figure className="overflow-hidden rounded-2xl border border-black/10">

              <img
                src="/images/seo-section-365-fulfillment.webp"
                alt="土日祝を含む365日発送対応のイメージ"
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

        {/* OSAKA ADVANTAGE */}
        <section className="bg-amber-50 py-14 sm:py-20">

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>
                THE OSAKA ADVANTAGE
              </p>

              <h2 className={heading}>
                大阪から、
                <br />
                届くまでを短く。
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-700">
                九州から関東まで、幅広いエリアへの配送を見据えた
                大阪の物流拠点。
                お客様の所在地や仕入先の場所だけでなく、
                商品のお届け先に合わせて物流拠点を選ぶことが重要です。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-700">
                GAMIの大阪倉庫を活用することで、
                配送時間や輸送ルートの改善を目指します。
              </p>

              <Link
                href="/#warehouse"
                className={`${button} mt-6 w-full sm:w-auto`}
              >
                大阪自社倉庫を見る →
              </Link>

            </div>

            <figure className="min-w-0">

              <img
                src="/images/osaka-leadtime-map-ja-v2.png"
                alt="大阪を起点とする九州・中国・四国・中部・関東方面の配送ルート概略図"
                width={2400}
                height={2000}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-2xl border border-amber-200"
              />

              <figcaption className="mt-3 text-xs leading-6 text-zinc-600">
                配送ルートの概略です。
                配送日数は配送会社、宛先、受付締切、商品条件、
                道路状況、天候などにより異なります。
              </figcaption>

            </figure>

          </div>
        </section>

        {/* ONE STOP */}
        <section className="py-14 sm:py-24">

          <div className={container}>

            <p className={label}>
              ONE-STOP LOGISTICS
            </p>

            <h2 className={heading}>
              商品撮影から発送まで、
              <br />
              まとめてGAMIへ。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              商品を別々の業者へ送り直す手間を減らすため、
              物流に関わる必要な工程をまとめてご相談いただけます。
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">

              {[
                "商品入庫",
                "検品・仕分け",
                "商品写真撮影",
                "内職・流通加工",
                "ギフト・セット組み",
                "保管・在庫管理",
                "梱包・発送",
                "返品・交換対応",
              ].map((item, index) => (
                <article
                  key={item}
                  className="rounded-xl border border-black/10 bg-white p-4 text-center sm:p-6"
                >

                  <p className="text-xs font-bold tracking-widest text-amber-700">
                    0{index + 1}
                  </p>

                  <h3 className="mt-3 text-sm font-bold leading-7 sm:text-base">
                    {item}
                  </h3>

                </article>
              ))}

            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              <Link
                href="/naishoku"
                className="rounded-2xl border border-black/10 bg-white p-6 transition hover:border-amber-400"
              >

                <p className={label}>
                  VALUE-ADDED SERVICES
                </p>

                <h3 className="mt-3 text-lg font-bold">
                  内職・検品・流通加工 →
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  セット組み・封入・シール貼り・タグ付けなど。
                  作業だけのご依頼も歓迎します。
                </p>

              </Link>

              <Link
                href="/warehouse"
                className="rounded-2xl border border-black/10 bg-white p-6 transition hover:border-amber-400"
              >

                <p className={label}>
                  WAREHOUSING
                </p>

                <h3 className="mt-3 text-lg font-bold">
                  商品保管・在庫管理 →
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  約100坪の大阪自社倉庫。
                  1坪からの小ロット保管をご相談ください。
                </p>

              </Link>

            </div>
          </div>
        </section>

        {/* WHY GAMI */}
        <section className="bg-white py-14 sm:py-24">

          <div className={container}>

            <p className={label}>WHY GAMI</p>

            <h2 className={heading}>
              GAMIが選ばれる理由
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {strengths.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-6"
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

        {/* CASE STUDIES */}
        <section className="py-14 sm:py-20">

          <div className={container}>

            <p className={label}>
              OUR EXPERIENCE
            </p>

            <h2 className={heading}>
              物流を変えると、
              <br />
              事業の動きが変わる。
            </h2>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">

                <img
                  src="/images/seo-case-apparel.webp"
                  alt="アパレル商品の梱包発送イメージ"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="p-6">

                  <p className="text-[10px] text-zinc-500">
                    画像はイメージです。
                  </p>

                  <p className="mt-3 text-xs font-bold text-amber-700">
                    CASE / アパレル販売事業者様
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-8">
                    届くまでの2日を、1日へ。
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    商品の組み合わせ作業と出荷を大阪で実施。
                    出荷拠点と運用を見直すことで、
                    従来2日かかっていた対象地域への配送を
                    翌日に短縮した事例です。
                  </p>

                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">

                <img
                  src="/images/seo-case-beauty.webp"
                  alt="美容商材の梱包と継続発送のイメージ"
                  width={1536}
                  height={1024}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover"
                />

                <div className="p-6">

                  <p className="text-[10px] text-zinc-500">
                    画像はイメージです。
                  </p>

                  <p className="mt-3 text-xs font-bold text-amber-700">
                    CASE / 美容関連事業者様
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-8">
                    365日対応で、日々の事業を支える。
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    継続的な出荷業務をGAMIへ委託。
                    365日を見据えた出荷体制と、
                    現場との細かな調整によって、
                    日々の事業運営をサポートしています。
                  </p>

                </div>
              </article>

            </div>

            <p className="mt-4 text-xs leading-6 text-zinc-500">
              ※配送日数や対応条件は各事例における内容です。
              すべての案件に同様の結果を保証するものではありません。
            </p>

            <Link
              href="/#case-studies"
              className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
            >
              その他の導入事例を見る →
            </Link>

          </div>
        </section>

        {/* WORKFLOW */}
        <section
          id="workflow"
          aria-labelledby="workflow-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>WORKFLOW</p>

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
          </div>
        </section>

        {/* QUOTATION */}
        <section className="bg-amber-50 py-14 sm:py-24">

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>
                LOGISTICS COST REVIEW
              </p>

              <h2 className={heading}>
                現在の物流費を、
                <br />
                見直しませんか？
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-700">
                現在ご利用中の物流会社との相見積もりも歓迎します。
                発送費だけでなく、
                保管料・検品料・作業料・梱包資材など、
                物流全体の費用と運用を見直すことで、
                お客様に適した物流体制をご提案します。
              </p>

              <Link
                href={contactHref}
                className={`${button} mt-7 w-full sm:w-auto`}
              >
                物流費の比較見積もりを依頼する →
              </Link>

            </div>

            <div className="rounded-2xl border border-amber-200 bg-white p-6 sm:p-8">

              <h3 className="text-lg font-bold">
                分かる範囲でお知らせください。
              </h3>

              <ul className="mt-5 space-y-3 text-sm leading-7">

                {[
                  "取り扱う商品の種類",
                  "商品サイズ・重量",
                  "月間発送件数・予定数量",
                  "保管量・商品点数",
                  "検品・セット組みの有無",
                  "ギフト包装・同梱物の有無",
                  "スポット・継続のご希望",
                  "希望納期・発送開始時期",
                  "現在の物流費・運賃（任意）",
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

              <p className="mt-5 rounded-xl bg-amber-50 p-4 text-xs font-bold leading-6 text-amber-900">
                詳細が決まっていない段階でも、
                お気軽にご相談ください。
              </p>

            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 py-14 sm:py-24"
        >

          <div className={container}>

            <p className={label}>FAQ</p>

            <h2
              id="faq-heading"
              className={heading}
            >
              よくある質問
            </h2>

            <div className="mt-8 space-y-3">

              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-black/10 bg-white p-5 sm:p-6"
                >

                  <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-3 font-bold leading-7 [&::-webkit-details-marker]:hidden">

                    <span className="shrink-0 text-lg font-bold text-amber-700">
                      Q.
                    </span>

                    <span className="min-w-0 flex-1 text-sm sm:text-base">
                      {item.question}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-2xl text-amber-700 transition group-open:rotate-45"
                    >
                      +
                    </span>

                  </summary>

                  <div className="mt-4 flex items-start gap-3 border-t border-black/10 pt-4">

                    <span className="shrink-0 text-base font-bold text-zinc-500">
                      A.
                    </span>

                    <p className="text-sm leading-8 text-zinc-600">
                      {item.answer}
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
