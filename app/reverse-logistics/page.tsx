import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const url = "https://www.gamigami.net/reverse-logistics"
const title = "返品代行・返品検品・回収物流｜リバースロジスティクス 大阪｜株式会社GAMI"
const description = "大阪府守口市のGAMI。法人向け返品受付・商品回収・検品・仕分け・再梱包・保管・再発送をご相談いただけます。EC・メーカー・物流会社の小ロットから大量スポット案件まで対応条件を個別にご提案します。"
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
const contact = "/company?inquiry=reverse-logistics#contact-form"
const booking = "https://calendar.app.google/BVm74Xj9za6xe46VA"
const services = [
  { title: "返品受付・受入管理", en: "RETURNS", body: "返品された商品の受入、数量確認、返品情報との照合をご相談いただけます。", image: "/images/gami-photo-returns-receiving.webp" },
  { title: "商品回収", en: "COLLECTION", body: "店舗・販売先・キャンペーン終了後の商品など、指定拠点への集約方法をご提案します。", image: "/images/gami-photo-product-collection.webp" },
  { title: "検品・仕分け", en: "INSPECTION", body: "外観、数量、付属品など、事前に合意した基準に沿って確認・分類します。", image: "/images/gami-photo-inspection.webp" },
  { title: "再梱包・再商品化", en: "REPACKING", body: "再販売可能と判定された商品の袋詰め、ラベル貼り、再梱包などをご相談いただけます。", image: "/images/gami-photo-kitting.webp" },
  { title: "一時保管・在庫管理", en: "STORAGE", body: "判定待ちの商品や再発送予定の商品を、条件に応じて保管します。", image: "/images/gami-photo-storage.webp" },
  { title: "再発送・交換品発送", en: "RESHIPPING", body: "ご指定の納品先への再発送や交換品の発送をご相談いただけます。", image: "/images/gami-photo-shipping.webp" },
]
const faq = [
  ["一回きりの返品・検品でも依頼できますか？", "はい。単発・小ロットのご相談も歓迎します。"],
  ["大量の返品や店舗回収も相談できますか？", "はい。数量、納期、商品特性を確認し、協力会社との連携も含めて対応可否をご提案します。"],
  ["検品だけでも依頼できますか？", "はい。検品・仕分けのみ、再梱包のみなど、必要な工程だけでもご相談ください。"],
  ["返品された商品を再販売できますか？", "お客様と合意した判定基準に基づき仕分けし、再販売可能と判断された商品の再梱包等をご相談いただけます。販売可否の最終判断はお客様にお願いします。"],
  ["化粧品なども対応できますか？", "商品と作業内容を確認し、必要な許可・品質管理条件を満たせる範囲で個別にご案内します。"],
  ["返品商品の廃棄もできますか？", "廃棄は本ページの標準サービスに含みません。処理方法はお客様と別途確認します。"],
  ["料金や数量が未定でも相談できますか？", "はい。商品、想定数量、希望作業、納期など分かる範囲でお知らせください。ご相談・お見積りは無料です。"],
]
const structuredData = {
  "@context": "https://schema.org", "@type": "Service", "@id": `${url}#service`,
  name: "返品代行・回収物流・リバースロジスティクス", description, url,
  provider: { "@type": "Organization", "@id": "https://www.gamigami.net/#organization", name: "株式会社GAMI" },
  areaServed: { "@type": "Country", name: "Japan" },
  serviceType: services.map(item => item.title),
}
export default function ReverseLogisticsPage() {
  return (
    <div lang="ja" className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" aria-hidden="true"><source src="/video/hero-logistics.mp4" type="video/mp4" /></video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-xs font-bold tracking-[0.2em] text-amber-300">REVERSE LOGISTICS</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">戻る物流を、<span className="block text-amber-400">利益に変える。</span></h1>
            <p className="mt-5 text-base font-bold">返品・回収・検品・再梱包・保管・再発送</p>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/85 sm:text-base">商品が戻ってきた、その先まで。大阪の自社倉庫を拠点に、戻り物流をサポートします。小ロットから大量スポット案件までご相談ください。</p>
            <a href={contact} className={`${button} mt-6`}>無料相談・お見積り →</a>
          </div>
        </section>
        <MetricsBar />
        <section className={`${section} bg-white`}><div className={container}>
          <p className={label}>CHALLENGES</p><h2 className={heading}>返品業務に、時間を取られていませんか？</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{["ECの返品処理に人手が足りない", "店舗から戻った商品の仕分けが追いつかない", "返品在庫の状態が分からず再販売できない", "繁忙期や一斉回収だけ外注したい"].map(item => <p key={item} className="rounded-xl border border-zinc-200 p-4 text-sm font-semibold">{item}</p>)}</div>
          <p className="mt-5 text-sm leading-7 text-zinc-600">返品後の作業を整理し、再販売できる商品の活用や業務負担の軽減につなげます。</p>
        </div></section>
        <section id="services" className={section}><div className={container}>
          <p className={label}>OUR SERVICES</p><h2 className={heading}>戻り物流の6つのサービス</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(item => <article key={item.en} className="overflow-hidden rounded-xl border border-zinc-200 bg-white">{item.image && <img src={item.image} alt={`${item.title}の参考イメージ（生成画像）`} width={1280} height={720} loading="lazy" className="aspect-video w-full object-contain bg-zinc-100" />}<div className="p-5"><p className={label}>{item.en}</p><h3 className="mt-2 text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.body}</p></div></article>)}</div>
        </div></section>
        <section className={`${section} bg-zinc-950 text-white`}><div className={container}>
          <p className="text-xs font-bold tracking-widest text-amber-400">SPEED &amp; FLEXIBILITY</p><h2 className={heading}>必要な作業だけでも、GAMIへ。</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">{[["小ロット・単発", "一度きりの返品検品や少量の再梱包も相談歓迎。"], ["大量スポット", "数量・納期に応じて協力会社との連携も検討します。"], ["国内法人向け", "EC事業者、メーカー、販売店、物流会社からの作業外注に対応条件をご提案します。"]].map(([t,b]) => <article key={t} className="rounded-xl border border-white/20 p-5"><h3 className="font-bold text-amber-300">{t}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{b}</p></article>)}</div>
          <a href="/naishoku" className="mt-5 inline-flex min-h-11 items-center text-sm font-bold text-amber-300 hover:underline">内職・検品・流通加工について →</a>
        </div></section>
        <section className={`${section} bg-white`}><div className={container}>
          <p className={label}>WORKFLOW</p><h2 className={heading}>返品から再発送までの流れ</h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{[["ご相談", "作業範囲・判定基準を確認"], ["受入・回収", "指定拠点へ商品を集約"], ["検品・仕分け", "基準に沿って状態を確認"], ["再梱包・保管", "判定結果と指示に応じて処理"], ["再発送・報告", "指定先へ発送し結果を共有"]].map(([t,b],i) => <li key={t} className="rounded-xl border border-zinc-200 p-4"><p className={label}>STEP {i+1}</p><h3 className="mt-2 font-bold">{t}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{b}</p></li>)}</ol>
        </div></section>
        <section className={section}><div className={container}>
          <p className={label}>QUOTE CHECKLIST</p><h2 className={heading}>分かる範囲でお聞かせください。</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-600">商品・数量・返品頻度・検品基準・希望納期・再発送先など。受入、作業、保管、運賃などの条件に応じて個別にお見積りします。未定の項目があっても構いません。</p>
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
        <section className={`${section} bg-zinc-950 text-center text-white`}><div className={container}><p className="text-xs font-bold tracking-widest text-amber-400">FREE QUOTE</p><h2 className={heading}>戻る物流も、GAMIへ。</h2><p className="mt-4 text-sm leading-7 text-zinc-300">その他、どんな作業でもご相談ください。</p><a href={contact} className={`${button} mt-6`}>ご相談・お見積り →</a></div></section>
      </main>
      <Footer />
    </div>
  )
}
