
import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle =
  "大阪の発送代行・EC物流・ギフト発送｜株式会社GAMI"

const pageDescription =
  "大阪府守口市の株式会社GAMI。発送代行・EC物流・ギフト発送・セット組み・小型商品の大量発送に対応。全国の企業様からご相談可能。物流費・配送スピード・相見積もりもご相談ください。"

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
    images: ["/images/seo-section-365-fulfillment.webp"],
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

const heading =
  "mt-3 text-[clamp(1.5rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"

const button =
  "inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400"

const contactHref = "/company#contact"

const services = [
  {
    english: "EC FULFILLMENT",
    title: "EC物流・発送代行",
    text: "注文に応じたピッキング・梱包・送り状作成・発送。日々のEC出荷をお任せいただけます。",
    image: "/images/seo-section-365-fulfillment.webp",
  },
  {
    english: "GIFT FULFILLMENT",
    title: "ギフト梱包・発送",
    text: "季節ギフト・記念品・ノベルティの詰め合わせ、包装、カード封入、個別発送。",
    image: null,
  },
  {
    english: "BULK SHIPPING",
    title: "スポット・大量発送",
    text: "キャンペーン商品・トレーディングカード・グッズなどの一斉発送。大量案件もご相談ください。",
    image: "/images/seo-section-japan-fulfillment.webp",
  },
  {
    english: "VALUE-ADDED SERVICES",
    title: "検品・セット組み",
    text: "袋詰め・シール貼り・特典封入・セット組みなど、発送前の作業にも対応します。",
    image: "/images/seo-case-inspection.webp",
  },
]

const products = [
  "アパレル・衣類",
  "帽子・アクセサリー",
  "化粧品・美容商材",
  "キャラクターグッズ",
  "トレーディングカード",
  "ノベルティ・販促品",
  "ギフト・記念品",
  "雑貨・小型EC商品",
]

const faqs = [
  {
    question: "単発の発送でも依頼できますか？",
    answer:
      "はい。スポット案件から毎日のEC発送まで、数量や納期に合わせてご提案します。",
  },
  {
    question: "大量発送にも対応できますか？",
    answer:
      "小型商品の数千件・数万件以上の発送もご相談ください。協力会社との連携を含め、対応体制を検討します。",
  },
  {
    question: "土日祝・年末年始も発送できますか？",
    answer:
      "365日の発送体制をご提案しています。出荷日や受付締切、当日出荷の条件は事前に取り決めます。",
  },
  {
    question: "他社の見積りと比較できますか？",
    answer:
      "もちろんです。現在のお見積りや物流費をもとに、作業内容や配送条件を確認してご提案します。",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gamigami.net/logistics#service",
  name: "発送代行・EC物流サービス",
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
    "流通加工",
  ],
}

