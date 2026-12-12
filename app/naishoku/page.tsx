import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle = "大阪の内職外注・検品代行・流通加工・セット組み｜株式会社GAMI"
const pageDescription = "大阪府守口市の株式会社GAMI。内職外注・検品代行・袋詰め・シール貼り・セット組み・ギフト梱包に対応。作業のみ、スポット、継続、大量案件も全国からご相談いただけます。"
const image = "/images/seo-section-logistics-team.webp"
export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "https://www.gamigami.net/naishoku" },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/naishoku", siteName: "株式会社GAMI", title: pageTitle, description: pageDescription, images: [image] },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: [image] },
}
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const label = "text-xs font-bold tracking-widest text-amber-700"
const heading = "mt-3 text-[clamp(1.5rem,4.5vw,2.4rem)] font-bold leading-[1.5] tracking-tight [overflow-wrap:anywhere]"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
const contactHref = "/company#contact"
const workItems = [
  { title: "商品検品・仕分け", en: "INSPECTION", image: "/images/seo-case-inspection.webp", text: "外観・傷・汚れ・数量・品番・付属品の確認、良品と不良品の仕分け。" },
  { title: "セット組み", en: "KITTING", image: null, text: "販売用セット・限定商品・付属品の同梱、定期便のセット組み。" },
  { title: "袋詰め・封入", en: "PACKING", image: "/images/seo-warehouse-processing-clean.webp", text: "OPP袋への袋詰め、封筒への封入・封緘、説明書や特典の同梱。" },
  { title: "シール貼り・タグ付け", en: "LABELING", image: null, text: "バーコード・商品ラベル・値札の貼付、タグ付け。" },
  { title: "ギフト梱包", en: "GIFT PACKING", image: null, text: "季節ギフト・記念品・販促品の詰め合わせ、包装、カード封入。" },
  { title: "大量内職・短期作業", en: "BULK OPERATIONS", image: "/images/seo-section-japan-fulfillment.webp", text: "発売前や繁忙期の作業。協力会社との連携も含めて体制を検討します。" },
]
const products = ["アパレル・帽子", "アクセサリー・雑貨", "化粧品・美容商材", "キャラクターグッズ", "トレーディングカード", "ノベルティ・販促品", "ギフト・限定セット", "小型EC商品"]
const faqs = [
  ["作業だけでも依頼できますか？", "はい。保管や発送を伴わない検品・袋詰め・セット組みなども歓迎します。"],
  ["小ロットや大量案件も可能ですか？", "数量にかかわらずご相談ください。数万個以上の案件も、作業内容と納期に応じて体制を検討します。"],
  ["単発・急ぎの依頼も可能ですか？", "スポット・短期・継続案件に対応しています。急ぎの案件も作業条件を確認し、対応可否をご案内します。"],
  ["作業後に発送もお願いできますか？", "はい。保管・梱包・発送まで一括でご相談いただけます。"],
]
const structuredData = {
  "@context": "https://schema.org", "@type": "Service", "@id": "https://www.gamigami.net/naishoku#service",
  name: "内職外注・検品代行・流通加工サービス", description: pageDescription, url: "https://www.gamigami.net/naishoku",
  provider: { "@type": "Organization", "@id": "https://www.gamigami.net/#organization", name: "株式会社GAMI", url: "https://www.gamigami.net/" },
  areaServed: { "@type": "Country", name: "Japan" },
  serviceType: ["内職作業代行", "検品代行", "流通加工", "セット組み", "袋詰め", "封入作業", "ラベル貼付", "ギフト梱包"],
}
function ServiceImage({ src, alt, hero = false }: { src: string; alt: string; hero?: boolean }) {
  return <figure className="overflow-hidden rounded-xl"><img src={src} alt={alt} width={1536} height={1024} loading={hero ? "eager" : "lazy"} fetchPriority={hero ? "high" : "auto"} decoding="async" className="aspect-[16/10] w-full object-cover" /><figcaption className={`px-3 py-2 text-[11px] ${hero ? "text-zinc-300" : "text-zinc-500"}`}>サービスイメージ</figcaption></figure>
}
export default function NaishokuPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <section className="bg-zinc-950 text-white">
          <div className={`${container} grid gap-7 py-12 sm:py-16 lg:grid-cols-2 lg:items-center`}>
            <div className="min-w-0">
              <p className="text-xs font-bold tracking-widest text-amber-400">INSPECTION &amp; VALUE-ADDED SERVICES</p>
              <h1 className="mt-5 text-[clamp(1.75rem,5.5vw,3.2rem)] font-black leading-[1.4] tracking-tight">
                <span className="block">内職・検品・流通加工。</span>
                <span className="block text-amber-400">作業だけでも、GAMIへ。</span>
              </h1>
              <p className="mt-5 text-sm leading-8 text-zinc-300 sm:text-base">人手不足や急な作業依頼に。必要な工程だけを外注できます。全国の企業様からのご相談を歓迎します。</p>
              <Link href={contactHref} className={`${button} mt-6 w-full sm:w-auto`}>ご相談・お見積り →</Link>
            </div>
            <ServiceImage src={image} alt="内職・流通加工の作業イメージ" hero />
          </div>
        </section>
        <MetricsBar />
        <section id="work-items" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OUR SERVICES</p><h2 className={heading}>対応作業</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workItems.map(item => <article key={item.en} id={item.en === "GIFT PACKING" ? "gift" : undefined} className="min-w-0 scroll-mt-24 overflow-hidden rounded-xl border border-black/10 bg-[#fafaf9]">
                {item.image ? <ServiceImage src={item.image} alt={`${item.title}のイメージ`} /> : <div className="flex aspect-[16/10] items-center justify-center bg-zinc-950 text-amber-400"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" className="h-16 w-16" aria-hidden="true"><path d="M8 22 32 10l24 12v28L32 60 8 50V22Zm0 0 24 12 24-12M32 34v26M20 16l24 12" /></svg></div>}
                <div className="p-5"><p className={label}>{item.en}</p><h3 className="mt-2 text-lg font-bold leading-7">{item.title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{item.text}</p></div>
              </article>)}
            </div>
            <p id="spot" className="mt-6 scroll-mt-24 text-sm leading-7 text-zinc-700">単発・短期から毎月の継続案件まで。物流会社・倉庫会社様からの作業外注も歓迎します。</p>
          </div>
        </section>
        <section id="products" className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}>
            <p className={label}>PRODUCTS</p><h2 className={heading}>主な取扱商品</h2>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{products.map(item => <div key={item} className="rounded-lg border border-black/10 bg-white p-3 text-sm font-semibold leading-6">{item}</div>)}</div>
            <p className="mt-4 text-sm leading-7 text-zinc-600">メーカー・EC事業者・商社・広告代理店・物流会社など、法人・事業者様向けのサービスです。</p>
          </div>
        </section>
        <section id="cosmetics" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>COSMETICS &amp; BEAUTY</p><h2 className={heading}><span className="block">化粧品・美容商材の</span><span className="block">検品・セット組み。</span></h2><p className="mt-4 text-sm leading-7 text-zinc-600">容器検品や販売用セットの梱包など、商品ごとの品質基準に沿って作業します。</p><p className="mt-3 text-xs leading-6 text-zinc-500">化粧品製造業（包装・表示・保管）の許可は同一倉庫内の協力会社が保有しています。許可が必要な作業は、許可範囲を確認してご案内します。</p></div>
            <article className="rounded-xl border border-black/10 bg-[#fafaf9] p-5 sm:p-6"><p className={label}>CASE / 化粧品メーカー様</p><h3 className="mt-3 text-lg font-bold">急な容器検品にも対応。</h3><p className="mt-3 text-sm leading-7 text-zinc-600">品質基準を確認しながら急ぎの検品作業を実施し、必要な納期に間に合わせた事例です。</p><Link href="/#case-studies" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">導入事例を見る →</Link></article>
          </div>
        </section>
        <section id="photography" className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}>
            <div className="grid gap-5 sm:grid-cols-2">
              <article className="rounded-xl border border-black/10 bg-white p-5 sm:p-6"><p className={label}>PHOTOGRAPHY</p><h2 className="mt-3 text-xl font-bold">商品写真撮影</h2><p className="mt-3 text-sm leading-7 text-zinc-600">ECサイト掲載用の商品撮影も承ります。撮影内容・カット数・納品形式は個別にご相談ください。</p></article>
              <article id="fulfillment" className="scroll-mt-24 rounded-xl border border-black/10 bg-white p-5 sm:p-6"><p className={label}>FULFILLMENT</p><h2 className="mt-3 text-xl font-bold">作業後、そのまま発送。</h2><p className="mt-3 text-sm leading-7 text-zinc-600">商品を別の拠点に移さず、保管・梱包・全国への発送まで一括でご相談いただけます。</p><Link href="/logistics" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">発送代行・EC物流 →</Link></article>
            </div>
            <p id="international" className="mt-4 scroll-mt-24 text-sm leading-7 text-zinc-600">輸入後の商品検品や日本語ラベル貼付もご相談いただけます。許認可が必要な工程は条件を確認します。</p>
          </div>
        </section>
        <section id="workflow" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={container}><p className={label}>HOW TO START</p><h2 className={heading}>ご利用の流れ</h2><ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{["お問い合わせ", "作業条件の確認", "お見積り・準備", "作業・納品"].map((item,i) => <li key={item} className="rounded-lg border border-black/10 p-4"><p className={label}>0{i+1}</p><p className="mt-2 text-sm font-bold">{item}</p></li>)}</ol></div>
        </section>
        <section id="faq" className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくある質問</h2><div className="mt-5 space-y-2">{faqs.map(([q,a]) => <details key={q} className="group rounded-xl border border-black/10 bg-white p-4"><summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold leading-7 [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="shrink-0 text-xl text-amber-700 group-open:rotate-45">+</span></summary><p className="mt-2 border-t border-black/10 pt-3 text-sm leading-7 text-zinc-600">{a}</p></details>)}</div></div>
        </section>
        <section className="bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}><p className="text-xs font-bold tracking-widest text-amber-400">COST &amp; SPEED</p><h2 className={heading}><span className="block">作業費も、納期も。</span><span className="block text-amber-400">まずはご相談ください。</span></h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-zinc-300">他社様のお見積りをお持ちでしたら、作業条件を確認し、比較できるお見積りをご提案します。数量や仕様が未定でもお気軽にご相談ください。</p><Link href={contactHref} className={`${button} mt-6 w-full sm:w-auto`}>ご相談・お見積り →</Link></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
