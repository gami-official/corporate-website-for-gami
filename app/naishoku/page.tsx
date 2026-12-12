
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

const pageTitle =
  "大阪の内職外注・検品代行・流通加工・セット組み｜株式会社GAMI"

const pageDescription =
  "大阪府守口市の株式会社GAMI。内職外注・検品代行・流通加工・袋詰め・シール貼り・セット組み・ギフト梱包・封入作業に対応。小ロットから大量案件、スポット・継続案件まで歓迎。作業のみの依頼も可能です。"

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "https://www.gamigami.net/naishoku",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://www.gamigami.net/naishoku",
    siteName: "株式会社GAMI",
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/seo-section-logistics-team.webp",
        width: 1536,
        height: 1024,
        alt: "大阪の内職外注・検品代行・流通加工サービス",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/seo-section-logistics-team.webp"],
  },
}

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const sectionLabel =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const sectionHeading =
  "mt-3 text-[clamp(1.6rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"

const primaryButton =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"

const secondaryButton =
  "inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-amber-400 hover:bg-white/10"

const contactHref = "/company#contact"

const workItems = [
  {
    number: "01",
    english: "KITTING & ASSEMBLY",
    title: "セット組み・アッセンブリ",
    image: "/images/seo-section-education-kitting.webp",
    alt: "複数商品のセット組み・アッセンブリ作業のイメージ",
    description:
      "複数の商品や付属品を指定の組み合わせでセット化。販売用セット、限定商品、販促品など、内容に合わせて作業します。",
    points: [
      "複数商品の詰め合わせ",
      "販売用セット・限定セット",
      "付属品・特典の同梱",
      "定期便・サブスク商品のセット組み",
    ],
  },
  {
    number: "02",
    english: "INSPECTION",
    title: "商品検品・仕分け",
    image: "/images/seo-case-inspection.webp",
    alt: "小型商品や化粧品容器の外観検品イメージ",
    description:
      "商品の外観・数量・品番・付属品などを確認。入荷時の検品から出荷前の確認まで、必要な工程をご相談いただけます。",
    points: [
      "外観・傷・汚れの確認",
      "数量・品番・カラーの確認",
      "良品・不良品の仕分け",
      "検品結果の管理・報告",
    ],
  },
  {
    number: "03",
    english: "PACKING & INSERTION",
    title: "袋詰め・封入作業",
    image: "/images/seo-warehouse-processing-clean.webp",
    alt: "袋詰め・封入・箱組立などの流通加工作業イメージ",
    description:
      "小型商品や印刷物の袋詰め、封筒への封入、販促物の同梱など。数量・資材・納期に合わせて作業体制をご提案します。",
    points: [
      "OPP袋への袋詰め",
      "封筒への封入・封緘",
      "説明書・案内状の同梱",
      "印刷物の丁合・折り作業",
    ],
  },
  {
    number: "04",
    english: "LABELING & TAGGING",
    title: "シール貼り・タグ付け",
    image: "/images/seo-section-logistics-team.webp",
    alt: "商品のラベル貼りやタグ付けなどの手作業イメージ",
    description:
      "商品やパッケージへのシール貼り、バーコードラベル、値札、タグ付けなど、販売前に必要な作業を承ります。",
    points: [
      "シール貼り・ラベル貼付",
      "バーコードラベルの貼付",
      "タグ付け・値札付け",
      "日本語ラベル貼付のご相談",
    ],
  },
  {
    number: "05",
    english: "GIFT PACKING",
    title: "ギフト梱包・ギフト発送",
    image: null,
    alt: "",
    description:
      "贈答品やギフトセット、企業向け記念品などのセット組み・包装・発送に対応。商品を受け取る方のことまで考えた梱包をご提案します。",
    points: [
      "ギフトボックスへの詰め合わせ",
      "季節ギフト・記念品",
      "メッセージカード・特典の同梱",
      "個別発送・一斉発送",
    ],
  },
  {
    number: "06",
    english: "BULK OPERATIONS",
    title: "大量内職・スポット作業",
    image: "/images/seo-section-japan-fulfillment.webp",
    alt: "小型商品の大量梱包・一斉発送のイメージ",
    description:
      "発売前の準備、キャンペーン、繁忙期など、一時的に大量の作業が必要な案件も歓迎。協力会社との連携を含めて対応体制を検討します。",
    points: [
      "小型商品の大量セット組み",
      "販促品・ノベルティの大量封入",
      "短期・繁忙期の作業代行",
      "発売日・イベントに合わせた作業",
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
  "印刷物・紙製品",
  "教材・パンフレット",
  "ギフト・詰め合わせ商品",
  "その他の小型EC商品",
]

const customers = [
  "EC事業者・D2Cブランド",
  "アパレルメーカー",
  "化粧品・雑貨メーカー",
  "キャラクターグッズ関連企業",
  "広告代理店・販促会社",
  "印刷会社",
  "ノベルティ制作会社",
  "商社・輸入販売事業者",
  "物流会社・倉庫会社",
]

const strengths = [
  {
    number: "01",
    title: "作業だけの依頼も歓迎。",
    description:
      "保管や発送の契約は必要ありません。検品だけ、袋詰めだけ、セット組みだけなど、必要な工程をご依頼いただけます。",
  },
  {
    number: "02",
    title: "スポットも、継続も。",
    description:
      "一度限りの単発案件から、毎月発生する継続的な作業まで。事業の状況に合わせた外注をご相談いただけます。",
  },
  {
    number: "03",
    title: "小型商品の大量案件にも。",
    description:
      "小型商品に特化した物流体制と協力会社との連携を活かし、数量・納期に応じた作業体制をご提案します。",
  },
  {
    number: "04",
    title: "相談する相手と現場が近い。",
    description:
      "ご相談から実際の作業まで、現場との距離が近いことがGAMIの強みです。細かなご要望や作業方法の変更にも向き合います。",
  },
  {
    number: "05",
    title: "保管・撮影・発送まで一括で。",
    description:
      "商品写真撮影、検品、流通加工、保管、発送までまとめてご相談いただけます。複数の業者に手配する負担を軽減します。",
  },
  {
    number: "06",
    title: "大阪の自社倉庫を物流拠点に。",
    description:
      "大阪府守口市の約100坪の自社倉庫を拠点に、1坪からの保管と365日の発送対応を組み合わせた物流をご提案します。",
  },
]

const workflow = [
  {
    number: "01",
    title: "お問い合わせ",
    description:
      "商品・作業内容・数量・希望納期を分かる範囲でお知らせください。",
  },
  {
    number: "02",
    title: "作業条件の確認",
    description:
      "商品仕様・資材・品質基準・納品方法などを確認します。必要に応じてサンプルをご用意いただきます。",
  },
  {
    number: "03",
    title: "お見積り・ご提案",
    description:
      "作業内容・数量・納期に合わせて、費用と作業の進め方をご提案します。",
  },
  {
    number: "04",
    title: "商品・資材の入荷",
    description:
      "お客様や仕入先から商品・資材を受け入れ、取り決めた条件を確認します。",
  },
  {
    number: "05",
    title: "作業・品質確認",
    description:
      "指定された手順・品質基準に沿って、検品・セット組み・流通加工などを実施します。",
  },
  {
    number: "06",
    title: "納品・保管・発送",
    description:
      "作業完了後は指定先への納品、GAMIでの継続保管、個別発送など、ご契約内容に合わせて対応します。",
  },
]

const faqs = [
  {
    question: "内職や検品だけの依頼でも大丈夫ですか？",
    answer:
      "はい。保管や発送を伴わない作業のみのご依頼も歓迎しています。袋詰め、シール貼り、セット組み、検品など、必要な工程だけをご相談いただけます。",
  },
  {
    question: "一度限りのスポット案件でも依頼できますか？",
    answer:
      "はい。単発案件、短期案件、キャンペーン、繁忙期のみの作業なども歓迎しています。作業内容・数量・納期を確認して対応可否をご案内します。",
  },
  {
    question: "小ロットでも依頼できますか？",
    answer:
      "小ロットからご相談いただけます。最低作業料金や受託条件は、商品や作業内容によって異なりますので、お気軽にお問い合わせください。",
  },
  {
    question: "数万個以上の大量案件も相談できますか？",
    answer:
      "はい。小型商品の大量内職・大量封入・セット組み・一斉発送も積極的にご相談を承ります。協力会社との連携も含め、数量や納期に応じて対応体制を検討します。",
  },
  {
    question: "ギフト包装や詰め合わせも依頼できますか？",
    answer:
      "はい。ギフトセット、販促品、記念品、季節商品のセット組み・包装・発送をご相談いただけます。特殊な包装方法や資材については、仕様を確認してご案内します。",
  },
  {
    question: "物流会社からの作業外注も可能ですか？",
    answer:
      "はい。同業の物流会社様・倉庫会社様からの内職、検品、流通加工、セット組みなどの外注依頼も歓迎しています。",
  },
  {
    question: "海外から輸入する商品の作業も依頼できますか？",
    answer:
      "はい。輸入後の商品受け入れ、検品、ラベル貼り、セット組み、保管、日本国内発送をご相談いただけます。輸出入手配や許認可が必要な作業は、条件を確認のうえ協力会社と連携します。",
  },
  {
    question: "化粧品の検品やセット組みは可能ですか？",
    answer:
      "化粧品容器や美容商材の検品、セット組み、梱包、発送をご相談いただけます。化粧品製造業の許可が必要な作業については、同一倉庫内の許可保有会社と連携し、許可範囲に応じてご案内します。",
  },
  {
    question: "商品写真撮影も一緒に依頼できますか？",
    answer:
      "はい。商品写真撮影もご相談いただけます。撮影内容、必要なカット数、画像の用途、納品形式などを確認してお見積りします。",
  },
  {
    question: "現在の外注先との相見積もりは可能ですか？",
    answer:
      "はい。相見積もりも歓迎しています。現在の作業内容、数量、単価、品質基準などをお知らせいただければ、比較しやすい条件でご提案します。",
  },
  {
    question: "作業後にそのまま発送してもらえますか？",
    answer:
      "はい。作業後の商品保管、梱包、送り状作成、個別発送、一斉発送までご相談いただけます。発送はネコポス・ゆうパケットなどの小型配送や、60・80・100サイズを中心に対応方法をご提案します。",
  },
  {
    question: "土日祝の作業や発送は可能ですか？",
    answer:
      "365日の発送対応体制を活かし、土日祝を含む運用をご相談いただけます。作業日、出荷日、受付締切、費用などは案件ごとに事前に取り決めます。",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gamigami.net/naishoku#service",
  name: "内職外注・検品代行・流通加工サービス",
  description: pageDescription,
  url: "https://www.gamigami.net/naishoku",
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
    "内職作業代行",
    "検品代行",
    "流通加工",
    "セット組み",
    "袋詰め",
    "封入作業",
    "ラベル貼付",
    "ギフト梱包",
    "発送代行",
  ],
}

export default function NaishokuPage() {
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

                <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
                  KITTING / INSPECTION / VALUE-ADDED SERVICES
                </p>

                <div className="mt-5 inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2 text-xs font-bold text-amber-200">
                  法人・事業者様向けの作業代行
                </div>

                <h1 className="mt-6 text-[clamp(2rem,6.7vw,3.8rem)] font-black leading-[1.35] tracking-tight">
                  内職・検品・流通加工。
                  <br />
                  <span className="text-amber-400">
                    そのひと手間を、
                    <br />
                    GAMIに。
                  </span>
                </h1>

                <p className="mt-6 text-base font-bold leading-8 sm:text-xl">
                  セット組み・袋詰め・シール貼り・
                  ギフト梱包まで。
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
                  大阪府守口市の自社倉庫を拠点に、
                  小型商品の内職・検品・流通加工を承ります。
                  スポットから継続案件まで、
                  必要な作業を、必要な分だけ。
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">

                  {[
                    "作業だけでもOK",
                    "スポット案件歓迎",
                    "継続案件歓迎",
                    "大量案件も相談可能",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-center text-xs font-bold leading-5 text-white"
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
                    className={primaryButton}
                  >
                    内職・検品のお見積り
                    <span aria-hidden="true">↗</span>
                  </Link>

                  <a
                    href="#work-items"
                    className={secondaryButton}
                  >
                    対応作業を見る
                  </a>

                </div>

                <p className="mt-4 text-xs leading-6 text-zinc-400">
                  数量や納期が未定の段階でもご相談いただけます。
                  相見積もりも歓迎します。
                </p>

              </div>

              <figure className="min-w-0 overflow-hidden rounded-2xl border border-white/15">

                <img
                  src="/images/seo-section-logistics-team.webp"
                  alt="内職・検品・セット組み・流通加工の作業イメージ"
                  width={1536}
                  height={1024}
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-[4/3] w-full object-cover"
                />

                <figcaption className="bg-black/80 px-4 py-3 text-[10px] leading-5 text-zinc-400">
                  サービス内容を表現したイメージです。
                </figcaption>

              </figure>

            </div>
          </div>
        </section>

        {/* GAMI METRICS */}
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
                  label: "大阪自社倉庫・約",
                },
                {
                  value: "1",
                  unit: "坪〜",
                  label: "小ロット保管",
                },
                {
                  value: "365",
                  unit: "日",
                  label: "土日祝も発送対応",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="px-1 text-center sm:px-5"
                >
                  <p className="whitespace-nowrap text-[clamp(1.9rem,6vw,3.6rem)] font-bold leading-none tracking-tight">
                    {item.value}
                    <span className="ml-1 text-xs font-bold text-amber-400 sm:text-lg">
                      {item.unit}
                    </span>
                  </p>

                  <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-sm">
                    {item.label}
                  </p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* PAGE NAVIGATION */}
        <nav
          aria-label="内職・流通加工ページ内の案内"
          className="border-b border-black/10 bg-white"
        >
          <div className={`${container} flex flex-wrap gap-2 py-4`}>

            {[
              ["#work-items", "対応作業"],
              ["#gift", "ギフト・セット組み"],
              ["#spot", "スポット・大量案件"],
              ["#products", "取扱商品"],
              ["#photography", "商品撮影"],
              ["#international", "輸入商品の作業"],
              ["#workflow", "ご利用の流れ"],
              ["#faq", "よくある質問"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="inline-flex min-h-[44px] items-center rounded-full border border-black/10 px-3 py-2 text-xs font-bold text-zinc-700 transition hover:border-amber-400 hover:bg-amber-50 sm:px-4"
              >
                {label}
              </a>
            ))}

          </div>
        </nav>

        {/* WORK ONLY */}
        <section className="bg-white py-12 sm:py-20">

          <div className={container}>

            <p className={sectionLabel}>
              FLEXIBLE OUTSOURCING
            </p>

            <h2 className={sectionHeading}>
              保管や発送は不要。
              <br />
              <span className="text-amber-700">
                作業だけのご依頼も大歓迎。
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              「倉庫はすでにあるけれど、作業する人手が足りない」
              「発売前に商品をまとめてセット組みしたい」
              「検品だけを外注したい」。
              GAMIは、物流のすべてを委託していただく必要はありません。
              お困りの工程だけ、柔軟にご相談いただけます。
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {[
                "検品だけ",
                "セット組みだけ",
                "シール貼りだけ",
                "袋詰め・封入だけ",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-center text-sm font-bold"
                >
                  <span className="mr-2 text-amber-700">
                    ✓
                  </span>
                  {item}
                </div>
              ))}

            </div>

            <Link
              href={contactHref}
              className={`${primaryButton} mt-7 w-full sm:w-auto`}
            >
              作業だけのお見積りを依頼する →
            </Link>

          </div>
        </section>

        {/* WORK ITEMS */}
        <section
          id="work-items"
          aria-labelledby="work-heading"
          className="scroll-mt-24 py-14 sm:py-24"
        >

          <div className={container}>

            <p className={sectionLabel}>OUR SERVICES</p>

            <h2
              id="work-heading"
              className={sectionHeading}
            >
              内職・検品・流通加工の
              <br />
              対応サービス
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              小型商品の販売準備から発送前の作業まで。
              商品特性、数量、品質基準、ご希望の納期に合わせて
              作業内容をご提案します。
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {workItems.map((item) => (
                <article
                  key={item.number}
                  className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white"
                >

                  {item.image && (
                    <figure>

                      <img
                        src={item.image}
                        alt={item.alt}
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
                  )}

                  {!item.image && (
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
                        <rect
                          x="12"
                          y="31"
                          width="56"
                          height="13"
                          rx="2"
                        />
                        <path d="M17 44v25h46V44M40 31v38" />
                        <path d="M40 31C13 31 13 7 26 11c9 3 14 20 14 20ZM40 31C67 31 67 7 54 11c-9 3-14 20-14 20Z" />
                      </svg>

                      <p className="mt-4 text-xs font-bold tracking-[0.18em] text-amber-400">
                        GIFT FULFILLMENT
                      </p>

                      <p className="mt-2 text-lg font-bold">
                        大切な贈り物を、丁寧に。
                      </p>

                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-5 sm:p-6">

                    <p className="text-[10px] font-bold tracking-[0.12em] text-amber-700">
                      {item.number} / {item.english}
                    </p>

                    <h3 className="mt-3 text-xl font-bold leading-8">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-zinc-600">
                      {item.description}
                    </p>

                    <ul className="mb-5 mt-5 space-y-2">

                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs leading-6 text-zinc-700 sm:text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-bold text-amber-700"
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
                      この作業について相談する →
                    </Link>

                  </div>
                </article>
              ))}

            </div>
          </div>
        </section>

        {/* GIFT & KITTING */}
        <section
          id="gift"
          aria-labelledby="gift-heading"
          className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-24"
        >

          <div className={container}>

            <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">

              <div>

                <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
                  GIFT PACKING &amp; ASSEMBLY
                </p>

                <h2
                  id="gift-heading"
                  className={sectionHeading}
                >
                  ひと手間かかる物流こそ、
                  <br />
                  <span className="text-amber-400">
                    GAMIへ。
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-300 sm:text-base">
                  ギフトセット、販促品、限定グッズ、
                  化粧品の詰め合わせなど。
                  一つの商品を発送するだけではなく、
                  複数の商品を組み合わせて価値を届ける作業も、
                  GAMIにお任せください。
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-300">
                  商品のセット組みから包装、カードの封入、
                  梱包・送り状作成・個別発送まで。
                  必要な工程を組み合わせてご依頼いただけます。
                </p>

                <Link
                  href={contactHref}
                  className={`${primaryButton} mt-7 w-full sm:w-auto`}
                >
                  ギフト・セット組みを相談する →
                </Link>

              </div>

              <div className="grid gap-3 sm:grid-cols-2">

                {[
                  {
                    title: "企業向けギフト",
                    text: "記念品・周年記念・贈答品の詰め合わせと発送。",
                  },
                  {
                    title: "季節限定ギフト",
                    text: "お中元・お歳暮・母の日・クリスマスなどの短期案件。",
                  },
                  {
                    title: "化粧品・美容セット",
                    text: "販売用セット・限定商品・サンプルの同梱作業。",
                  },
                  {
                    title: "キャンペーン・販促品",
                    text: "ノベルティや景品、特典付き商品のセット組み。",
                  },
                  {
                    title: "アニメ・キャラクターグッズ",
                    text: "複数グッズの組み合わせ、封入、限定セットの梱包。",
                  },
                  {
                    title: "定期便・サブスク",
                    text: "毎月のセット組み、梱包、継続的な発送代行。",
                  },
                ].map((item) => (
                  <article
                    key={item.title}
                    className="rounded-xl border border-white/15 bg-white/5 p-5"
                  >

                    <h3 className="text-base font-bold leading-7 text-amber-300">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-7 text-zinc-300 sm:text-sm">
                      {item.text}
                    </p>

                  </article>
                ))}

              </div>
            </div>

            <p className="mt-6 text-xs leading-6 text-zinc-400">
              ※包装方法・資材・取り扱い条件については、
              商品仕様を確認のうえご案内します。
            </p>

          </div>
        </section>

        {/* SPOT & BULK */}
        <section
          id="spot"
          aria-labelledby="spot-heading"
          className="scroll-mt-24 bg-amber-50 py-14 sm:py-20"
        >

          <div className={container}>

            <p className={sectionLabel}>
              SPOT &amp; BULK OPERATIONS
            </p>

            <h2
              id="spot-heading"
              className={sectionHeading}
            >
              1回だけでも、毎月でも。
              <br />
              大量作業もご相談ください。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-700">
              一時的な人手不足や、急な受注の増加、
              商品発売前の作業など。
              必要な時だけ物流業務を外注できることも、
              GAMIの強みです。
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">

              {[
                {
                  title: "スポット・短期案件",
                  text: "単発の検品、イベント前のセット組み、急な封入作業など、一度限りのご依頼も歓迎します。",
                },
                {
                  title: "継続・定期案件",
                  text: "毎週・毎月発生する作業、EC商品の販売準備、定期便のセット組みなど、継続的な外注をご相談いただけます。",
                },
                {
                  title: "小型商品の大量案件",
                  text: "数千個・数万個以上の作業もご相談ください。数量、納期、作業難易度を確認し、協力会社との連携を含めて体制を検討します。",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-amber-200 bg-white p-6"
                >

                  <h3 className="text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    {item.text}
                  </p>

                </article>
              ))}

            </div>

            <div className="mt-6 rounded-2xl border border-amber-300 bg-white p-5 sm:p-7">

              <h3 className="text-lg font-bold">
                物流会社・倉庫会社様からの外注依頼も歓迎。
              </h3>

              <p className="mt-3 text-sm leading-8 text-zinc-600">
                自社倉庫では対応しきれない内職・検品・流通加工、
                繁忙期の作業、特殊なセット組みなど。
                同業の物流会社様からの業務委託についても、
                お気軽にご相談ください。
              </p>

              <Link
                href={contactHref}
                className={`${primaryButton} mt-5 w-full sm:w-auto`}
              >
                スポット・大量作業を相談する →
              </Link>

            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section
          id="products"
          aria-labelledby="products-heading"
          className="scroll-mt-24 bg-white py-14 sm:py-24"
        >

          <div className={container}>

            <p className={sectionLabel}>
              PRODUCTS &amp; INDUSTRIES
            </p>

            <h2
              id="products-heading"
              className={sectionHeading}
            >
              小型商品を中心に、
              <br />
              幅広い商材に対応。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              GAMIは小型商品を中心とした物流会社です。
              商品の種類や作業条件に合わせて、
              検品・流通加工・梱包などをご相談いただけます。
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

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">

              {[
                {
                  src: "/images/seo-case-apparel.webp",
                  alt: "アパレル商品の取り扱いイメージ",
                  label: "アパレル・服飾小物",
                },
                {
                  src: "/images/seo-case-beauty.webp",
                  alt: "化粧品・美容商品の取り扱いイメージ",
                  label: "化粧品・美容商材",
                },
                {
                  src: "/images/seo-section-education-kitting.webp",
                  alt: "教材や印刷物のセット組みイメージ",
                  label: "教材・印刷物",
                },
              ].map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-xl border border-black/10 bg-white"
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

                  <figcaption className="p-3 text-xs font-bold leading-5">
                    {item.label}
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

            <div className="mt-10 border-t border-black/10 pt-8">

              <h3 className="text-xl font-bold">
                このような企業様からのご依頼を歓迎します。
              </h3>

              <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">

                {customers.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-black/10 px-4 py-3 text-sm font-medium"
                  >
                    <span className="mr-2 text-amber-700">
                      ✓
                    </span>
                    {item}
                  </div>
                ))}

              </div>
            </div>
          </div>
        </section>

        {/* PHOTOGRAPHY */}
        <section
          id="photography"
          aria-labelledby="photography-heading"
          className="scroll-mt-24 py-14 sm:py-20"
        >

          <div className={container}>

            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">

              <div className="grid lg:grid-cols-2 lg:items-center">

                <div className="p-6 sm:p-10">

                  <p className={sectionLabel}>
                    PRODUCT PHOTOGRAPHY
                  </p>

                  <h2
                    id="photography-heading"
                    className={sectionHeading}
                  >
                    商品撮影から発送まで、
                    <br />
                    ワンストップで。
                  </h2>

                  <p className="mt-5 text-sm leading-8 text-zinc-600">
                    ECサイトへの掲載や商品紹介に使用する
                    商品写真撮影も承ります。
                    検品やセット組みとあわせて依頼することで、
                    商品を別の業者へ送り直す手間を減らせます。
                  </p>

                  <ul className="mt-5 space-y-3 text-sm leading-7">

                    {[
                      "ECサイト掲載用の商品撮影",
                      "アパレル・雑貨の商品撮影",
                      "ギフト・セット商品の撮影",
                      "物流業務との一括委託",
                    ].map((item) => (
                      <li key={item}>
                        <span className="mr-2 font-bold text-amber-700">
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}

                  </ul>

                  <Link
                    href={contactHref}
                    className={`${primaryButton} mt-7 w-full sm:w-auto`}
                  >
                    商品写真撮影を相談する →
                  </Link>

                </div>

                <div className="flex min-h-[260px] flex-col items-center justify-center bg-zinc-950 p-8 text-center text-white sm:min-h-[340px]">

                  <svg
                    viewBox="0 0 100 100"
                    className="h-24 w-24 text-amber-400"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect
                      x="10"
                      y="29"
                      width="80"
                      height="52"
                      rx="8"
                    />
                    <path d="M32 29l7-13h22l7 13" />
                    <circle cx="50" cy="55" r="16" />
                    <path d="M76 40h4" />
                  </svg>

                  <p className="mt-6 text-xs font-bold tracking-[0.2em] text-amber-400">
                    PRODUCT PHOTOGRAPHY
                  </p>

                  <p className="mt-3 text-xl font-bold">
                    商品の魅力を、届ける準備。
                  </p>

                </div>

              </div>
            </div>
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

                <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
                  INTERNATIONAL FULFILLMENT
                </p>

                <h2
                  id="international-heading"
                  className={sectionHeading}
                >
                  海外からまとめて日本へ。
                  <br />
                  <span className="text-amber-400">
                    日本で加工し、日本から発送。
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-300">
                  海外から日本のお客様へ毎回個別に発送するのではなく、
                  まとめて輸入した商品を大阪のGAMIで保管。
                  国内で検品・ラベル貼り・セット組みを行い、
                  注文に応じて日本国内へ発送する物流体制をご提案します。
                </p>

                <p className="mt-4 text-sm leading-8 text-zinc-300">
                  海外企業様の日本国内物流拠点として、
                  また国内の輸入販売事業者様の外注先として、
                  物流コストや配送時間の改善を目指します。
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">

                  <Link
                    href={contactHref}
                    className={primaryButton}
                  >
                    輸入商品の作業を相談する →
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

                {[
                  {
                    title: "海外から一括輸入",
                    text: "海外のメーカー・仕入先から商品をまとめて日本へ。",
                  },
                  {
                    title: "GAMI大阪倉庫",
                    text: "入庫・保管・検品・在庫管理。",
                  },
                  {
                    title: "日本国内での流通加工",
                    text: "ラベル貼り・セット組み・梱包・商品撮影。",
                  },
                  {
                    title: "日本国内への個別発送",
                    text: "注文に応じた出荷・契約条件に沿った返品対応。",
                  },
                ].map((item, index) => (
                  <div key={item.title}>

                    <div className="rounded-xl border border-white/10 bg-black/30 p-4">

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
                      <div
                        aria-hidden="true"
                        className="py-2 text-center text-amber-400"
                      >
                        ↓
                      </div>
                    )}

                  </div>
                ))}

              </div>
            </div>

            <p className="mt-6 text-xs leading-6 text-zinc-400">
              ※輸出入・通関・特殊商品の取り扱いは、
              関係法令や商品条件を確認し、
              必要に応じて協力会社と連携します。
            </p>

          </div>
        </section>

        {/* COSMETICS */}
        <section
          id="cosmetics"
          className="scroll-mt-24 bg-white py-14 sm:py-20"
        >

          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={sectionLabel}>
                COSMETICS &amp; BEAUTY
              </p>

              <h2 className={sectionHeading}>
                化粧品・美容商材の
                <br />
                検品・セット組みにも。
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-600">
                化粧品容器の外観検品、商品の数量確認、
                美容商材のセット組み、
                ギフトセットの梱包・発送など。
                商品ごとの品質基準や作業条件に沿った
                対応をご相談いただけます。
              </p>

              <p className="mt-4 text-xs leading-7 text-zinc-500">
                化粧品製造業（包装・表示・保管）の許可は
                同一倉庫内の協力会社が保有しています。
                許可が必要な工程は、作業内容と許可範囲を
                確認のうえ対応をご案内します。
              </p>

              <Link
                href="/company?inquiry=beauty#contact"
                className={`${primaryButton} mt-6 w-full sm:w-auto`}
              >
                化粧品・美容商材の作業を相談する →
              </Link>

            </div>

            <figure className="overflow-hidden rounded-2xl border border-black/10">

              <img
                src="/images/seo-case-inspection.webp"
                alt="化粧品容器の商品検品と品質確認のイメージ"
                width={1536}
                height={1024}
                loading="lazy"
                decoding="async"
                className="aspect-[3/2] w-full object-cover"
              />

              <figcaption className="p-3 text-xs text-zinc-500">
                画像はサービスのイメージです。
              </figcaption>

            </figure>
          </div>
        </section>

        {/* FULFILLMENT */}
        <section
          id="fulfillment"
          className="scroll-mt-24 py-14 sm:py-20"
        >

          <div className={container}>

            <p className={sectionLabel}>
              ONE-STOP FULFILLMENT
            </p>

            <h2 className={sectionHeading}>
              作業が終わったら、
              <br />
              そのまま全国へ発送。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              内職・検品・流通加工が完了した商品を、
              GAMIでそのまま保管し、
              必要なタイミングで発送することも可能です。
              作業場所から別の物流拠点へ移動する手間を減らし、
              効率的な物流体制をご提案します。
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-5">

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
              ※発送方法は商品サイズ・重量・内容物・配送条件に応じて選定します。
              各配送サービスの利用可否は個別に確認します。
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              <Link
                href="/logistics"
                className="rounded-2xl border border-black/10 bg-white p-6 transition hover:border-amber-400"
              >
                <p className={sectionLabel}>
                  FULFILLMENT
                </p>
                <h3 className="mt-3 text-lg font-bold">
                  発送代行・EC物流 →
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  ギフト発送・個別発送・一斉発送・365日対応。
                </p>
              </Link>

              <Link
                href="/warehouse"
                className="rounded-2xl border border-black/10 bg-white p-6 transition hover:border-amber-400"
              >
                <p className={sectionLabel}>
                  WAREHOUSING
                </p>
                <h3 className="mt-3 text-lg font-bold">
                  1坪からの保管・在庫管理 →
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  大阪の約100坪の自社倉庫を物流拠点に。
                </p>
              </Link>

            </div>
          </div>
        </section>

        {/* WHY GAMI */}
        <section className="bg-white py-14 sm:py-24">

          <div className={container}>

            <p className={sectionLabel}>WHY GAMI</p>

            <h2 className={sectionHeading}>
              GAMIの内職・検品・
              <br />
              流通加工が選ばれる理由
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
                    {item.description}
                  </p>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="py-14 sm:py-20">

          <div className={container}>

            <p className={sectionLabel}>
              OUR EXPERIENCE
            </p>

            <h2 className={sectionHeading}>
              品質にも、納期にも。
              <br />
              一つひとつの作業に向き合う。
            </h2>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">

              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">

                <img
                  src="/images/seo-case-inspection.webp"
                  alt="化粧品容器の検品作業イメージ"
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
                    CASE / 化粧品メーカー様
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-8">
                    急な容器検品にも、納期を意識して対応。
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    急ぎの化粧品容器検品をご依頼いただき、
                    求められる品質基準を確認しながら作業を実施。
                    必要な納期に間に合わせた事例です。
                  </p>

                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">

                <img
                  src="/images/seo-case-apparel.webp"
                  alt="アパレル商品の仕分けと梱包イメージ"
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
                    CASE / アパレル事業者様
                  </p>

                  <h3 className="mt-3 text-xl font-bold leading-8">
                    商品の組み合わせから発送まで。
                  </h3>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    サイズやカラーなどに応じた商品組み合わせと発送を
                    大阪で実施。
                    出荷体制を見直すことで、
                    対象地域への配送時間短縮につなげた事例です。
                  </p>

                </div>
              </article>

            </div>

            <Link
              href="/#case-studies"
              className="mt-6 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
            >
              GAMIの導入事例をもっと見る →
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

            <p className={sectionLabel}>WORKFLOW</p>

            <h2
              id="workflow-heading"
              className={sectionHeading}
            >
              ご利用の流れ
            </h2>

            <p className="mt-5 text-sm leading-8 text-zinc-600">
              初めての外注でも、現在の委託先からの切り替えでも。
              まずは作業内容をお聞かせください。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {workflow.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-6"
                >

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-950 text-sm font-bold text-amber-400">
                    {item.number}
                  </div>

                  <h3 className="mt-4 text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.description}
                  </p>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* QUOTATION */}
        <section className="bg-amber-50 py-14 sm:py-20">

          <div className={container}>

            <div className="grid gap-7 lg:grid-cols-2 lg:items-center">

              <div>

                <p className={sectionLabel}>
                  REQUEST A QUOTE
                </p>

                <h2 className={sectionHeading}>
                  今の作業費・物流費を
                  <br />
                  見直しませんか？
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-700">
                  現在ご利用中の外注先との相見積もりも歓迎します。
                  単純な作業単価だけでなく、
                  検品・加工・保管・発送までの物流全体を考え、
                  お客様に合った運用をご提案します。
                </p>

                <Link
                  href={contactHref}
                  className={`${primaryButton} mt-6 w-full sm:w-auto`}
                >
                  比較見積もりを相談する →
                </Link>

              </div>

              <div className="rounded-2xl border border-amber-200 bg-white p-6 sm:p-8">

                <h3 className="text-lg font-bold">
                  分かる範囲でお知らせください。
                </h3>

                <ul className="mt-5 space-y-3 text-sm leading-7">

                  {[
                    "商品の種類・サイズ",
                    "希望する作業内容",
                    "予定数量・月間作業数量",
                    "スポットまたは継続",
                    "希望納期・作業開始時期",
                    "保管・発送の有無",
                    "現在の作業単価・見積金額（任意）",
                    "品質基準・作業手順（任意）",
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

                <p className="mt-5 rounded-lg bg-amber-50 p-4 text-xs font-bold leading-6 text-amber-900">
                  詳細が決まっていなくても大丈夫です。
                  まずはご相談ください。
                </p>

              </div>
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

            <p className={sectionLabel}>FAQ</p>

            <h2
              id="faq-heading"
              className={sectionHeading}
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
