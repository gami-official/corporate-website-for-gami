import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const url = "https://www.gamigami.net/collect-logistics"
const title = "着払い運賃・着払い物流のコスト削減｜大阪｜株式会社GAMI"
const description = "大阪府守口市のGAMI自社倉庫宛ての着払い物流。事前相談と指定配送条件により、元払い水準の運賃を目指す個別提案。法人の返品・商品回収・検品・保管・再発送もご相談ください。"
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "ja_JP", url, siteName: "株式会社GAMI", title, description, images: ["/ogp.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/ogp.jpg"] },
}
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const section = "py-10 sm:py-16"
const label = "text-xs font-bold tracking-widest text-amber-700"
const heading = "mt-3 text-[clamp(1.4rem,5.5vw,2.4rem)] font-bold leading-[1.4] tracking-tight"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400"
const contact = "/company?inquiry=collect-logistics#contact-form"
const booking = "https://calendar.app.google/BVm74Xj9za6xe46VA"
const services = [
  { title: "EC返品・交換", en: "RETURNS", body: "返品商品の送り先をGAMI大阪自社倉庫に集約する方法をご提案します。", image: "/images/gami-photo-inspection.webp" },
  { title: "店舗・販売先からの回収", en: "COLLECTION", body: "全国の店舗からの返品やキャンペーン終了後の商品回収をご相談いただけます。", image: "/images/gami-photo-kitting.webp" },
  { title: "検品・保管・再発送", en: "FULFILLMENT", body: "到着後の検品、仕分け、保管、再梱包、再発送まで必要な作業をご相談いただけます。", image: "/images/gami-photo-shipping.webp" },
]
const faq = [
  ["どこ宛ての着払いが対象ですか？", "GAMI大阪自社倉庫宛てに限ります。その他の住所への発送は対象外です。"],
  ["通常の着払いより必ず安くなりますか？", "一律の割引や元払いと同額になることを保証するものではありません。発送元、サイズ、数量、配送条件に応じて個別にお見積りします。"],
  ["事前連絡なしで発送できますか？", "いいえ。事前にご相談いただき、指定の配送条件と受入方法をご確認ください。"],
  ["全国から発送できますか？", "全国からご相談いただけます。離島等を含む適用地域や配送条件は個別に確認します。"],
  ["単発・少量でも相談できますか？", "はい。単発・小ロット・継続案件ともにご相談ください。"],
  ["到着後の検品や再発送も依頼できますか？", "はい。必要な作業を個別にお見積りします。"],
]
const structuredData = {
  "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`,
  name: "着払いロジスティクス・着払い運賃の個別提案", description, url,
  provider: { "@type": "Organization", "@id": "https://www.gamigami.net/#organization", name: "株式会社GAMI" },
  areaServed: { "@type": "Country", name: "Japan" },
  serviceType: services.map(item => item.title),
}
export default function CollectLogisticsPage() {
  return (
    <div lang="ja" className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" aria-hidden="true"><source src="/video/hero-logistics.mp4" type="video/mp4" /></video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300">COLLECT SHIPPING LOGISTICS</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">着払いでも、<span className="block text-amber-400">元払い水準の運賃へ。</span></h1>
            <p className="mt-5 text-base font-bold">全国から大阪のGAMI自社倉庫へ。</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/85 sm:text-base">GAMI大阪自社倉庫宛ての着払いを活用し、物流コストの削減をご提案します。事前相談・指定配送条件が必要です。運賃は個別見積りとなります。</p>
            <a href={contact} className={`${button} mt-6`}>無料相談・お見積り →</a>
          </div>
        </section>
        <MetricsBar />
        <section className={`${section} bg-white`}><div className={container}>
          <p className={label}>CHALLENGES</p><h2 className={heading}>着払い運賃に、お悩みではありませんか？</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{["返品時の着払い運賃を見直したい", "全国の店舗からの商品回収費用を抑えたい", "回収先を一つにまとめたい", "到着後の検品・再発送もまとめて依頼したい"].map(item => <p key={item} className="rounded-xl border border-zinc-200 p-4 text-sm font-semibold">{item}</p>)}</div>
          <p className="mt-5 text-sm leading-7 text-zinc-600">対象はGAMI大阪自社倉庫宛てのみです。事前に合意した配送条件に基づいて運賃をご提案します。無断での着払い発送はお控えください。</p>
        </div></section>
        <section id="services" className={section}><div className={container}>
          <p className={label}>OUR SERVICES</p><h2 className={heading}>こんな着払い物流にご活用ください。</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(item => <article key={item.en} className="overflow-hidden rounded-xl border border-zinc-200 bg-white">{item.image && <img src={item.image} alt={`${item.title}のイメージ`} width={1280} height={720} loading="lazy" className="aspect-video w-full object-contain bg-zinc-100" />}<div className="p-5"><p className={label}>{item.en}</p><h3 className="mt-2 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.body}</p></div></article>)}</div>
        </div></section>
        <section className={`${section} bg-zinc-950 text-white`}><div className={container}>
          <p className="text-xs font-bold tracking-widest text-amber-400">SPEED &amp; FLEXIBILITY</p><h2 className={heading}>着払いから、その先の作業まで。</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">{[["小ロット・単発", "一度きりの回収や少量の発送も相談歓迎。"], ["大量スポット", "数量・納期に応じて協力会社との連携も検討します。"], ["国内法人向け", "EC事業者、メーカー、販売店、物流会社からの作業外注に対応条件をご提案します。"]].map(([t,b]) => <article key={t} className="rounded-xl border border-white/20 p-5"><h3 className="font-bold text-amber-300">{t}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{b}</p></article>)}</div>
          <a href="/naishoku" className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-amber-300 hover:underline">内職・検品・流通加工について →</a><a href="/reverse-logistics" className="mt-3 block text-sm font-bold text-amber-300 hover:underline">返品・回収物流について →</a>
        </div></section>
        <section className={`${section} bg-white`}><div className={container}>
          <p className={label}>WORKFLOW</p><h2 className={heading}>ご相談から受入までの流れ</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{[["ご相談", "発送元・サイズ・数量を確認"], ["条件・お見積り", "運賃と指定配送条件を確認"], ["着払い発送", "合意した条件で大阪倉庫へ発送"], ["受入・必要作業", "到着後に合意した作業を実施"], ["報告・再発送", "必要に応じて指定先へ発送"]].map(([t,b],i) => <li key={t} className="rounded-xl border border-zinc-200 p-4"><p className={label}>STEP {i+1}</p><h3 className="mt-2 font-bold">{t}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{b}</p></li>)}</ol>
        </div></section>
        <section className={section}><div className={container}>
          <p className={label}>QUOTE CHECKLIST</p><h2 className={heading}>分かる範囲でお聞かせください。</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-600">発送元の地域、荷物のサイズ・重量、数量、発送頻度、現在の運賃、到着後の希望作業などをお知らせください。運賃と作業費は条件に応じて個別にお見積りします。未定の項目があっても構いません。</p>
          <a href={contact} className={`${button} mt-5`}>無料で相談する →</a>
        </div></section>
        <section id="faq" className={`${section} bg-white`}><div className={container}>
          <p className={label}>FAQ</p><h2 className={heading}>よくあるご質問</h2>
          <div className="mt-5 space-y-2">{faq.map(([q,a]) => <details key={q} className="rounded-xl border border-zinc-200 p-4"><summary className="cursor-pointer text-sm font-bold leading-7">{q}</summary><p className="mt-3 text-sm leading-7 text-zinc-600">{a}</p></details>)}</div>
        </div></section>
        <section id="consultation" className={section}><div className={container}><div className="grid gap-6 rounded-2xl border border-zinc-200 bg-white p-6 sm:grid-cols-[160px_1fr] sm:items-center sm:p-8">
          <img src="/images/seo-team-mayu.webp" alt="Mayu Kotera" width={1024} height={1536} loading="lazy" className="mx-auto h-40 w-auto object-contain" />
          <div><p className={label}>ONLINE CONSULTATION</p><h2 className={heading}>まずはお気軽にお聞かせください。</h2><p className="mt-3 text-sm font-bold">Mayu Kotera</p><p className="mt-2 text-sm leading-7 text-zinc-600">無料30分のGoogle Meet相談。資料や具体的な数量がなくても大丈夫です。</p><a href={booking} target="_blank" rel="noopener noreferrer" className={`${button} mt-4`}>オンライン相談予約 →</a></div>
        </div></div></section>
        <section className={`${section} bg-zinc-950 text-center text-white`}><div className={container}><p className="text-xs font-bold tracking-widest text-amber-400">FREE QUOTE</p><h2 className={heading}>着払い物流も、GAMIへ。</h2><p className="mt-4 text-sm leading-7 text-zinc-300">その他、どんな作業でもご相談ください。</p><a href={contact} className={`${button} mt-6`}>ご相談・お見積り →</a></div></section>
      </main>
      <Footer />
    </div>
  )
}
