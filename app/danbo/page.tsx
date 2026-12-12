
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import {
  ArrowRight,
  Package,
  Ruler,
  Boxes,
  Truck,
  CheckCircle2,
} from "lucide-react"

export const metadata: Metadata = {
  title: {
    absolute:
      "大阪の法人向け段ボール・梱包資材見積り｜株式会社GAMI",
  },
  description:
    "大阪の法人向け段ボール・梱包資材のお見積り。ミリ単位のサイズ指定、オーダー段ボール、梱包資材費・物流費の見直し。株式会社GAMIは梱包・流通加工・発送代行までまとめてご相談いただけます。",
  alternates: {
    canonical: "/danbo",
  },
  openGraph: {
    title:
      "大阪の法人向け段ボール・梱包資材見積り｜株式会社GAMI",
    description:
      "段ボールの相見積もり歓迎。梱包資材から物流業務までまとめてご相談ください。",
    url: "/danbo",
    type: "website",
    images: ["/ogp.jpg"],
  },
}

const contactHref = "/company?inquiry=cardboard#contact"

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const eyebrow =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const heading =
  "mt-3 text-[clamp(1.6rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"

const primaryButton =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 active:scale-[0.98]"

const features = [
  {
    icon: Ruler,
    title: "ミリ単位のサイズ指定",
    description:
      "商品の大きさや梱包方法に合わせた段ボールをご提案します。細かなサイズ指定もご相談ください。",
  },
  {
    icon: Package,
    title: "大阪の法人向け対応",
    description:
      "大阪の法人・事業者様を対象に、段ボールや梱包資材のお見積りを承ります。",
  },
  {
    icon: Boxes,
    title: "梱包資材費の見直し",
    description:
      "現在使用している段ボールのサイズ・仕様・購入数量・単価をもとに、相見積もりをご提案します。",
  },
  {
    icon: Truck,
    title: "物流業務まで一括相談",
    description:
      "段ボールだけでなく、内職・検品・セット組み・梱包・倉庫保管・発送代行までご相談いただけます。",
  },
]

const useCases = [
  "現在の段ボール購入単価を見直したい",
  "商品に合ったサイズの段ボールを作りたい",
  "梱包時の余分なスペースを減らしたい",
  "配送サイズや梱包方法を見直したい",
  "ギフト発送用の箱を相談したい",
  "EC商品の梱包資材を見直したい",
  "複数種類の段ボールをまとめて相談したい",
  "梱包資材と発送代行をまとめて依頼したい",
]

const quoteItems = [
  {
    title: "段ボールのサイズ",
    description: "長さ・幅・高さ、内寸または外寸",
  },
  {
    title: "形状・材質・強度",
    description: "現在の箱の仕様や使用用途など",
  },
  {
    title: "希望数量",
    description: "1回の発注数量・月間使用数量など",
  },
  {
    title: "現在の購入単価",
    description: "相見積もりをご希望の場合",
  },
  {
    title: "納品先・希望納期",
    description: "大阪府内の納品先と希望時期",
  },
  {
    title: "その他のご希望",
    description: "梱包方法・発送方法・物流全体の相談",
  },
]

const logisticsServices = [
  {
    title: "内職・検品・流通加工",
    description:
      "袋詰め・シール貼り・封入・セット組みなど、作業だけのご依頼も歓迎します。",
    href: "/naishoku",
  },
  {
    title: "ギフト梱包・発送代行",
    description:
      "ギフト・ノベルティ・販促品・EC商品など、小型商品の梱包・個別発送。",
    href: "/logistics",
  },
  {
    title: "倉庫保管・在庫管理",
    description:
      "大阪府守口市の自社倉庫。1坪からの小ロット保管にも対応します。",
    href: "/warehouse",
  },
]

const faqs = [
  {
    question: "段ボールだけでも見積りできますか？",
    answer:
      "はい。大阪の法人・事業者様であれば、段ボールのみのお見積りもご相談いただけます。",
  },
  {
    question: "現在の購入先との相見積もりは可能ですか？",
    answer:
      "はい。現在ご使用の段ボールの仕様・数量・購入単価などをお知らせください。",
  },
  {
    question: "オーダーサイズの段ボールも相談できますか？",
    answer:
      "はい。ミリ単位のサイズ指定についてもご相談いただけます。製造条件や発注数量に応じてご案内します。",
  },
  {
    question: "最低発注数量は決まっていますか？",
    answer:
      "段ボールのサイズ・材質・形状などによって異なります。ご希望数量をお知らせください。",
  },
  {
    question: "サイズや仕様が決まっていなくても相談できますか？",
    answer:
      "はい。商品サイズや使用目的など、現時点で分かる情報からご相談いただけます。",
  },
  {
    question: "梱包や発送代行も一緒に依頼できますか？",
    answer:
      "はい。段ボールの手配から検品・セット組み・梱包・保管・発送代行まで、必要な業務に応じてご提案します。",
  },
  {
    question: "個人でも購入できますか？",
    answer:
      "本サービスは大阪の法人・事業者様を対象としています。",
  },
]