export default function LogisticsPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950">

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
        <section className="bg-zinc-950 text-white">
          <div className={`${container} grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-center`}>

            <div className="min-w-0">

              <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
                SHIPPING &amp; EC FULFILLMENT
              </p>

              <h1 className="mt-5 text-[clamp(1.9rem,6vw,3.5rem)] font-black leading-[1.4] tracking-tight">
                <span className="block">発送代行・EC物流。</span>
                <span className="block text-amber-400">
                  早く、柔軟に。
                </span>
              </h1>

              <p className="mt-5 text-sm leading-8 text-zinc-300 sm:text-base">
                毎日のEC発送から、一度限りの大量発送まで。
                大阪の自社倉庫を拠点に、
                お客様の事業に合わせた物流をご提案します。
              </p>

              <p className="mt-4 text-sm font-bold text-white sm:text-base">
                全国どこからでもご相談ください。
              </p>

              <Link
                href={contactHref}
                className={`${button} mt-7 w-full sm:w-auto`}
              >
                ご相談・お見積り →
              </Link>

            </div>

            <figure className="overflow-hidden rounded-2xl border border-white/15">

              <img
                src="/images/seo-section-365-fulfillment.webp"
                alt="EC商品の梱包・発送代行イメージ"
                width={1536}
                height={1024}
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />

              <figcaption className="px-4 py-2 text-[10px] text-zinc-400">
                サービスイメージ
              </figcaption>

            </figure>

          </div>
        </section>

        <MetricsBar />

        {/* SERVICES */}
        <section
          id="services"
          className="scroll-mt-24 bg-white py-12 sm:py-16"
        >
          <div className={container}>

            <p className={label}>OUR SERVICES</p>

            <h2 className={heading}>
              対応サービス
            </h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              {services.map((item) => (
                <article
                  key={item.title}
                  className="min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9]"
                >

                  {item.image ? (
                    <figure>
                      <img
                        src={item.image}
                        alt={`${item.title}のイメージ`}
                        width={1536}
                        height={1024}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover"
                      />
                      <figcaption className="px-5 pt-2 text-[10px] text-zinc-500">
                        サービスイメージ
                      </figcaption>
                    </figure>
                  ) : (
                    <div className="flex aspect-[16/9] items-center justify-center bg-zinc-950">

                      <svg
                        viewBox="0 0 80 80"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-24 w-24 text-amber-400"
                        aria-hidden="true"
                      >
                        <rect x="12" y="31" width="56" height="13" rx="2" />
                        <path d="M17 44v25h46V44M40 31v38" />
                        <path d="M40 31C13 31 13 7 26 11c9 3 14 20 14 20ZM40 31C67 31 67 7 54 11c-9 3-14 20-14 20Z" />
                      </svg>

                    </div>
                  )}

                  <div className="p-5 sm:p-6">

                    <p className={label}>
                      {item.english}
                    </p>

                    <h3 className="mt-2 text-xl font-bold leading-8">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-600">
                      {item.text}
                    </p>

                  </div>

                </article>
              ))}

            </div>

            <p className="mt-6 text-sm leading-7 text-zinc-600">
              商品写真撮影・在庫管理・返品対応なども、
              必要な工程に合わせてご相談いただけます。
            </p>

            <Link
              href="/naishoku"
              className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
            >
              内職・検品・流通加工の詳細 →
            </Link>

          </div>
        </section>

        {/* SHIPPING SIZE */}
        <section
          id="shipping-size"
          className="scroll-mt-24 py-12 sm:py-16"
        >
          <div className={container}>

            <p className={label}>SHIPPING SIZE</p>

            <h2 className={heading}>
              小型商品の発送に強い。
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">

              {[
                "ネコポス",
                "ゆうパケット",
                "60サイズ",
                "80サイズ",
                "100サイズ",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-amber-200 bg-white px-3 py-5 text-center text-sm font-bold"
                >
                  {item}
                </div>
              ))}

            </div>

            <p className="mt-4 text-xs leading-6 text-zinc-500">
              配送方法・料金は商品のサイズ、重量、内容物、
              配送先や契約条件に合わせてご案内します。
            </p>

            <h3 className="mt-8 text-lg font-bold">
              主な取扱商品
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">

              {products.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-black/10 bg-white px-3 py-3 text-xs font-semibold leading-6 sm:text-sm"
                >
                  {item}
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* OSAKA ADVANTAGE */}
        <section className="bg-white py-12 sm:py-16">
          <div className={`${container} grid gap-7 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>OSAKA BASE</p>

              <h2 className={heading}>
                <span className="block">大阪から、</span>
                <span className="block">
                  届くまでを短く。
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-600">
                お客様の所在地に関係なく、
                全国から物流業務をご相談いただけます。
                大阪の立地を活かし、
                配送時間や輸送ルートの改善をご提案します。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-600">
                自社倉庫での在庫管理から発送まで。
                土日祝・年末年始を含む出荷体制もご相談ください。
              </p>

              <p className="mt-4 text-xs leading-6 text-zinc-500">
                出荷日・受付締切・作業条件は案件ごとに取り決めます。
              </p>

            </div>

            <figure>

              <img
                src="/images/osaka-leadtime-map-ja-v2.png"
                alt="大阪を拠点とした国内配送ルートの概略図"
                width={2400}
                height={2000}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl"
              />

              <figcaption className="mt-2 text-xs leading-6 text-zinc-500">
                配送日数は配送会社・地域・受付締切等によって異なります。
              </figcaption>

            </figure>

          </div>
        </section>

        {/* CASE STUDY */}
        <section className="py-12 sm:py-16">
          <div className={container}>

            <p className={label}>CASE STUDY</p>

            <h2 className={heading}>物流改善事例</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              <article className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6">

                <p className={label}>
                  CASE 01 / アパレル事業者様
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  届くまでの2日を、1日へ。
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  出荷拠点を大阪へ変更し、
                  対象地域への配送を翌日に短縮した事例です。
                </p>

              </article>

              <article className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6">

                <p className={label}>
                  CASE 02 / 美容関連事業者様
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  365日の出荷体制。
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  継続的な発送業務と日々の現場調整を通じて、
                  お客様の事業運営を支えています。
                </p>

              </article>

            </div>

            <p className="mt-3 text-xs leading-6 text-zinc-500">
              ※配送日数・対応条件は各事例における内容です。
            </p>

            <Link
              href="/#case-studies"
              className="mt-4 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
            >
              その他の導入事例 →
            </Link>

          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 bg-white py-12 sm:py-16"
        >
          <div className={container}>

            <p className={label}>FAQ</p>

            <h2 className={heading}>よくある質問</h2>

            <div className="mt-6 space-y-3">

              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-black/10 bg-[#fafaf9] p-4 sm:p-5"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold leading-7 [&::-webkit-details-marker]:hidden">

                    {item.question}

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-amber-700 group-open:rotate-45"
                    >
                      +
                    </span>

                  </summary>

                  <p className="mt-3 border-t border-black/10 pt-3 text-sm leading-7 text-zinc-600">
                    {item.answer}
                  </p>

                </details>
              ))}

            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section className="bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}>

            <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
              COST &amp; SPEED
            </p>

            <h2 className={heading}>
              <span className="block">コストも、スピードも。</span>
              <span className="block text-amber-400">
                まずはご相談ください。
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
              今の物流費を見直したい。
              もう少し早く商品を届けたい。
              そんなお悩みもお気軽にお聞かせください。
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-zinc-300">
              他社様のお見積りをお持ちでしたら、
              そちらをもとに比較・ご提案することも可能です。
            </p>

            <Link
              href={contactHref}
              className={`${button} mt-7 w-full sm:w-auto`}
            >
              無料お見積り・物流のご相談 →
            </Link>

          </div>
        </section>

      </main>

      <Footer />

    </div>
  )
}
