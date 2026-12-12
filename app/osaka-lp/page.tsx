
import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  CheckCircle2,
  Package,
  ClipboardCheck,
  Gift,
  Warehouse,
  Camera,
  Globe,
  Truck,
  Boxes,
} from "lucide-react"

export const metadata: Metadata = {
  title: {
    absolute:
      "大阪の内職・検品・流通加工・発送代行｜株式会社GAMI",
  },
  description:
    "大阪府守口市の株式会社GAMI。内職外注・検品代行・袋詰め・セット組み・ギフト梱包・商品写真撮影・小ロット保管・発送代行。スポット案件から大量発送まで法人向けに対応。相見積もり歓迎。",
  alternates: {
    canonical: "/osaka-lp",
  },
  robots: {
    index: false,
    follow: true,
  },
}

const contactHref = "/company#contact"

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const eyebrow =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const heading =
  "mt-3 text-[clamp(1.5rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"

const primaryButton =
  "inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full bg-amber-500 px-7 py-4 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 active:scale-[0.98] sm:text-base"

const problems = [
  "急な案件で人手が足りない",
  "検品や袋詰めだけを外注したい",
  "ギフトやノベルティのセット組みを頼みたい",
  "物流費・発送費・作業費を見直したい",
  "少量の商品を保管してほしい",
  "大量の商品を個別に発送したい",
  "ECの商品撮影から発送まで任せたい",
  "今の物流会社では対応できない作業がある",
]

const services = [
  {
    icon: ClipboardCheck,
    title: "内職・検品代行",
    description:
      "目視検品、数量確認、袋詰め、封入、シール貼り、タグ付け、値札付けなど。",
  },
  {
    icon: Boxes,
    title: "流通加工・セット組み",
    description:
      "複数商品の組み合わせ、アッセンブリ、販促物の封入、出荷前の各種加工作業。",
  },
  {
    icon: Gift,
    title: "ギフト梱包・発送",
    description:
      "季節ギフト、記念品、ノベルティ、限定商品、キャンペーン商品のセット組み・梱包・発送。",
  },
  {
    icon: Package,
    title: "EC物流・発送代行",
    description:
      "ネコポス・ゆうパケット・60〜100サイズなど、小型商品の梱包・個別発送を中心に対応。",
  },
  {
    icon: Warehouse,
    title: "倉庫保管・在庫管理",
    description:
      "大阪府守口市の約100坪の自社倉庫。1坪からの小ロット保管や短期保管もご相談可能。",
  },
  {
    icon: Camera,
    title: "商品写真撮影",
    description:
      "ECサイトや商品紹介用の写真撮影。商品の保管・検品・撮影・発送をまとめてご相談いただけます。",
  },
  {
    icon: Truck,
    title: "スポット・大量発送",
    description:
      "繁忙期、短期案件、キャンペーン、予約商品の一斉発送など。数量や納期に応じて個別にご提案します。",
  },
  {
    icon: Globe,
    title: "国際物流・国内発送",
    description:
      "海外企業の日本国内在庫、輸入後の検品・保管・発送、輸出入物流のご相談にも対応します。",
  },
]

const products = [
  "アパレル・衣類",
  "帽子・アクセサリー",
  "化粧品・美容商材",
  "アニメ・キャラクターグッズ",
  "トレーディングカード",
  "ノベルティ・販促品",
  "ギフト・記念品",
  "印刷物・教材",
  "EC商品・生活雑貨",
]

const customers = [
  "EC事業者・D2Cブランド",
  "メーカー・商社",
  "物流会社・倉庫会社",
  "印刷会社・広告代理店",
  "アパレル・美容関連企業",
  "海外企業・日本進出企業",
]

