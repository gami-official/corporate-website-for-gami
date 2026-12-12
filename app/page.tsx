import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle = "大阪の発送代行・EC物流・内職・検品｜株式会社GAMI"
const pageDescription = "発送代行・EC物流、内職・検品・ギフト梱包。大阪府守口市の自社倉庫から全国へ。365日発送対応、海外企業の国内物流もご相談ください。"

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "https://www.gamigami.net/", languages: { ja: "https://www.gamigami.net/", en: "https://www.gamigami.net/international", "x-default": "https://www.gamigami.net/" } },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/", siteName: "株式会社GAMI", title: pageTitle, description: pageDescription, images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "株式会社GAMI｜大阪の小型商品物流・内職・検品・発送代行" }] },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: ["/ogp.jpg"] },
}

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const label =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const labelDark =
  "text-[11px] font-bold tracking-[0.18em] text-amber-400"

const heading =
  "mt-3 text-[clamp(1.55rem,5.5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"

const button =
  "inline-flex min-h-[50px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400"

const caseStudies = [
  {
    "id": "apparel",
    "industry": "アパレル販売事業者様",
    "image": "/images/seo-case-apparel.webp",
    "alt": "帽子・衣類の梱包を表現したイメージ",
    "title": "届くまでの2日を、1日へ。",
    "summary": "大阪での仕分けと即日出荷を組み合わせ、お届けまでの時間を短縮しました。"
  },
  {
    "id": "distribution",
    "industry": "九州地方の事業者様",
    "image": "/images/seo-case-distribution.webp",
    "alt": "大阪を拠点に各地へ届ける物流のイメージ",
    "title": "会社は九州地方に。物流拠点は大阪へ。",
    "summary": "主要な届け先に合わせて出荷拠点を見直し、配送リードタイムの課題を解消しました。"
  },
  {
    "id": "rice",
    "industry": "ふるさと納税返礼品を扱う食品事業者様",
    "image": "/images/seo-case-rice.webp",
    "alt": "お米の返礼品と発送用ダンボールのイメージ",
    "title": "返礼品を、もっと早く。待つ間の不安を減らす。",
    "summary": "大阪で作業・発送する体制に変え、寄附者様の安心と配送確認の負担軽減につなげています。"
  },
  {
    "id": "beauty",
    "industry": "美容関連事業者様",
    "image": "/images/seo-case-beauty.webp",
    "alt": "美容商材を丁寧に梱包するイメージ",
    "title": "365日対応の、その先へ。相談と現場が近い物流。",
    "summary": "出荷できる日を増やし、素早いレスポンスと細かな提案で日々の運営を支えています。"
  },
  {
    "id": "inspection",
    "industry": "化粧品メーカー様",
    "image": "/images/seo-case-inspection.webp",
    "alt": "手袋を着けて化粧品容器を検品するイメージ",
    "title": "急な検品にも、すぐ動く。品質と納期に向き合う。",
    "summary": "急ぎの容器検品を納期までに対応。現在も大阪と九州地方で検品を行っています。"
  }
]

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.gamigami.net/#organization", name: "株式会社GAMI", alternateName: "GAMI Co., Ltd.", url: "https://www.gamigami.net/", logo: "https://www.gamigami.net/images/logo.png", telephone: "+81-6-6115-9935", email: "info@gamigami.email", address: { "@type": "PostalAddress", streetAddress: "大日町1-8-18", addressLocality: "守口市", addressRegion: "大阪府", postalCode: "570-0003", addressCountry: "JP" } },
    { "@type": "WebSite", "@id": "https://www.gamigami.net/#website", url: "https://www.gamigami.net/", name: "株式会社GAMI", inLanguage: ["ja", "en"], publisher: { "@id": "https://www.gamigami.net/#organization" } },
  ],
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] font-sans text-zinc-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster="/images/hero-logistics.png"
            className="absolute inset-0 z-0 h-full w-full object-cover"
          >
            <source
              src="/video/hero-logistics.mp4"
              type="video/mp4"
            />
          </video>

          <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/90 via-black/75 to-black/45" />

          <div className={`${container} relative z-20 py-16 sm:py-24 lg:py-32`}>
            <div className="max-w-4xl">
                             <p className="text-lg font-bold tracking-wider text-amber-400 sm:text-2xl">〜上へ。前へ。〜</p>
               <h1 className="mt-5 text-[clamp(2rem,7vw,4.4rem)] font-black leading-[1.3] tracking-tight">
                 <span className="block">早く返す。</span>
                 <span className="block">早く動く。</span>
                 <span className="block text-amber-400">物流を、前へ。</span>
               </h1>
               <p className="mt-5 text-sm font-semibold leading-7 text-white/90 sm:text-lg">発送代行・EC物流・内職・検品・流通加工</p>
               <p className="mt-2 text-base font-bold text-white sm:text-xl">全国どこからでもご相談ください。</p>

