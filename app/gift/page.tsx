import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const title = "大阪のギフト発送・セット組み・包装代行｜株式会社GAMI"
const description = "季節ギフト、記念品、ノベルティ、限定商品のセット組み・包装・個別発送。小ロット・スポット・大量案件も歓迎。大阪から全国へ。条件が整えば最短当日から作業開始。"
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://www.gamigami.net/gift" },
  openGraph: { title, description, type: "website", url: "https://www.gamigami.net/gift", images: ["/images/gami-gift-packing.webp"] },
}
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const label = "text-[11px] font-bold tracking-[0.18em] text-amber-700"
const heading = "mt-3 text-[clamp(1.5rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700"
const contact = "/company?inquiry=gift#contact"
const services = [
  { title: "セット組み・詰め合わせ", text: "複数の商品を仕様に合わせて組み合わせ、数量や内容を確認します。", image: "/images/gami-kitting.webp" },
  { title: "ギフト包装・梱包", text: "ギフト箱への梱包、カードや案内状の封入、ラベル貼りなどをご相談いただけます。", image: "/images/gami-gift-packing.webp" },
  { title: "個別発送・一括発送", text: "お届け先ごとの梱包・送り状作成・発送まで。ご指定の納品先への一括納品もご相談ください。", image: "/images/gami-bulk-shipping.webp" },
]
const faq = [
  ["少量でも依頼できますか？", "はい。小ロットからご相談いただけます。数量や仕様に合わせてお見積りします。"],
  ["一度だけの依頼でも大丈夫ですか？", "はい。季節イベント・記念品・キャンペーンなどの単発案件も歓迎します。"],
  ["セット組みだけでも依頼できますか？", "はい。保管や発送を伴わない作業だけでもご相談ください。"],
  ["急ぎの案件にも対応できますか？", "商品の入荷状況・作業内容・空き状況に応じて、最短当日から作業開始できます。"],
  ["箱や資材も相談できますか？", "はい。商品サイズやご希望の包装仕様を確認し、必要な資材をご提案します。"],
  ["送り先ごとに内容を変えられますか？", "仕様・件数・データ形式を確認して対応可否をご案内します。"],
  ["大量発送も相談できますか？", "はい。数量・納期・作業条件に応じて体制をご提案します。"],
  ["見積りだけでも大丈夫ですか？", "はい。無料見積り・相見積り歓迎です。数量や予算が未定でもご相談ください。"],
]

export default function GiftPage() {
  return (
    <div className="min-h-screen bg-[#fbfaf7] text-zinc-950">
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover">
            <source src="/video/hero-logistics.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className={`${container} relative py-16 sm:py-24 lg:py-32`}>
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">GIFT FULFILLMENT &amp; KITTING</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight"><span className="block text-amber-400">ギフト発送・セット組み</span><span className="mt-3 block text-[0.65em]">想いを届ける、物流。</span></h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">小ロット・単発から大量案件まで。<br />包装・セット組み・発送をまとめてご相談ください。</p>
            <a href={contact} className={`${button} mt-5`}>無料相談・お見積り →</a>
          </div>
        </section>
        <MetricsBar />
        <section className="bg-zinc-950 py-10 text-white sm:py-14">
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-300">GAMI SPEED RESPONSE</p>
            <h2 className={heading}>早く返す。早く動く。</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-200">急なギフト案件も、条件が整えば最短当日から作業開始。数量・仕様・予算が未定でもご相談ください。</p>
            <a href="/company?inquiry=spot#contact" className={`${button} mt-5`}>お急ぎの案件を相談する →</a>
          </div>
        </section>
        <section id="services" className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OUR SERVICES</p><h2 className={heading}>必要な作業だけでも。</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {services.map((item) => <article key={item.title} className="overflow-hidden rounded-xl border border-zinc-200 bg-white"><img src={item.image} alt={`${item.title}の参考イメージ`} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full object-cover"/><div className="p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.text}</p><a href={contact} className="mt-3 inline-flex min-h-[44px] items-center font-bold text-sm text-amber-800 underline underline-offset-4">作業費・納期を相談する →</a></div></article>)}
            </div>
          </div>
        </section>
        <section className="bg-amber-50 py-10 sm:py-14"><div className={container}><p className={label}>WELCOME TO GAMI</p><h2 className={heading}>こんな案件も歓迎します。</h2><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{["季節ギフト","記念品・贈答品","ノベルティ・販促品","限定商品","キャンペーン発送","定期便・詰め合わせ"].map(item=><div key={item} className="rounded-lg border border-amber-200 bg-white p-4 text-sm font-bold">{item}</div>)}</div><p className="mt-5 text-sm leading-7">メーカー・EC事業者・広告代理店・印刷会社・物流会社様からのご相談も歓迎します。</p><a href={contact} className={`${button} mt-5`}>ギフト発送の見積りを依頼する →</a></div></section>
        <section className="py-12 sm:py-16"><div className={container}><p className={label}>HOW IT WORKS</p><h2 className={heading}>ご依頼までの流れ</h2><ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">{["お問い合わせ","仕様・数量の確認","無料お見積り","作業・発送開始"].map((item,i)=><li key={item} className="rounded-lg border border-zinc-200 bg-white p-4"><p className={label}>STEP {i+1}</p><p className="mt-2 font-bold text-sm">{item}</p></li>)}</ol></div></section>
        <section id="faq" className="scroll-mt-24 bg-white py-12 sm:py-16"><div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくあるご質問</h2><div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">{faq.map(([q,a])=><details key={q} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-sm sm:text-base"><span>{q}</span><span aria-hidden="true" className="text-amber-700 group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-zinc-600">{a}</p></details>)}</div></div></section>
        <section className="bg-zinc-950 py-12 text-white"><div className={`${container} text-center`}><h2 className={heading}>まずは、小さなご相談から。</h2><p className="mt-4 text-sm leading-7 text-zinc-200">小ロット・スポット・相見積り歓迎。全国からご相談いただけます。</p><a href={contact} className={`${button} mt-6`}>無料相談・お見積り →</a><p className="mt-5 text-xs text-zinc-400">掲載画像にはサービス内容を表現した生成画像が含まれます。</p></div></section>
      </main>
      <Footer />
    </div>
  )
}