const strengths = [
  {
    number: "01",
    title: "作業だけでも依頼できる",
    description:
      "保管や発送の契約は必須ではありません。検品・袋詰め・シール貼り・セット組みだけのご依頼も歓迎します。",
  },
  {
    number: "02",
    title: "小ロットから大量案件まで",
    description:
      "小規模な案件だけでなく、小型商品の大量検品・大量梱包・大量発送も、作業条件に応じて対応を検討します。",
  },
  {
    number: "03",
    title: "365日、土日祝も発送対応",
    description:
      "EC物流や継続案件の発送体制をご提案。実際の稼働条件や出荷締め時間は個別に確認します。",
  },
  {
    number: "04",
    title: "大阪の自社倉庫を活用",
    description:
      "大阪府守口市を拠点に、保管・検品・流通加工・梱包・発送を組み合わせた物流をご提案します。",
  },
  {
    number: "05",
    title: "相見積もり・物流費の見直し歓迎",
    description:
      "現在の物流費や作業費をお聞かせください。業務内容や必要な作業を確認し、見積もりをご提案します。",
  },
  {
    number: "06",
    title: "スポットから継続案件まで",
    description:
      "一度限りのご依頼、繁忙期の応援、短期間の保管、毎月の発送業務まで幅広くご相談いただけます。",
  },
]

const steps = [
  {
    number: "01",
    title: "お問い合わせ",
    description:
      "商品・数量・作業内容など、分かる範囲でお知らせください。",
  },
  {
    number: "02",
    title: "内容確認",
    description:
      "作業方法・品質基準・納期・必要資材などを確認します。",
  },
  {
    number: "03",
    title: "お見積り",
    description:
      "案件に応じた作業費・保管費・発送費をご提案します。",
  },
  {
    number: "04",
    title: "業務開始",
    description:
      "条件合意後、商品受入・作業・発送などの業務を開始します。",
  },
]

const faqs = [
  {
    question: "内職や検品だけでも依頼できますか？",
    answer:
      "はい。倉庫保管や発送を伴わない作業のみのご依頼も歓迎しています。",
  },
  {
    question: "少量でも依頼できますか？",
    answer:
      "はい。小ロット案件もご相談いただけます。商品や作業内容に応じてお見積りします。",
  },
  {
    question: "大量の商品にも対応できますか？",
    answer:
      "小型商品の大量検品・梱包・発送もご相談ください。数量・納期・作業条件を確認したうえで対応可否をご案内します。",
  },
  {
    question: "急ぎのスポット案件も相談できますか？",
    answer:
      "はい。納期と現場の稼働状況を確認し、対応可能なスケジュールをご案内します。",
  },
  {
    question: "今の物流会社との相見積もりは可能ですか？",
    answer:
      "もちろん可能です。現在の作業内容・物流費・ご希望条件などをお聞かせください。",
  },
  {
    question: "ギフト発送やセット組みもできますか？",
    answer:
      "はい。季節ギフト・販促品・記念品などのセット組み、梱包、個別発送をご相談いただけます。",
  },
  {
    question: "商品写真撮影も依頼できますか？",
    answer:
      "はい。ECサイトや商品紹介に使用する写真撮影もご相談いただけます。撮影内容や必要点数などを個別に確認します。",
  },
  {
    question: "海外企業からの依頼も可能ですか？",
    answer:
      "はい。日本国内での在庫保管・検品・梱包・発送などをご相談いただけます。輸出入や通関に関する条件は個別に確認します。",
  },
  {
    question: "数量や納期が決まっていなくても相談できますか？",
    answer:
      "はい。検討段階でも問題ありません。現時点で分かる情報をお知らせください。",
  },
]