export default function DanboardPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbfaf7] text-zinc-950">

      <Header />

      <main>

        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className={`${container} relative grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
                CARDBOARD / PACKAGING MATERIALS
              </p>

              <p className="mt-5 text-sm font-semibold text-zinc-300">
                大阪限定・法人向け
              </p>

              <h1 className="mt-3 text-[clamp(1.9rem,6vw,3.3rem)] font-bold leading-[1.45] tracking-tight">
                段ボール・梱包資材。
                <br />
                <span className="text-amber-400">
                  今の購入価格を
                  <br />
                  見直してみませんか？
                </span>
              </h1>

              <p className="mt-6 text-sm leading-8 text-zinc-300 sm:text-base">
                ミリ単位のサイズ指定から、
                現在の段ボール・梱包資材の相見積もりまで。
                大阪の法人・事業者様向けにご提案します。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-300">
                梱包資材だけでも、物流業務とまとめてでも。
                必要なサービスに合わせてご相談いただけます。
              </p>

              <div className="mt-6 flex flex-wrap gap-2">

                {[
                  "相見積もり歓迎",
                  "サイズ指定可能",
                  "法人・事業者様向け",
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-2 text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}

              </div>

              <Link
                href={contactHref}
                className={`${primaryButton} mt-8 w-full sm:w-auto`}
              >
                段ボールの無料お見積り
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0"
                />
              </Link>

              <p className="mt-4 text-xs leading-6 text-zinc-400">
                サイズ・数量が未定でもご相談いただけます。
              </p>

            </div>

            <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5">

              <img
                src="/images/seo-section-cardboard-supply.webp"
                alt="段ボール・梱包資材のイメージ"
                width={1200}
                height={800}
                loading="eager"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />

              <div className="p-5 sm:p-6">

                <p className="text-xs font-bold tracking-widest text-amber-400">
                  PACKAGING OPTIMIZATION
                </p>

                <p className="mt-3 text-lg font-bold leading-8">
                  梱包資材から物流を見直す。
                </p>

                <p className="mt-2 text-sm leading-7 text-zinc-300">
                  商品に合った箱の選定から、
                  梱包方法・発送方法までご相談いただけます。
                </p>

                <p className="mt-3 text-[10px] text-zinc-400">
                  ※掲載画像はイメージです。
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* FEATURES */}
        <section className="bg-white py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>
              OUR FEATURES
            </p>

            <h2 className={heading}>
              GAMIの段ボール・梱包資材見積り
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              単なる梱包資材の手配だけではなく、
              商品サイズや物流業務全体を考慮したご提案を行います。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {features.map((item) => {

                const Icon = item.icon

                return (
                  <article
                    key={item.title}
                    className="min-w-0 rounded-2xl border border-black/10 bg-[#fafaf9] p-5 sm:p-6"
                  >

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50">

                      <Icon
                        aria-hidden="true"
                        className="h-6 w-6 text-amber-700"
                      />

                    </div>

                    <h3 className="mt-5 text-lg font-bold leading-7">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-600">
                      {item.description}
                    </p>

                  </article>
                )
              })}

            </div>

          </div>

        </section>

        {/* USE CASES */}
        <section className="py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>
              YOUR REQUIREMENTS
            </p>

            <h2 className={heading}>
              こんなご相談を歓迎します。
            </h2>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">

              {useCases.map((item) => (
                <div
                  key={item}
                  className="flex min-w-0 items-center gap-3 rounded-xl border border-black/10 bg-white p-4"
                >

                  <CheckCircle2
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-amber-700"
                  />

                  <p className="text-sm font-semibold leading-7">
                    {item}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* COST COMPARISON */}
        <section className="bg-zinc-950 py-14 text-white sm:py-20">

          <div className={container}>

            <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
              COMPARE YOUR PACKAGING COSTS
            </p>

            <h2 className={heading}>
              現在の購入先との
              <br />
              <span className="text-amber-400">
                相見積もり、大歓迎です。
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">
              現在の購入先をすぐに変更する必要はありません。
              ご使用中の段ボールのサイズ・仕様・数量・単価を
              お知らせいただければ、条件に応じてお見積りします。
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">

              {[
                {
                  title: "資材費",
                  text: "段ボールの購入単価や仕様を比較",
                },
                {
                  title: "梱包作業費",
                  text: "箱のサイズや梱包方法を確認",
                },
                {
                  title: "発送費",
                  text: "配送サイズや発送方法を見直し",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-white/15 bg-white/5 p-5"
                >

                  <h3 className="text-lg font-bold text-amber-400">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-300">
                    {item.text}
                  </p>

                </article>
              ))}

            </div>

            <Link
              href={contactHref}
              className={`${primaryButton} mt-8 w-full sm:w-auto`}
            >
              現在の購入価格と比較する
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4"
              />
            </Link>

            <p className="mt-4 text-xs leading-6 text-zinc-400">
              ※価格やコスト削減効果は仕様・数量・配送条件等によって異なります。
            </p>

          </div>

        </section>

        {/* QUOTE REQUIREMENTS */}
        <section className="bg-white py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>
              REQUEST A QUOTE
            </p>

            <h2 className={heading}>
              お見積りに必要な情報
            </h2>

            <p className="mt-5 text-sm leading-8 text-zinc-600">
              すべての情報が揃っていなくても問題ありません。
              分かる範囲でお知らせください。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {quoteItems.map((item, index) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-5"
                >

                  <p className="text-xs font-bold tracking-widest text-amber-700">
                    ITEM {String(index + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-3 text-lg font-bold">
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

        {/* LOGISTICS SERVICES */}
        <section className="py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>
              TOTAL LOGISTICS SUPPORT
            </p>

            <h2 className={heading}>
              梱包資材だけでなく、
              <br />
              物流業務もまとめてGAMIへ。
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              内職・検品・セット組み・ギフト梱包・
              商品写真撮影・倉庫保管・発送代行まで。
              必要な業務だけを組み合わせてご相談いただけます。
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">

              {logisticsServices.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex min-w-0 flex-col rounded-2xl border border-black/10 bg-white p-6 transition hover:border-amber-400"
                >

                  <h3 className="text-lg font-bold leading-7">
                    {item.title}
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-7 text-zinc-600">
                    {item.description}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-800">
                    詳しく見る
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 transition group-hover:translate-x-1"
                    />
                  </span>

                </Link>
              ))}

            </div>

          </div>

        </section>

        {/* METRICS */}
        <section className="border-y border-amber-400/30 bg-black text-white">

          <div className={`${container} grid grid-cols-3 divide-x divide-white/15 py-8 sm:py-12`}>

            {[
              {
                value: "100",
                unit: "坪",
                label: "大阪府守口市",
                detail: "自社倉庫・約",
              },
              {
                value: "1",
                unit: "坪〜",
                label: "小ロット",
                detail: "保管対応",
              },
              {
                value: "365",
                unit: "日",
                label: "土日祝も",
                detail: "発送対応",
              },
            ].map((item) => (
              <div
                key={item.value}
                className="min-w-0 px-1 text-center sm:px-5"
              >

                <p className="whitespace-nowrap text-[clamp(1.6rem,6vw,3.8rem)] font-bold leading-none tracking-tight">

                  {item.value}

                  <span className="ml-1 text-xs font-bold text-amber-400 sm:text-xl">
                    {item.unit}
                  </span>

                </p>

                <p className="mt-3 text-[11px] leading-5 text-zinc-300 sm:text-sm">
                  {item.label}
                  <br />
                  {item.detail}
                </p>

              </div>
            ))}

          </div>

        </section>

        {/* FAQ */}
        <section className="bg-white py-14 sm:py-20">

          <div className={`${container} max-w-4xl`}>

            <p className={eyebrow}>FAQ</p>

            <h2 className={heading}>
              よくあるご質問
            </h2>

            <div className="mt-8 space-y-3">

              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="rounded-xl border border-black/10 bg-[#fafaf9] p-5"
                >

                  <summary className="cursor-pointer text-sm font-bold leading-7">
                    {item.question}
                  </summary>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    {item.answer}
                  </p>

                </details>
              ))}

            </div>

          </div>

        </section>

        {/* CONTACT */}
        <section className="bg-zinc-950 py-16 text-white sm:py-24">

          <div className={`${container} text-center`}>

            <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
              CONTACT / REQUEST A QUOTE
            </p>

            <h2 className={heading}>
              まずは段ボールの
              <br />
              <span className="text-amber-400">
                無料お見積りから。
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
              現在の購入価格の見直し、
              商品サイズに合わせた箱のご相談、
              梱包・発送業務の外注まで。
              大阪の法人・事業者様からのご相談をお待ちしています。
            </p>

            <Link
              href={contactHref}
              className={`${primaryButton} mt-8 w-full sm:w-auto sm:px-10`}
            >
              段ボール・梱包資材の無料見積り
              <ArrowRight
                aria-hidden="true"
                className="h-5 w-5 shrink-0"
              />
            </Link>

            <p className="mt-5 text-sm font-semibold text-amber-300">
              相見積もり・検討段階のご相談も歓迎
            </p>

            <p className="mt-3 text-xs leading-6 text-zinc-400">
              法人・事業者様専用です。
              <br />
              営業・勧誘目的のお問い合わせはご遠慮ください。
            </p>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  )
}
