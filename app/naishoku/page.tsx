import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle = "大阪・神戸・福岡の内職外注・検品代行・流通加工・セット組み｜株式会社GAMI"
const pageDescription = "大阪府守口市の株式会社GAMI。大阪自社倉庫と神戸・福岡の協力会社との連携で、小ロットから大量スポット案件までご相談いただけます。内職外注・検品代行・袋詰め・シール貼り・セット組み・ギフト梱包に対応。作業のみ、スポット、継続、大量案件も全国からご相談いただけます。条件が整えば最短当日から作業開始。内職・検品・流通加工の単価1項目から無料診断。"
const image = "/images/gami-photo-inspection.webp"
export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "https://www.gamigami.net/naishoku" },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/naishoku", siteName: "株式会社GAMI", title: pageTitle, description: pageDescription, images: [image] },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: [image] },
}
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const label = "text-xs font-bold tracking-widest text-amber-700"
const heading = "mt-3 text-[clamp(1.25rem,5.5vw,2.4rem)] font-bold leading-[1.5] tracking-tight [text-wrap:balance]"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
const diagnosisHref = "/company?inquiry=diagnosis#contact"
const contactHref = "/company?inquiry=naishoku#contact"
const workItems = [
  { title: "商品検品・仕分け", en: "INSPECTION", image: "/images/gami-photo-inspection-work.webp", text: "外観・傷・汚れ・数量・品番・付属品の確認、良品と不良品の仕分け。" },
  { title: "セット組み", en: "KITTING", image: "/images/gami-photo-kitting.webp", text: "販売用セット・限定商品・付属品の同梱、定期便のセット組み。" },
  { title: "袋詰め・封入", en: "PACKING", image: "/images/gami-photo-bagging.webp", text: "OPP袋への袋詰め、封筒への封入・封緘、説明書や特典の同梱。" },
  { title: "シール貼り・タグ付け", en: "LABELING", image: "/images/gami-photo-labeling.webp", text: "バーコード・商品ラベル・値札の貼付、タグ付け。" },
  { title: "ギフト梱包", en: "GIFT PACKING", image: "/images/gami-photo-gift.webp", text: "季節ギフト・記念品・販促品の詰め合わせ、包装、カード封入。" },
  { title: "大量内職・短期作業", en: "BULK OPERATIONS", image: "/images/gami-photo-bulk-work.webp", text: "発売前や繁忙期の作業。協力会社との連携も含めて体制を検討します。" },
]
const products = ["アパレル・帽子", "アクセサリー・雑貨", "化粧品・美容商材", "キャラクターグッズ", "トレーディングカード", "ノベルティ・販促品", "ギフト・限定セット", "小型EC商品", "アーティスト・推し活グッズ", "クリエイター・SNS発ブランド"]
const faqs = [
  ["段ボール数箱の少量でも依頼できますか？", "はい。小ロットからご相談いただけます。作業内容・数量を確認してお見積りします。"],
  ["一回きりの発送や単発作業でも依頼できますか？", "はい、もちろんです。一回きりの発送、単発の検品・内職、繁忙期だけの外注も歓迎します。長期契約は必要ありません。"],
  ["急ぎの案件はいつから作業できますか？", "商品・資材の入荷、作業仕様、受入体制などの条件が整えば最短当日から開始できます。まずはご希望の納期をお知らせください。"],
  ["作業だけでも依頼できますか？", "はい。保管や発送を伴わない検品・袋詰め・セット組みなども歓迎します。"],
  ["数量や仕様が未定でも相談できますか？", "はい。計画段階でもご相談いただけます。必要な情報を一緒に整理します。"],
  ["見積りだけ、他社との比較だけでも大丈夫ですか？", "はい。無料でお見積りします。他社様のお見積りをお持ちの場合は、条件を確認して比較できるご提案をします。"],
  ["検品や内職の単価1項目だけでも診断できますか？", "はい。現在の単価・数量・作業内容を分かる範囲でお知らせください。無料で見直しのポイントをご提案します。契約義務はありません。"],
  ["メーカーから直接納品できますか？", "はい。事前に入荷条件を確認したうえで、製造元から直接納品し、検品・加工・発送までご相談いただけます。長期保管契約は不要です。"],
  ["クリエイターの限定グッズやイベント商品も依頼できますか？", "はい。袋詰め・特典封入・セット組み・オリジナル梱包など、案件単位でご相談いただけます。"],
  ["大量案件にも対応できますか？", "数万個以上の案件も作業内容・納期に応じ、大阪自社倉庫と神戸・福岡の協力会社との連携を含めて体制を検討します。"],
  ["物流会社からの作業外注も可能ですか？", "はい。人員不足や繁忙期の作業外注、既存委託先の切り替え相談も歓迎します。"],
  ["大阪以外からも依頼できますか？", "はい。全国の企業様からご相談いただけます。大阪自社倉庫と神戸・福岡の協力会社との連携により、案件に応じた対応体制をご提案します。商品の搬入・納品方法は事前にご相談ください。"],
  ["作業後に発送もお願いできますか？", "はい。保管・梱包・発送まで一括でご相談いただけます。"],
  ["化粧品のラベル貼りや検品も可能ですか？", "容器検品やセット組みなどをご相談いただけます。許可が必要な工程は同一倉庫内の協力会社の許可範囲を確認します。"],
]
const structuredData = {
  "@context": "https://schema.org", "@type": "Service", "@id": "https://www.gamigami.net/naishoku#service",
  name: "内職外注・検品代行・流通加工サービス", description: pageDescription, url: "https://www.gamigami.net/naishoku",
  provider: { "@type": "Organization", "@id": "https://www.gamigami.net/#organization", name: "株式会社GAMI", url: "https://www.gamigami.net/" },
  areaServed: { "@type": "Country", name: "Japan" },
  serviceType: ["内職作業代行", "検品代行", "流通加工", "セット組み", "袋詰め", "封入作業", "ラベル貼付", "ギフト梱包"],
}
function ServiceImage({ src, alt }: { src: string; alt: string }) {
  const pixel = src.includes("gami-pixel-") || src.includes("gami-photo-")
  return <div className="overflow-hidden rounded-lg"><img src={src} alt={alt} width={pixel ? 1280 : 1536} height={pixel ? 720 : 1024} loading="lazy" decoding="async" className={pixel ? "h-auto w-full object-contain" : "aspect-[16/10] w-full object-cover"} /></div>
}
export default function NaishokuPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" aria-hidden="true">
            <source src="/video/hero-logistics.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">INSPECTION &amp; VALUE-ADDED SERVICES</p>
            <h1 className="mt-5 text-[clamp(1.55rem,6.5vw,3.8rem)] font-bold leading-[1.4] tracking-tight">
              <span className="block text-amber-400">内職・検品・流通加工</span>
              <span className="mt-3 block text-[0.65em]">小ロットから、大量案件まで。</span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">大阪・神戸・福岡で、段ボール数箱の検品から大量のセット組みまで。<br />一回きりの作業・発送も歓迎します。</p>
            <a href={contactHref} className={`${button} mt-6 w-full sm:w-auto`}>まずは無料で相談する →</a>
          </div>
        </section>
        <MetricsBar />
        <section id="speed" className="scroll-mt-24 bg-zinc-950 py-7 text-white sm:py-10">
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">SPEED &amp; FLEXIBILITY</p>
            <h2 className="mt-3 text-3xl font-bold leading-relaxed sm:text-4xl">早く返す。<span className="block text-amber-400 sm:inline">早く動く。</span></h2>
            <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>対応スピードの詳細を見る</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[["迅速なレスポンス", "急なご相談にも速やかに対応。"], ["スピーディーなお見積り", "作業条件を確認し、迅速にご提案。"], ["最短当日から作業開始", "条件が整えば、ご依頼当日から作業します。経営層と現場が連携し、迅速に判断します。"]].map(([title, text]) => (
                <article key={title} className="rounded-xl border border-white/20 p-4"><h3 className="font-bold text-amber-300">{title}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{text}</p></article>
              ))}
            </div></div>
            </details>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">{["小ロット歓迎", "スポット歓迎", "作業だけでもOK", "繁忙期の外注歓迎", "相見積り歓迎", "継続案件歓迎"].map(item => <p key={item} className="rounded-lg border border-amber-400/30 p-3 text-center text-sm text-amber-300">{item}</p>)}</div>
            <a href="/company?inquiry=spot#contact" className={`${button} mt-5 w-full sm:w-auto`}>お急ぎの案件を相談する →</a>
            <p className="mt-3 text-xs leading-6 text-zinc-400">※作業開始日は入荷状況・作業内容・受入体制によります。</p>
          </div>
        </section>
        <section id="locations" className="scroll-mt-24 bg-[#f7f7f5] py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OSAKA / KOBE / FUKUOKA</p>
            <h2 className={heading}>大阪・神戸・福岡で、柔軟な作業体制を。</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">小ロットから大量スポット案件まで、数量・作業内容・納期に応じて対応体制をご提案します。</p>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <article className="rounded-xl border border-black/10 bg-white p-5 sm:p-6"><p className={label}>OSAKA</p><h3 className="mt-2 text-xl font-bold">株式会社GAMI</h3><p className="mt-3 text-sm leading-7 text-zinc-600">大阪府守口市の100坪の自社倉庫を拠点に、検品・流通加工・保管・発送をご相談いただけます。</p></article>
              <article className="rounded-xl border border-black/10 bg-white p-5 sm:p-6"><p className={label}>KOBE</p><h3 className="mt-2 text-xl font-bold">株式会社エスグロー</h3><p className="mt-3 text-sm leading-7 text-zinc-600">神戸の協力会社として、案件の条件に応じて協力会社と連携し、対応体制を検討します。</p></article>
              <article className="rounded-xl border border-black/10 bg-white p-5 sm:p-6"><p className={label}>FUKUOKA</p><h3 className="mt-2 text-xl font-bold">株式会社マックスエクスプレス</h3><p className="mt-3 text-sm leading-7 text-zinc-600">福岡の協力会社として、案件の条件に応じて協力会社と連携し、対応体制を検討します。</p></article>
            </div>
            <p className="mt-4 text-xs leading-6 text-zinc-500">※対応場所・受入可否・納期は案件ごとに確認します。</p>
            <a href={contactHref} className={`${button} mt-5 w-full sm:w-auto`}>大量スポット案件も相談する →</a>
          </div>
        </section>
        <section id="work-items" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={container}>
            <p id="services" className={`${label} scroll-mt-24`}>OUR SERVICES</p><h2 className={heading}>対応作業</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">必要な工程だけお任せいただけます。検品基準・梱包仕様・希望納期など、分かる範囲でお知らせください。</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {workItems.map(item => <article key={item.en} id={({ INSPECTION: "inspection", KITTING: "kitting", PACKING: "packing", LABELING: "labeling", "GIFT PACKING": "gift", "BULK OPERATIONS": "bulk" } as Record<string, string>)[item.en]} className="min-w-0 scroll-mt-24 overflow-hidden rounded-xl border border-black/10 bg-[#fafaf9]">
                <ServiceImage src={item.image} alt={`${item.title}のイメージ`} />
                <div className="p-5"><p className={label}>{item.en}</p><h3 className="mt-2 text-lg font-bold leading-7">{item.title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{item.text}</p><a href={item.en === "GIFT PACKING" ? "/company?inquiry=gift#contact" : contactHref} className={`${button} mt-4 w-full`}>作業費・納期を相談する →</a></div>
              </article>)}
            </div>
            <p className="mt-3 text-xs text-zinc-500">掲載画像はAI生成による作業イメージです。</p>
            <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="text-lg font-bold">その他、どんな作業でもご相談ください。</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">掲載していない物流関連の作業も、内容・数量・納期を確認したうえで対応可否をご案内します。</p>
              <a href={contactHref} className={`${button} mt-4 w-full sm:w-auto`}>その他の作業を相談する →</a>
            </div>
            <p id="spot" className="mt-6 scroll-mt-24 text-sm leading-7 text-zinc-700">単発・短期から毎月の継続案件まで。物流会社・倉庫会社様からの作業外注も歓迎します。</p>
          </div>
        </section>
        <section id="welcome" className="scroll-mt-24 bg-amber-50 py-10 sm:py-14">
          <div className={container}><p className={label}>YOUR CHALLENGES</p><h2 className={heading}><span className="block sm:inline">こんなお悩み、</span><span className="block sm:inline">ありませんか？</span></h2>
            <details className="group mt-4 rounded-xl border border-zinc-200 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">
                <span>よくあるご相談を詳しく見る</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-5 grid gap-2 sm:grid-cols-2">{["急な検品が発生した", "人手が足りず納期に間に合わない", "少量なので他社に断られた", "繁忙期だけ外注したい", "現在の作業費を見直したい", "今の委託先の対応が遅い"].map(item => <p key={item} className="rounded-lg bg-white p-3 text-sm font-semibold">✓ {item}</p>)}</div>
            <p className="mt-4 text-sm leading-7">数量・仕様・予算が未定でも、まずはご相談ください。同業の物流会社様からの外注や委託先の切り替え相談も歓迎します。</p>
            </div>
            </details>
            <a href={contactHref} className={`${button} mt-5 w-full sm:w-auto`}>作業について相談する →</a>
          </div>
        </section>
        <section id="unit-diagnosis" className="scroll-mt-24 bg-white py-6"><div className={container}><div className="rounded-xl border border-zinc-200 p-5"><h2 className="text-xl font-bold">今の作業単価も、無料でご相談いただけます。</h2><p className="mt-3 text-sm leading-7">検品・袋詰め・セット組みなど、1項目から比較できます。契約は不要です。</p><a href={diagnosisHref} className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline">無料単価診断を相談する →</a></div></div></section>
        <section id="creator" className="scroll-mt-24 bg-white py-6"><div className={container}><div className="rounded-xl border border-zinc-200 p-5"><h2 className="text-xl font-bold">限定グッズの加工・発送もご相談ください。</h2><a href="/creator" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline">グッズ物流の詳細 →</a></div></div></section>
        <section id="products" className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}>
            <p className={label}>PRODUCTS</p><h2 className={heading}>主な取扱商品</h2>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">{products.map(item => <div key={item} className="rounded-lg border border-black/10 bg-white p-3 text-sm font-semibold leading-6">{item}</div>)}</div>
            <p className="mt-4 text-sm leading-7 text-zinc-600">メーカー・EC事業者・商社・広告代理店・物流会社など、法人・個人事業主・クリエイターなど、事業者様向けのサービスです。</p>
          </div>
        </section>
        <section id="cosmetics" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>COSMETICS &amp; BEAUTY</p><h2 className={heading}><span className="block">化粧品・美容商材の</span><span className="block">検品・セット組み。</span></h2><p className="mt-4 text-sm leading-7 text-zinc-600">容器検品や販売用セットの梱包など、商品ごとの品質基準に沿って作業します。</p><p className="mt-3 text-xs leading-6 text-zinc-500">化粧品製造業（包装・表示・保管）の許可は同一倉庫内のA-produce株式会社が保有しています。許可が必要な作業は、許可範囲を確認してご案内します。</p></div>
            <article className="rounded-xl border border-black/10 bg-[#fafaf9] p-5 sm:p-6"><p className={label}>CASE / 化粧品メーカー様</p><h3 className="mt-3 text-lg font-bold">急な容器検品にも対応。</h3><p className="mt-3 text-sm leading-7 text-zinc-600">品質基準を確認しながら急ぎの検品作業を実施し、必要な納期に間に合わせた事例です。</p><a href="/#case-studies" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">導入事例を見る →</a></article>
          </div>
        </section>
        <section className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}>
            <div>
              <article id="fulfillment" className="scroll-mt-24 rounded-xl border border-black/10 bg-white p-5 sm:p-6"><p className={label}>FULFILLMENT</p><h2 className="mt-3 text-xl font-bold">作業後、そのまま発送。</h2><p className="mt-3 text-sm leading-7 text-zinc-600">メーカーから直接納品し、検品・加工・梱包・発送まで一括でご相談いただけます。必要な期間の保管にも対応し、長期保管契約は不要です。</p><a href="/logistics" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">発送代行・EC物流 →</a></article>
            </div>
            <p id="photography" className="mt-3 scroll-mt-24 text-xs leading-6 text-zinc-500">商品写真撮影などの付帯業務も、内容に応じてご相談いただけます。</p>
            <p id="international" className="mt-4 scroll-mt-24 text-sm leading-7 text-zinc-600">輸入後の商品検品や日本語ラベル貼付もご相談いただけます。許認可が必要な工程は条件を確認します。</p>
          </div>
        </section>
        <section id="workflow" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={container}><p className={label}>HOW TO START</p><h2 className={heading}>ご利用の流れ</h2><ol className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">{["お問い合わせ", "作業条件の確認", "無料お見積り", "作業開始・納品"].map((item,i) => <li key={item} className="rounded-lg border border-black/10 p-4"><p className={label}>0{i+1}</p><p className="mt-2 text-sm font-bold">{item}</p></li>)}</ol></div>
        </section>
        <section id="faq" className="scroll-mt-24 bg-white py-12 text-zinc-950 sm:py-16">
          <div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくある質問</h2><div className="mt-5 space-y-2">{faqs.map(([q,a]) => <details key={q} className="group rounded-xl border border-black/10 bg-white p-4"><summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold leading-7 text-zinc-950 [&::-webkit-details-marker]:hidden"><span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{q}</span><span aria-hidden="true" className="shrink-0 text-xl text-amber-700 group-open:rotate-45">+</span></summary><p className="mt-2 border-t border-black/10 pt-3 text-sm leading-7 text-zinc-600">{a}</p></details>)}</div></div>
        </section>
        <section className="bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}><p className="text-xs font-bold tracking-widest text-amber-400">COST &amp; SPEED</p><h2 className={heading}><span className="block">一度だけでも。</span><span className="block text-amber-400">小さなご依頼でも。</span></h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-zinc-300">数量・予算・仕様が未定でも大丈夫です。作業だけ、発送だけ、見積りだけでも歓迎します。まずはお困りのことをお聞かせください。</p><a href={contactHref} className={`${button} mt-6 w-full sm:w-auto`}>無料相談・お見積り →</a></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