export default function OsakaLP() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbfaf7] text-zinc-950">

      {/* SIMPLE LP HEADER */}
      <header className="border-b border-white/10 bg-zinc-950 text-white">

        <div className={`${container} flex min-h-[72px] items-center justify-between gap-3`}>

          <Link href="/" className="min-w-0">
            <p className="text-lg font-bold tracking-[0.12em] sm:text-2xl">
              GAMI
            </p>

            <p className="text-[9px] tracking-wider text-zinc-400 sm:text-xs">
              株式会社GAMI
            </p>
          </Link>

          <Link
            href={contactHref}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-1 rounded-full bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-400 sm:px-6 sm:text-sm"
          >
            無料お見積り
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>

        </div>

      </header>

      <main>

        {/* FIRST VIEW */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className={`${container} relative py-14 sm:py-24`}>

            <p className="text-xs font-bold tracking-[0.16em] text-amber-400">
              OSAKA / LOGISTICS / FULFILLMENT
            </p>

            <p className="mt-5 text-sm font-semibold text-zinc-300 sm:text-lg">
              大阪の法人向け物流・作業代行
            </p>

            <h1 className="mt-4 text-[clamp(1.9rem,6vw,3.8rem)] font-bold leading-[1.45] tracking-tight">
              内職・検品・発送代行。
              <br />
              <span className="text-amber-400">
                必要な作業を、
                <br />
                必要な分だけ。
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-lg">
              袋詰め・シール貼り・流通加工・セット組み・
              ギフト梱包・商品写真撮影・倉庫保管・発送代行。
              大阪府守口市の自社倉庫を拠点に、
              小ロットから小型商品の大量発送までご相談いただけます。
            </p>

            <div className="mt-6 grid max-w-2xl grid-cols-2 gap-2">

              {[
                "作業だけでも歓迎",
                "スポット案件歓迎",
                "大量案件も相談可能",
                "相見積もり歓迎",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-xs font-semibold sm:text-sm"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-amber-400"
                  />

                  {item}
                </div>
              ))}

            </div>

            <div className="mt-8">

              <Link
                href={contactHref}
                className={`${primaryButton} w-full sm:w-auto sm:px-12`}
              >
                無料お見積り・物流のご相談
                <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0" />
              </Link>

              <p className="mt-4 text-xs leading-6 text-zinc-400 sm:text-sm">
                法人・事業者様向け｜詳細未定でも相談可能
              </p>

            </div>

          </div>

        </section>

        {/* THREE METRICS */}
        <section className="border-y border-amber-400/30 bg-black text-white">

          <div className={`${container} grid grid-cols-3 divide-x divide-white/15 py-7 sm:py-10`}>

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
              <div key={item.value} className="min-w-0 px-1 text-center sm:px-5">

                <p className="whitespace-nowrap text-[clamp(1.8rem,6vw,3.8rem)] font-bold leading-none tracking-tight">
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

        {/* PROBLEMS */}
        <section className="bg-white py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>YOUR CHALLENGES</p>

            <h2 className={heading}>
              こんなお困りごとは
              <br className="sm:hidden" />
              ありませんか？
            </h2>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              {problems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-black/10 bg-[#fafaf9] p-4"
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

            <div className="mt-8 rounded-2xl bg-zinc-950 p-6 text-center text-white sm:p-9">

              <h3 className="text-xl font-bold leading-8 sm:text-3xl">
                その物流業務、
                <br className="sm:hidden" />
                <span className="text-amber-400">
                  GAMIにご相談ください。
                </span>
              </h3>

              <p className="mt-4 text-sm leading-8 text-zinc-300">
                全部まとめてでも、一部分だけでも。
                <br />
                必要な業務に合わせてご提案します。
              </p>

              <Link
                href={contactHref}
                className={`${primaryButton} mt-6 w-full sm:w-auto`}
              >
                無料で相談する
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </section>

        {/* SERVICES */}
        <section className="py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>OUR SERVICES</p>

            <h2 className={heading}>
              GAMIに依頼できる業務
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {services.map((item) => {

                const Icon = item.icon

                return (
                  <article
                    key={item.title}
                    className="min-w-0 rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
                  >

                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200 bg-amber-50">

                      <Icon
                        aria-hidden="true"
                        className="h-6 w-6 text-amber-700"
                      />

                    </div>

                    <h3 className="mt-4 text-lg font-bold leading-7">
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

        {/* GIFT / KITTING */}
        <section className="bg-zinc-950 py-14 text-white sm:py-20">

          <div className={container}>

            <div className="grid gap-8 lg:grid-cols-2 lg:items-center">

              <div>

                <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
                  GIFT / KITTING / ASSEMBLY
                </p>

                <h2 className={heading}>
                  ギフト発送・セット組み。
                  <br />
                  <span className="text-amber-400">
                    手間のかかる作業こそ、
                    <br />
                    まとめてお任せください。
                  </span>
                </h2>

                <p className="mt-5 text-sm leading-8 text-zinc-300 sm:text-base">
                  商品の組み合わせ、説明書・チラシの封入、
                  ギフト梱包、送り状貼付、個別発送まで。
                  一度限りのキャンペーン案件もご相談いただけます。
                </p>

                <Link
                  href={contactHref}
                  className={`${primaryButton} mt-7 w-full sm:w-auto`}
                >
                  ギフト・セット組みのご相談
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>

              </div>

              <div className="grid grid-cols-2 gap-3">

                {[
                  "季節ギフト",
                  "ノベルティ発送",
                  "キャンペーン商品",
                  "記念品・販促品",
                  "限定商品",
                  "定期便・セット商品",
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-xl border border-white/15 bg-white/5 p-4 text-center text-sm font-semibold leading-7 sm:p-6"
                  >
                    <Gift
                      aria-hidden="true"
                      className="mx-auto mb-3 h-6 w-6 text-amber-400"
                    />

                    {item}
                  </div>
                ))}

              </div>

            </div>

          </div>

        </section>

        {/* PRODUCTS AND CUSTOMERS */}
        <section className="bg-white py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>PRODUCTS / INDUSTRIES</p>

            <h2 className={heading}>
              小型商品を中心とした物流に。
            </h2>

            <p className="mt-4 text-sm leading-8 text-zinc-600">
              商品の種類や数量、必要な作業に応じてご提案します。
              小さな商品であれば、大量案件も歓迎しています。
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3">

              {products.map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-black/10 bg-[#fafaf9] p-4 text-sm font-semibold leading-7"
                >
                  {item}
                </div>
              ))}

            </div>

            <h3 className="mt-10 text-xl font-bold">
              こんな企業様からのご依頼を歓迎します。
            </h3>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

              {customers.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-amber-700"
                  />

                  <span className="text-sm font-bold leading-6">
                    {item}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </section>

        {/* STRENGTHS */}
        <section className="py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>WHY GAMI</p>

            <h2 className={heading}>
              GAMIの6つの強み
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {strengths.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-white p-6"
                >

                  <p className="text-3xl font-bold text-amber-600">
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

        {/* INTERNATIONAL */}
        <section className="bg-zinc-950 py-14 text-white sm:py-20">

          <div className={container}>

            <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
              INTERNATIONAL LOGISTICS
            </p>

            <h2 className={heading}>
              海外から毎回発送するより、
              <br />
              <span className="text-amber-400">
                日本に物流拠点を。
              </span>
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">
              海外から商品をまとめて日本へ輸送し、
              GAMIで保管・検品・流通加工・国内発送。
              個別の国際発送から国内配送へ切り替えることで、
              配送費用や配送日数の改善につながる場合があります。
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {[
                "日本国内の在庫保管",
                "検品・ラベル貼り",
                "国内発送代行",
                "返品・交換対応の相談",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/15 bg-white/5 p-4 text-center text-sm font-semibold"
                >
                  {item}
                </div>
              ))}

            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">

              <Link href={contactHref} className={primaryButton}>
                国際物流のご相談
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>

              <Link
                href="/international"
                className="inline-flex min-h-[54px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-bold text-white hover:bg-white/10"
              >
                English / Japan Fulfillment
              </Link>

            </div>

          </div>

        </section>

        {/* QUOTE COMPARISON */}
        <section className="bg-amber-50 py-14 sm:py-20">

          <div className={container}>

            <div className="rounded-3xl border border-amber-200 bg-white p-6 text-center sm:p-12">

              <p className={eyebrow}>COMPARE YOUR LOGISTICS COSTS</p>

              <h2 className={heading}>
                今の物流費、
                <br />
                見直してみませんか？
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-600 sm:text-base">
                保管費・発送費・内職費・検品費・梱包費。
                すべての業務を切り替える必要はありません。
                一部分の作業だけでもお見積り可能です。
              </p>

              <p className="mt-5 font-bold text-amber-800">
                現在の物流会社との相見積もり、大歓迎です。
              </p>

              <Link
                href={contactHref}
                className={`${primaryButton} mt-7 w-full sm:w-auto`}
              >
                物流費の無料見積もり
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>

            </div>

          </div>

        </section>

        {/* FLOW */}
        <section className="bg-white py-14 sm:py-20">

          <div className={container}>

            <p className={eyebrow}>HOW IT WORKS</p>

            <h2 className={heading}>
              ご相談から業務開始まで
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {steps.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-5"
                >

                  <p className="text-xs font-bold tracking-widest text-amber-700">
                    STEP {item.number}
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

        {/* FAQ */}
        <section className="py-14 sm:py-20">

          <div className={`${container} max-w-4xl`}>

            <p className={eyebrow}>FAQ</p>

            <h2 className={heading}>
              よくあるご質問
            </h2>

            <div className="mt-8 space-y-3">

              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="rounded-xl border border-black/10 bg-white p-5"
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

        {/* FINAL CTA */}
        <section className="bg-zinc-950 py-16 text-white sm:py-24">

          <div className={`${container} text-center`}>

            <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
              CONTACT / REQUEST A QUOTE
            </p>

            <h2 className={heading}>
              「これ頼める？」
              <br />
              <span className="text-amber-400">
                まずはご相談ください。
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
              小ロット・スポット・大量案件・継続案件。
              内職だけでも、検品だけでも、発送だけでも。
              お客様に必要な物流をご提案します。
            </p>

            <Link
              href={contactHref}
              className={`${primaryButton} mt-8 w-full sm:w-auto sm:px-12`}
            >
              無料お見積り・物流のご相談
              <ArrowRight aria-hidden="true" className="h-5 w-5" />
            </Link>

            <p className="mt-5 text-sm font-semibold text-amber-300">
              相見積もり・検討段階のご相談も歓迎
            </p>

            <p className="mt-3 text-xs leading-6 text-zinc-400">
              法人・事業者様の物流相談専用です。
              <br />
              営業・勧誘目的のお問い合わせはご遠慮ください。
            </p>

          </div>

        </section>

      </main>

      {/* SIMPLE LP FOOTER */}
      <footer className="border-t border-white/10 bg-black pb-32 pt-10 text-center text-white sm:pb-28">

        <div className={container}>

          <p className="text-2xl font-bold tracking-[0.15em]">
            GAMI
          </p>

          <p className="mt-4 text-sm font-bold">
            株式会社GAMI
          </p>

          <address className="mt-3 text-xs not-italic leading-7 text-zinc-400 sm:text-sm">
            〒570-0003
            <br />
            大阪府守口市大日町1-8-18
          </address>

          <div className="mt-5 flex flex-wrap justify-center gap-5">

            <Link
              href="/"
              className="text-xs text-zinc-400 hover:text-amber-400"
            >
              公式ホームページ
            </Link>

            <Link
              href="/company"
              className="text-xs text-zinc-400 hover:text-amber-400"
            >
              会社概要・許認可
            </Link>

            <Link
              href="/international"
              className="text-xs text-zinc-400 hover:text-amber-400"
            >
              English
            </Link>

          </div>

          <p className="mt-7 text-[11px] text-zinc-500">
            © GAMI Co., Ltd.
          </p>

        </div>

      </footer>

      {/* FIXED CONVERSION CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-zinc-950/95 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl backdrop-blur">

        <div className="mx-auto flex max-w-5xl items-center justify-center gap-5">

          <div className="hidden text-white md:block">

            <p className="text-sm font-bold">
              内職・検品・物流のお見積り
            </p>

            <p className="mt-1 text-xs text-zinc-400">
              作業のみ・小ロット・相見積もり歓迎
            </p>

          </div>

          <Link
            href={contactHref}
            className={`${primaryButton} w-full md:max-w-md`}
          >
            無料お見積り・物流のご相談
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
          </Link>

        </div>

      </div>

    </div>
  )
}