<div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/company#contact"
                  className={button}
                >
                  無料お見積り・物流のご相談 →
                </Link>

                <Link
                  href="/#services"
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-bold transition hover:bg-white/10"
                >
                  サービスを見る
                </Link>
              </div>
            </div>
          </div>
        </section>

        <MetricsBar />

        <section id="services" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OUR SERVICES</p>
            <h2 className={heading}>GAMIの物流サービス</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {[
                { id: "fulfillment", number: "02", title: "発送代行・EC物流", image: "seo-section-365-fulfillment.webp", text: "日々のEC出荷から小型商品の大量発送まで。ピッキング・梱包・送り状作成をお任せください。", detail: "ネコポス・ゆうパケット・60〜100サイズを中心に対応。", href: "/logistics" },
                { id: "inspection", number: "04", title: "内職・検品・流通加工", image: "seo-case-inspection.webp", text: "検品・袋詰め・封入・シール貼り・タグ付け。保管や発送を伴わない作業だけのご依頼も歓迎します。", detail: "スポット・短期・継続案件に対応。", href: "/naishoku" },
                { id: "gifts", number: "09", title: "ギフト発送・セット組み", image: "gami-gift-packing.webp", text: "季節ギフト・記念品・ノベルティ・限定商品などの詰め合わせ、包装、個別発送。", detail: "仕様・資材・納期に合わせてご提案。", href: "/logistics#gift" },
              ].map(item => (
                <article id={item.id} key={item.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9]">
                  <span id={`service-${item.number}`} className="block scroll-mt-24" />
                  {item.id === "inspection" && <span id="service-03" className="block scroll-mt-24" />}
                  {item.image && <figure><img src={`/images/${item.image}`} alt={`${item.title}の参考イメージ`} width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" /><figcaption className="px-5 pt-2 text-[10px] text-zinc-500">画像はサービスイメージです（AI生成画像を含みます）。</figcaption></figure>}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold leading-relaxed [word-break:auto-phrase]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-700">{item.text}</p>
                    <p className="mt-2 text-xs leading-6 text-zinc-500">{item.detail}</p>
                    <a href={item.href} className="relative z-10 mt-3 inline-flex min-h-[44px] items-center rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600" aria-label={`${item.title}の詳細を見る`}>詳しく見る →</a>
                  </div>
                </article>
              ))}
            </div>
            <div id="products" className="mt-7 scroll-mt-24 border-t border-black/10 pt-5">
              <h3 className="font-bold">主な取扱商品</h3>
              <div className="mt-3 flex flex-wrap gap-2">{["アパレル・帽子","アクセサリー・雑貨","化粧品・美容商材","アニメ・キャラクターグッズ","トレーディングカード","ノベルティ・販促品"].map(item => <span key={item} className="rounded-full bg-zinc-100 px-3 py-2 text-xs font-semibold">{item}</span>)}</div>
              <p id="spot" className="mt-4 scroll-mt-24 text-sm leading-7 text-zinc-600">単発・繁忙期・大量案件も、数量や納期に合わせてご相談いただけます。EC事業者、メーカー、商社、印刷会社、広告代理店、物流会社からのご依頼を歓迎します。</p>
              <span id="service-05" className="block scroll-mt-24" />
              <p id="beauty-logistics" className="mt-3 scroll-mt-24 text-xs leading-6 text-zinc-500">化粧品製造業（包装・表示・保管）の許可は同一倉庫内のA-produce株式会社が保有。許可が必要な工程は作業内容に応じて確認します。</p>
            </div>
          </div>
        </section>

        <section id="international" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div>
              <p className={labelDark}>JAPAN FULFILLMENT</p>
              <h2 className={heading}>海外から毎回発送するより、<br />日本に物流拠点を。</h2>
              <p className="mt-4 text-sm leading-8 text-white/80">商品をまとめて日本へ輸送し、大阪で在庫を保管。国内発送に切り替えることで、配送費や配送日数の改善につながる場合があります。返品・交換品発送や輸出入もご相談ください。</p>
              <p className="mt-3 text-xs leading-6 text-white/60">輸出入・通関・商品規制・対応範囲は個別に確認します。</p>
              <Link href="/international" lang="en" className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-white/35 px-5 py-2 text-sm font-bold">ENGLISH →</Link>
            </div>
            <figure><img src="/images/seo-section-japan-fulfillment.webp" alt="国内保管・発送のイメージ" width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover" /><figcaption className="mt-2 text-[10px] text-white/60">画像はサービスイメージです（AI生成画像を含みます）。</figcaption></figure>
          </div>
        </section>

        <section id="osaka-leadtime" className="scroll-mt-24 bg-amber-50 py-12 sm:py-16">
          <div className={container}>
            <p className={label}>COST &amp; SPEED</p>
            <h2 className={heading}>コストも、スピードも。<br />まずはご相談ください。</h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-700 sm:text-base">今の物流費を見直したい、もう少し早く届けたい。そんなお悩みをお聞かせください。他社様のお見積りをお持ちでしたら、同じ条件を確認したうえで比較・ご提案いたします。</p>
            <p className="mt-3 text-sm leading-7 text-zinc-700">お客様にとって、より良い物流を一緒に考えます。</p>
            <Link href="/company#contact" className={`${button} mt-5 w-full sm:w-auto`}>物流費・配送スピードのご相談 →</Link>
          </div>
        </section>

        <section id="case-studies" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OUR EXPERIENCE</p>
            <h2 className={heading}>物流の改善事例</h2>
            <p className="mt-3 text-xs text-zinc-500">横にスワイプしてご覧ください →</p>
            <div tabIndex={0} aria-label="物流の改善事例" className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {caseStudies.map(item => (
                <article id={`case-${item.id}`} key={item.id} className="w-[85%] shrink-0 snap-start overflow-hidden rounded-xl border border-black/10 sm:w-[48%] lg:w-[32%]">
                  <figure><img src={item.image} alt={item.alt} width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" /><figcaption className="px-4 pt-2 text-[10px] text-zinc-500">画像はサービスイメージです（AI生成画像を含みます）。</figcaption></figure>
                  <div className="p-4 sm:p-5"><p className="text-xs font-bold text-amber-700">{item.industry}</p><h3 className="mt-2 text-lg font-bold leading-relaxed [word-break:auto-phrase]">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.summary}</p></div>
                </article>
              ))}
            </div>
            <p className="mt-2 text-xs leading-6 text-zinc-500">配送日数・対応条件は各事例における内容です。</p>
          </div>
        </section>

        <section id="warehouse" className="scroll-mt-24 py-12 sm:py-16">
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <figure><img src="/images/seo-warehouse-moriguchi.webp" alt="GAMI OSAKA BASEの倉庫外観" width={900} height={675} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" /><figcaption className="mt-2 text-xs text-zinc-500">GAMI OSAKA BASE</figcaption></figure>
            <div>
              <span id="osaka-base" className="block scroll-mt-24" /><span id="osaka" className="block scroll-mt-24" /><span id="storage" className="block scroll-mt-24" /><span id="service-01" className="block scroll-mt-24" />
              <p className={label}>GAMI OSAKA BASE</p>
              <h2 className={heading}>大阪から、全国へ。</h2>
              <p className="mt-4 text-sm leading-8 text-zinc-700">大阪府守口市の約100坪の自社倉庫を主軸に、福岡・神戸の協力会社とも連携。全国の企業様の物流を支えます。</p>
              <p id="operations-365" className="mt-3 scroll-mt-24 text-sm leading-7 text-zinc-700">1坪からの保管、土日祝・年末年始の発送もご相談いただけます。出荷条件・受付締切は案件ごとに確認します。</p>
              <p id="access" className="mt-4 scroll-mt-24 text-xs leading-6 text-zinc-600">〒570-0003 大阪府守口市大日町1-8-18</p>
              <Link href="/company" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800">会社概要・許認可を見る →</Link>
              <p className="mt-3 text-xs leading-6 text-zinc-600"><Link id="cardboard" href="/danbo" className="font-bold text-amber-800 underline underline-offset-4">段ボール・梱包資材</Link>や物流に伴う輸送手配もご相談いただけます。</p>
            </div>
          </div>
        </section>

        <section id="company" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}>
            <p className={labelDark}>OUR PHILOSOPHY</p>
            <h2 className="mt-3 text-3xl font-bold tracking-wider sm:text-4xl">〜上へ。前へ。〜</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/80">GAMIのロゴは、上と前を示す矢印。現状に満足せず、常に未来進行形であり続けることを大切にしています。</p>
            <a href="/company#team" className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-300 underline underline-offset-4">役員メッセージを見る →</a><div><Link href="/company#contact" className={`${button} mt-4 w-full sm:w-auto`}>無料お見積り・お問い合わせ →</Link></div>
            <p className="mt-4 text-xs leading-6 text-white/60">詳細が未定でもご相談いただけます。営業・勧誘目的のご連絡はご遠慮ください。</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
