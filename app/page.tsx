import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"
import { UnitCostSimulator } from "@/components/unit-cost-simulator"
import { LogisticsCostSimulator } from "@/components/logistics-cost-simulator"

const pageTitle = "大阪の発送代行・EC物流・内職・検品｜株式会社GAMI"
const pageDescription = "発送代行・EC物流、内職・検品・ギフト梱包。大阪府守口市の自社倉庫から全国へ。大阪・神戸・福岡の連携で小ロットから大量検品まで相談歓迎。365日発送対応、海外企業の国内物流もご相談ください。"

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: "https://www.gamigami.net/", languages: { ja: "https://www.gamigami.net/", en: "https://www.gamigami.net/international", "x-default": "https://www.gamigami.net/" } },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/", siteName: "株式会社GAMI", title: pageTitle, description: pageDescription, images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "株式会社GAMI｜大阪の小型商品物流・内職・検品・発送代行" }] },
  twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images: ["/ogp.jpg"] },
}

const bookingUrl = "https://calendar.app.google/BVm74Xj9za6xe46VA"

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const label =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const labelDark =
  "text-[11px] font-bold tracking-[0.18em] text-amber-400"

const heading =
  "mt-3 text-[clamp(1.375rem,5.2vw,2.5rem)] font-bold leading-[1.45] tracking-tight [text-wrap:balance] [word-break:auto-phrase]"

const button =
  "inline-flex min-h-[50px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400"

const caseStudies = [
  {
    "id": "apparel",
    "industry": "アパレル販売事業者様",
    "image": "/images/gami-photo-case-apparel.webp",
    "alt": "帽子・衣類の梱包を表現したイメージ",
    "title": "届くまでの2日を、1日へ。",
    "summary": "大阪での仕分けと即日出荷を組み合わせ、お届けまでの時間を短縮しました。"
  },
  {
    "id": "distribution",
    "industry": "九州地方の事業者様",
    "image": "/images/gami-photo-case-distribution.webp",
    "alt": "大阪を拠点に各地へ届ける物流のイメージ",
    "title": "会社は九州地方に。物流拠点は大阪へ。",
    "summary": "主要な届け先に合わせて出荷拠点を見直し、配送リードタイムの課題を解消しました。"
  },
  {
    "id": "rice",
    "industry": "ふるさと納税返礼品を扱う食品事業者様",
    "image": "/images/gami-photo-case-rice.webp",
    "alt": "お米の返礼品と発送用ダンボールのイメージ",
    "title": "返礼品を、もっと早く。待つ間の不安を減らす。",
    "summary": "大阪で作業・発送する体制に変え、寄附者様の安心と配送確認の負担軽減につなげています。"
  },
  {
    "id": "beauty",
    "industry": "美容関連事業者様",
    "image": "/images/gami-photo-case-beauty.webp",
    "alt": "美容商材を丁寧に梱包するイメージ",
    "title": "365日対応の、その先へ。相談と現場が近い物流。",
    "summary": "出荷できる日を増やし、素早いレスポンスと細かな提案で日々の運営を支えています。"
  },
  {
    "id": "inspection",
    "industry": "化粧品メーカー様",
    "image": "/images/gami-photo-case-inspection.webp",
    "alt": "手袋を着けて化粧品容器を検品するイメージ",
    "title": "急な検品にも、すぐ動く。品質と納期に向き合う。",
    "summary": "急ぎの容器検品を納期までに対応。現在も大阪と九州地方で検品を行っています。"
  }
]

const homeFaq = [
  {q: "専属の物流窓口を依頼できますか？", a: "はい。有料オプションとして専属窓口やブランド別の物流オペレーションをご提案します。対応範囲・費用は個別にご相談ください。"},
  {q: "単価1項目だけでも無料診断できますか？", a: "はい。内職・検品・流通加工・運賃など、現在の単価と作業内容をお知らせください。契約義務はありません。"},
  {q: "保管だけの依頼はできますか？", a: "当社は作業・発送に伴う保管を中心としています。保管のみの場合は、条件に合う他の倉庫をご紹介できる場合があります。"},
  {q: "少量の商品でも依頼できますか？", a: "はい。段ボール数箱からでもご相談ください。物流作業・発送に伴う保管は1坪からご相談いただけます。"},
  {q: "1回限りのスポット依頼でも大丈夫ですか？", a: "はい。一回きりの発送や内職・検品だけのご依頼も歓迎します。継続契約は必要ありません。"},
  {q: "内職や検品だけでも依頼できますか？", a: "はい。保管や発送を伴わない作業だけのご依頼も歓迎します。"},
  {q: "オンラインで相談できますか？", a: "はい。無料のオンライン相談をご予約いただけます。予約ページからご都合のよい日時を選び、Google MeetでMayu Koteraにご相談ください。"},
  {q: "急ぎの案件はいつから作業できますか？", a: "商品の入荷状況や作業内容、空き状況に応じて、最短当日から作業開始できます。"},
  {q: "他社の見積りと比較できますか？", a: "はい。共有可能な見積書・請求書・単価表、または現在の単価をお知らせください。数量・作業範囲・運賃等の条件を確認し、速やかに比較・ご提案します。機密情報や個人情報は伏せていただいて構いません。"},
  {q: "比較見積りだけでも大丈夫ですか？", a: "もちろんです。契約や委託先の変更を前提とする必要はありません。見積書がなくても現在の単価が分かればご相談いただけます。資料はフォーム送信後にメールでお送りいただけます。"},
  {q: "数量や納期が未定でも相談できますか？", a: "はい。計画段階からご相談ください。分かる範囲でお聞かせいただければ大丈夫です。"},
  {q: "大阪以外からも依頼できますか？", a: "はい。全国の企業様からのご相談を歓迎します。"},
  {q: "見積りだけでも大丈夫ですか？", a: "はい。正式なご依頼が決まっていなくても、無料でお見積りをご相談いただけます。"},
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
            preload="metadata"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
          >
            <source
              src="/video/hero-logistics.mp4"
              type="video/mp4"
            />
          </video>

          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />

          <div className={`${container} relative py-16 sm:py-24 lg:py-32`}>
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">OSAKA / LOGISTICS / FULFILLMENT</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">
              <span className="block">小さな商品に、</span>
              <span className="block text-amber-400">大きな物流力を。</span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/90 sm:text-lg">内職・検品・流通加工・保管・発送代行。<br />一度きりのご依頼から、日々の物流まで。</p>
            <div className="mt-6 max-w-xl rounded-xl border border-white/20 bg-black/35 p-4 sm:p-5">
              <p className="flex items-center gap-2 text-sm font-bold text-emerald-300"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />新規案件受付中</p>
              <p className="mt-2 text-sm leading-7 text-white/90">少量・単発・短期から、小型商品の大量案件まで。<br />内職だけでも、検品だけでも、発送だけでも歓迎します。</p>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href="/company#contact" className={`${button} w-full sm:w-auto sm:px-8`}>無料相談・お見積り →</a>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[50px] w-full items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto">オンライン相談を予約する ↗</a>
            </div>
            <p className="mt-3 text-xs leading-6 text-white/85 sm:text-sm">見積りだけでも大歓迎。契約不要。<br />数量・納期・予算が未定でもご相談ください。</p>
          </div>
        </section>

        <MetricsBar />

        <section id="speed" className="scroll-mt-24 bg-zinc-950 py-7 text-white sm:py-10">
          <div className={container}>
            <p className={labelDark}>GAMI SPEED RESPONSE</p>
            <h2 className={heading}><span className="block sm:inline-block">規模より、機動力。</span><span className="block sm:inline-block">設備より、成果。</span></h2>
            <p className="mt-3 text-sm leading-7 text-white/90">ご相談から作業開始まで、経営層と現場が連携し、必要な物流を速やかにご提案します。</p>
            <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>対応スピード・GAMIの強みを詳しく見る</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["01", "迅速なレスポンス", "ご相談を受けたら、現場と速やかに共有します。"],
                ["02", "スピーディーなお見積り", "条件を確認し、速やかにご提案します。"],
                ["03", "最短当日から作業開始", "商品の入荷状況・作業内容・空き状況に応じて対応します。"],
              ].map(([number, title, text]) => (
                <article key={number} className="rounded-xl border border-white/15 p-4 sm:p-5">
                  <p className="text-xs font-bold text-amber-400">{number}</p>
                  <h3 className="mt-2 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/80">{text}</p>
                </article>
              ))}
            </div>
            <div className="mt-6 grid gap-5 border-t border-white/20 pt-6 md:grid-cols-3">
              <article><h3 className="text-lg font-bold text-amber-300">必要な作業を、必要な分だけ。</h3><p className="mt-2 text-sm leading-7 text-white/85">倉庫を埋めることが目的ではありません。保管だけなら、より適した倉庫をご紹介します。商品が動き、売上が生まれる。その成長を支えるのがGAMIです。</p></article>
              <article><h3 className="text-lg font-bold text-amber-300">経営層が直接動く。</h3><p className="mt-2 text-sm leading-7 text-white/85">大手の設備・ネットワークには強みがあります。しかし規模と対応力は別の話。担当者任せにせず、代表・専務が連携して判断します。</p></article>
              <article><h3 className="text-lg font-bold text-amber-300">設備より、仕事の成果。</h3><p className="mt-2 text-sm leading-7 text-white/85">最新設備が必ず生産性や処理能力を高めるとは限りません。商品・物量・工程に合わせ、人員配置や設備を選びます。</p></article>
            </div>
            </div>
            </details>
            <a href="/company?inquiry=spot#contact" className={`${button} mt-5`}>お急ぎの案件を相談する →</a>
          </div>
        </section>

        

        <section id="services" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OUR SERVICES</p>
            <h2 className={heading}>GAMIの物流サービス</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {[
                { id: "inspection", number: "04", title: "内職・検品・流通加工", image: "gami-photo-inspection.webp", text: "検品・袋詰め・封入・シール貼り・タグ付け。保管や発送を伴わない作業だけのご依頼も歓迎します。", detail: "大阪・神戸・福岡で対応。小ロットから大量スポット・継続案件まで相談歓迎。", href: "/naishoku", quote: "naishoku", action: "作業費・納期を相談する" },
                { id: "fulfillment", number: "02", title: "発送代行・EC物流", image: "gami-photo-shipping.webp", text: "日々のEC出荷から小型商品の大量発送まで。ピッキング・梱包・送り状作成をお任せください。", detail: "ネコポス・ゆうパケット・60〜100サイズを中心に対応。", href: "/logistics", quote: "logistics", action: "発送費を見積もる" },
                { id: "reverse-logistics", number: "reverse", title: "返品・回収物流（リバースロジスティクス）", image: "gami-photo-reverse-logistics.webp", text: "戻る物流を、利益に変える。返品受付・回収・検品・再梱包・保管・再発送までサポートします。", detail: "小ロットから大量スポット案件までご相談ください。", href: "/reverse-logistics", quote: "reverse", action: "返品・回収物流を相談する" },
                { id: "collect-logistics", number: "collect", title: "着払いロジスティクス", image: "gami-photo-collect-logistics.webp", text: "着払いでも、元払い水準の運賃へ。GAMI大阪自社倉庫宛ての着払い運賃削減をご提案します。返品・商品回収から検品・再発送までご相談ください。", detail: "大阪自社倉庫宛て限定。事前相談・指定配送条件あり。運賃は個別見積り。", href: "/collect-logistics", quote: "collect", action: "着払い運賃を相談する" },
                { id: "gifts", number: "09", title: "ギフト発送・セット組み", image: "gami-photo-gift.webp", text: "季節ギフト・記念品・ノベルティ・限定商品などの詰め合わせ、包装、個別発送。", detail: "仕様・資材・納期に合わせてご提案。", href: "/gift", quote: "gift", action: "ギフト梱包を相談する" },
              ].map(item => (
                <article id={item.id} key={item.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9]">
                  <span id={`service-${item.number}`} className="block scroll-mt-24" />
                  {item.id === "inspection" && <span id="service-03" className="block scroll-mt-24" />}
                  {item.image && <figure><img src={`/images/${item.image}`} alt={`${item.title}の参考イメージ（生成画像）`} width={1280} height={720} loading="lazy" decoding="async" className="h-auto w-full" /></figure>}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold leading-relaxed [word-break:auto-phrase]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-700">{item.text}</p>
                    <p className="mt-2 text-xs leading-6 text-zinc-500">{item.detail}</p>
                    <a href={item.href} className="relative z-10 mt-3 inline-flex min-h-[44px] items-center rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600" aria-label={`${item.title}の詳細を見る`}>サービス詳細 →</a>
                    <a href={(item.id === "reverse-logistics" || item.id === "collect-logistics") ? "/company#contact" : `/company?inquiry=${item.quote}#contact`} className={`${button} mt-3 w-full`}>{item.action} →</a>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-7 rounded-2xl border border-amber-200 bg-[#fbfaf7] p-5 sm:p-8">
              <p className={label}>INSPECTION &amp; VALUE-ADDED SERVICES</p>
              <h3 className="mt-3 text-xl font-bold sm:text-2xl">小ロットから、大量スポット案件まで。</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-700">大阪の自社倉庫と神戸・福岡の協力会社との連携により、案件の規模や納期に応じた柔軟な作業体制をご提案します。</p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-black/10 bg-white p-4"><h4 className="text-xl font-bold">大阪</h4><p className="mt-2 text-sm text-zinc-700">株式会社GAMI（自社倉庫）</p></div>
                <div className="rounded-xl border border-black/10 bg-white p-4"><h4 className="text-xl font-bold">神戸</h4><p className="mt-2 text-sm text-zinc-700">株式会社エスグロー（協力会社）</p></div>
                <div className="rounded-xl border border-black/10 bg-white p-4"><h4 className="text-xl font-bold">福岡</h4><p className="mt-2 text-sm text-zinc-700">株式会社マックスエクスプレス（協力会社）</p></div>
              </div>
              <p className="mt-5 font-bold">その他、どんな作業でもご相談ください。</p>
              <a href="/naishoku" className={`${button} mt-4`}>内職・検品・流通加工の詳細を見る →</a>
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

        <section id="why-outsource" className="scroll-mt-24 bg-[#fbfaf7] py-8 sm:py-12">
          <div className={container}>
            <p className={label}>BREAK THE STATUS QUO</p>
            <h2 className={heading}><span className="block">物流に追われる経営から。</span><span className="block text-amber-700">事業を伸ばす経営へ。</span></h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl bg-zinc-950 p-5 text-white sm:p-8">
                <p className={labelDark}>自社で物流を行っている企業様へ</p>
                <h3 className="mt-3 text-2xl font-bold leading-relaxed">その仕事、<br /><span className="block">御社がやる必要が</span><span className="block">ありますか？</span></h3>
                <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>自社物流を見直す理由</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><p className="mt-4 text-sm leading-8 text-white/85">開梱、検品、セット組み、ギフト包装、梱包、送り状作成、運賃交渉、荷物の持ち込み、配送会社との調整。既存の社員が行えば追加の外注費はかかりません。しかし、その時間も人材も場所も無料ではありません。</p>
                <p className="mt-4 text-lg font-bold leading-relaxed text-amber-300">社員の時間を、もっと売上を生む仕事へ。<br />オフィスを、新しい仕事が生まれる場所へ。</p>
                <p className="mt-3 text-sm leading-7 text-white/85">注文が増えるたびに人員やスペースを増やす前に、物流はプロへ。営業・商品開発・販路拡大に集中できる体制を考えませんか。</p>
                </div>
            </details>
            <a href="/company?inquiry=logistics#contact" className={`${button} mt-5 w-full`}>自社物流の外注を相談する →</a>
              </article>
              <article className="rounded-2xl border border-amber-200 bg-white p-5 sm:p-8">
                <p className={label}>すでに物流を委託している企業様へ</p>
                <h3 className="mt-3 text-2xl font-bold leading-relaxed">その物流会社、<br />本当に最適ですか？</h3>
                <details className="group mt-4 rounded-xl border border-zinc-200 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">
                <span>物流会社を比較する理由</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><ul className="mt-4 space-y-2 text-sm leading-7 text-zinc-700">
                  {["返信が遅いのに待っている。", "急な依頼を断られても我慢している。", "値上げされても比較していない。", "融通が利かなくても諦めている。"].map(text => <li key={text} className="flex gap-2"><span aria-hidden="true" className="font-bold text-amber-700">✓</span><span>{text}</span></li>)}
                </ul>
                <p className="mt-4 text-lg font-bold leading-relaxed text-amber-800">物流会社に、御社が合わせる必要はありません。</p>
                <p className="mt-3 text-sm leading-7 text-zinc-700">お客様の事業に合わせた物流を提案するのが私たちの仕事です。今の価格・品質・対応力・スピードを、GAMIと比較してください。</p>
                </div>
            </details>
            <a href="/company?inquiry=compare#contact" className={`${button} mt-5 w-full`}>今の物流会社と比較する →</a>
              </article>
            </div>
            <div className="mt-6 rounded-2xl bg-zinc-950 p-5 text-white sm:p-8">
              <p className={labelDark}>DECISION FOR THE FUTURE</p>
              <h3 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl"><span className="block">これまでの<span className="block sm:inline-block">お付き合いも大切に。</span></span><span className="mt-2 block text-amber-300">これからの未来は、<span className="block sm:inline-block">もっと大切に。</span></span></h3>
              <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>私たちの考え方を詳しく見る</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><p className="mt-4 max-w-3xl text-sm leading-8 text-white/85 sm:text-base">長年のお付き合い、信頼関係、これまでの経緯。その大切さは私たちも経営者として十分に理解しています。しかし、社員や仲間を守り、会社を成長させることが最優先ではないでしょうか。現状維持が最善とは限りません。物流の見直しで、社員への還元や新たな事業への投資という選択肢を広げましょう。</p></div>
            </details>
            
            </div>
            <h3 className="mt-9 text-xl font-bold sm:text-2xl">物流を任せ、経営資源を取り戻す。<span className="block text-sm mt-2 text-amber-800">5つの経営メリット</span></h3>
            <details className="group mt-4 rounded-xl border border-zinc-200 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">
                <span>時間・人材・スペース・利益・成長の詳細</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["01", "時間を取り戻す。", "梱包・発送の時間を、営業・商品開発・販路拡大へ。"],
                ["02", "人材を取り戻す。", "社員が本来の能力を発揮できる仕事に集中しやすくする。"],
                ["03", "スペースを取り戻す。", "在庫や段ボールに占有されたオフィスを、仕事を生む場所へ。"],
                ["04", "利益を見直す。", "人件費・家賃・残業・運賃・資材・管理工数を含めた総コストで比較する。"],
                ["05", "成長の機会を取り戻す。", "専門の物流会社と連携し、繁忙期の負担や作業ミスを減らし、事業拡大に備える。"],
              ].map(([number, title, text]) => (
                <article key={number} className="rounded-xl border border-black/10 bg-white p-5">
                  <p className="text-2xl font-bold text-amber-700">{number}</p>
                  <h4 className="mt-2 text-lg font-bold">{title}</h4>
                  <p className="mt-2 text-sm leading-7 text-zinc-700">{text}</p>
                </article>
              ))}
            </div>
            </div>
            </details>
            <h3 className="mt-8 text-2xl font-bold">インコストという名の、見えないコスト。</h3>
            <LogisticsCostSimulator />
          </div>
        </section>

        <section id="creator" className="scroll-mt-24 bg-[#fbfaf7] py-10 sm:py-14">
          <div className={container}>
            <p className={label}>CREATOR &amp; FAN BUSINESS</p>
            <h2 className={heading}><span className="block sm:inline-block">人気が出ることを、</span><span className="block sm:inline-block">恐れないでください。</span></h2>
            <div className="mt-5 grid items-center gap-5 md:grid-cols-2">
              <img src="/images/gami-photo-studio.webp" alt="グッズの検品・梱包・発送の参考イメージ（生成画像）" width={1280} height={720} loading="lazy" decoding="async" className="h-auto w-full rounded-xl " />
              <div><p className="text-lg font-bold">商品だけ、GAMIへ。</p><p className="mt-3 text-sm leading-7 text-zinc-700">アーティスト・アイドル・作家・クリエイター・SNS発ブランドの皆様へ。メーカー直納、期間限定の物流、印刷段ボール、検品・梱包・発送まで。個人住所の公開を抑える発送方法もオプションでご相談いただけます。</p><p className="mt-3 font-bold"><span className="block">あなたは、作品をつくる。</span><span className="block">私たちは、感動を届ける。</span></p><a href="/creator" className={`${button} mt-4`}>グッズ物流の詳細を見る →</a></div>
            </div>
          </div>
        </section>

        <section id="dedicated-logistics" className="scroll-mt-24 bg-zinc-950 py-10 text-white sm:py-14">
          <div className={container}>
            <p className={labelDark}>GAMI OSAKA BASE</p>
            <h2 className={heading}><span className="block">倉庫を借りずに、</span><span className="block text-amber-300">物流拠点を持つ。</span></h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2 md:items-center">
              <img src="/images/gami-photo-base.webp" alt="専属窓口と物流オペレーションの参考イメージ（生成画像）" width={1280} height={720} loading="lazy" decoding="async" className="h-auto w-full rounded-xl " />
              <div className="min-w-0">
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85">クリエイターも、EC事業者も。GAMI OSAKA BASEをブランドの物流拠点としてご活用いただけます。</p>
            <h3 className="mt-6 text-xl font-bold"><span className="block">専属の窓口と、</span><span className="block">専用オペレーション。</span></h3>
            <p className="mt-3 text-sm leading-7 text-white/85">有料オプションとして、専属窓口・ブランド別の物流オペレーションをご提案します。発送元や返品先としての住所利用も、契約条件・配送会社の規定に応じてご相談いただけます。</p>
            <a href="/company?inquiry=dedicated#contact" className={`${button} mt-5`}>専属物流体制を相談する →</a>
              </div>
            </div>
          </div>
        </section>

        <section id="welcome" className="scroll-mt-24 bg-amber-50 py-10 sm:py-14">
          <div className={container}>
            <p className={label}>WELCOME TO GAMI</p>
            <h2 className={heading}><span className="block sm:inline-block">小さなご依頼から、</span><span className="block sm:inline-block">大量案件まで。</span></h2>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {["小ロット歓迎", "スポット歓迎", "作業のみ歓迎", "急ぎの案件歓迎", "相見積り歓迎", "継続案件歓迎"].map(item => <p key={item} className="rounded-lg border border-amber-200 bg-white p-3 text-sm font-bold text-zinc-800">✓ {item}</p>)}
            </div>
            <h3 className="mt-6 text-lg font-bold">こんなお悩みもご相談ください。</h3>
            <p className="mt-3 text-sm leading-8 text-zinc-700">急な検品、人手不足、繁忙期の外注、発送作業の負担、物流会社の切り替え。物流会社様からの作業外注も歓迎します。</p>
            <a href="/company#contact" className={`${button} mt-4`}>物流のお悩みを相談する →</a>
          </div>
        </section>

        <section id="osaka-leadtime" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={container}>
            <p className={labelDark}>FREE LOGISTICS COST REVIEW</p>
            <h2 className={heading}><span className="block sm:inline-block">その単価、</span><span className="block sm:inline-block">本当に適正ですか？</span></h2>
            <p className="mt-3 text-lg font-bold text-amber-300 sm:text-xl"><span className="block sm:inline-block">たった1項目から、</span><span className="block sm:inline-block">無料で診断します。</span></p>
            <div className="mt-5 max-w-3xl"><img src="/images/gami-photo-cost.webp" alt="物流コスト無料診断の参考イメージ（生成画像）" width={1280} height={720} loading="lazy" decoding="async" className="h-auto w-full rounded-xl " /></div>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-white/85">現在の見積書・請求書・契約単価、または作業内容と単価だけでも結構です。条件を確認し、すぐに比較に着手します。今の条件が良ければ継続をおすすめし、改善の余地があればご提案します。</p>
            <div className="mt-4 flex flex-wrap gap-2">{["内職", "検品", "流通加工", "袋詰め", "シール貼り", "セット組み", "ギフト包装", "ピッキング", "発送運賃", "段ボール", "保管・管理費"].map(x => <span key={x} className="rounded-full border border-white/25 px-3 py-2 text-xs">{x}</span>)}</div>
            <UnitCostSimulator />
            <p className="mt-5 text-sm leading-7 text-white/85">診断費0円・契約義務なし。共有可能な資料のみで結構です。機密情報・個人情報は伏せてください。</p>
            <p className="mt-6 text-lg font-bold">今の物流会社をすぐに変える必要はありません。まずは1案件、GAMIを試してください。</p>
            <h3 className="mt-5 text-2xl font-bold leading-relaxed text-amber-300 sm:text-4xl"><span className="block">私たちは、</span><span className="block">比較されることを</span><span className="block">恐れません。</span></h3>
            <div className="mt-5 flex flex-wrap gap-3"><a href="/company?inquiry=diagnosis#contact" className={button}>無料単価診断 →</a><a href="/company?inquiry=spot#contact" className="inline-flex min-h-[50px] items-center rounded-full border border-white/40 px-5 py-3 text-sm font-bold">まずは1案件相談する →</a></div>
          </div>
        </section>

        <section id="team" className="scroll-mt-24 bg-[#fbfaf7] py-10 sm:py-14">
          <div className={container}>
            <p className={label}>OUR TEAM</p>
            <h2 className={heading}><span className="block sm:inline-block">相談しやすく、</span><span className="block sm:inline-block">決断も、行動も早く。</span></h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">最初のご相談から現場まで、経営陣が連携して対応します。お客様を社内事情で待たせない。それが私たちの姿勢です。</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { name: "Kazuhiro Fuchigami", role: "代表取締役社長", image: "/images/seo-team-kazuhiro.webp", height: 1024, title: "必要とされるなら、全国どこへでも。", text: "必要に応じて全国へ直接訪問。海外のお客様のもとへも足を運びます。迅速な判断と行動で物流課題に向き合います。物流のお取引先には、国内外で培った企業・経営者とのネットワークも、双方の意向に応じてご紹介します。共に成長するパートナーを目指します。" },
                { name: "Mayu Kotera", role: "専務取締役", image: "/images/seo-team-mayu.webp", height: 1536, title: "どんな小さなお悩みも、まずは私に。", text: "物流に限らず、日々のお仕事や事業のお悩みもお気軽に。GAMIの最初の相談窓口として、丁寧にお話を聞き、代表・現場と速やかに連携します。" },
              ].map((person) => (
                <article key={person.name} className="flex flex-col rounded-2xl border border-black/10 bg-white p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                  <img src={person.image} alt={person.name} width={1024} height={person.height} loading="lazy" className="mx-auto h-40 w-40 shrink-0 object-contain sm:mx-0" />
                  <div className="mt-3 sm:mt-0">
                    <p className="text-xs font-bold text-amber-700">{person.role}</p>
                    <h3 className="mt-1 text-lg font-bold">{person.name}</h3>
                    <p className="mt-3 font-bold leading-7">{person.title}</p>
                    <details className="group mt-4 rounded-xl border border-zinc-200 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">
                <span>メッセージを読む</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><p className="mt-2 text-sm leading-7 text-zinc-600">{person.text}</p></div>
            </details>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a href="/company#contact" className={button}>まずは気軽に相談する →</a>
              <a href="/company#team" className="inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">役員メッセージ全文を見る →</a>
            </div>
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
                  {item.image && <figure><img src={item.image} alt={item.alt} width={1280} height={720} loading="lazy" decoding="async" className="aspect-video w-full object-contain" /></figure>}
                  <div className="p-4 sm:p-5"><p className="text-xs font-bold text-amber-700">{item.industry}</p><h3 className="mt-2 text-lg font-bold leading-relaxed [word-break:auto-phrase]">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.summary}</p></div>
                </article>
              ))}
            </div>
            <p className="mt-2 text-xs leading-6 text-zinc-500">配送日数・対応条件は各事例における内容です。 掲載画像は実際の施設を参考にした作業イメージ（生成画像）です。</p>
            <a href="/company#contact" className={`${button} mt-4`}>同様の案件を相談する →</a>
          </div>
        </section>

        <section id="cardboard" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={`${container} grid gap-5 sm:grid-cols-2 sm:items-center`}>
            <img src="/images/gami-photo-packaging.webp" alt="段ボール・梱包資材の参考イメージ（生成画像）" width={1280} height={720} loading="lazy" decoding="async" className="h-auto w-full rounded-xl " />
            <div>
              <p className={label}>PACKAGING MATERIALS</p>
              <h2 className={heading}>段ボール・梱包資材</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-700">段ボールだけのお見積りも歓迎。サイズ・数量・現在の購入価格などをお聞かせください。</p>
              <a href="/company?inquiry=cardboard#contact" className={`${button} mt-4`}>段ボールの見積りを依頼する →</a>
              <a href="/danbo" className="mt-3 block text-sm font-bold text-amber-800 underline underline-offset-4">取扱内容を見る →</a>
            </div>
          </div>
        </section>

        <section id="international" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div>
              <p className={labelDark}>JAPAN FULFILLMENT</p>
              <h2 className={heading}><span className="block">海外から毎回</span><span className="block">発送するより、</span><span className="block text-amber-300">日本に物流拠点を。</span></h2>
              <p className="mt-4 text-sm leading-8 text-white/80">商品をまとめて日本へ輸送し、大阪で在庫を保管。国内発送に切り替えることで、配送費や配送日数の改善につながる場合があります。返品・交換品発送や輸出入もご相談ください。</p>
              <p className="mt-3 text-xs leading-6 text-white/60">輸出入・通関・商品規制・対応範囲は個別に確認します。</p>
              <a href="/international" lang="en" className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-white/35 px-5 py-2 text-sm font-bold">ENGLISH →</a>
            </div>
            <figure><img src="/images/gami-photo-japan.webp" alt="海外企業向け日本国内物流の参考イメージ（生成画像）" width={1280} height={720} loading="lazy" decoding="async" className="h-auto w-full rounded-xl " /></figure>
          </div>
        </section>

        <section id="warehouse" className="scroll-mt-24 py-12 sm:py-16">
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <figure><img src="/images/seo-warehouse-moriguchi.webp" alt="GAMI OSAKA BASEの倉庫外観" width={900} height={675} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" /><figcaption className="mt-2 text-xs text-zinc-500">GAMI OSAKA BASE</figcaption></figure>
            <div>
              <span id="osaka-base" className="block scroll-mt-24" /><span id="osaka" className="block scroll-mt-24" /><span id="storage" className="block scroll-mt-24" /><span id="service-01" className="block scroll-mt-24" />
              <p className={label}>GAMI OSAKA BASE</p>
              <h2 className={heading}><span className="block">100坪は、</span><span className="block">私たちの限界ではない。</span></h2>
              <p className="mt-4 text-sm leading-8 text-zinc-700">大阪府守口市の約100坪の自社倉庫を主軸に、近隣や全国の提携倉庫と連携。案件規模・空き状況・作業条件に合わせて物流体制を構築します。</p>
              <p id="operations-365" className="mt-3 scroll-mt-24 text-sm leading-7 text-zinc-700">物流に伴う1坪からの保管、土日祝・年末年始の発送もご相談いただけます。出荷条件・受付締切は案件ごとに確認します。</p>
              <p id="access" className="mt-4 scroll-mt-24 text-xs leading-6 text-zinc-600">〒570-0003 大阪府守口市大日町1-8-18</p>
              <a href="/company" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800">会社概要・許認可を見る →</a>
              
            </div>
          </div>
        </section>

        <section id="workflow" className="scroll-mt-24 py-10 sm:py-14">
          <div className={container}>
            <p className={label}>HOW IT WORKS</p>
            <h2 className={heading}>ご依頼までの流れ</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-4">
              {[["お問い合わせ", "数量・仕様が未定でもOK"], ["内容確認", "条件を速やかに確認"], ["無料お見積り", "相見積りも歓迎"], ["作業開始", "条件が整えば最短当日から"]].map(([title, text], i) => <li key={title} className="rounded-xl border border-black/10 bg-white p-4"><p className="text-xs font-bold text-amber-700">STEP {i+1}</p><h3 className="mt-2 font-bold">{title}</h3><p className="mt-2 text-xs leading-6 text-zinc-600">{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section id="company" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}>
            <p className={labelDark}>OUR PHILOSOPHY</p>
            <h2 className="mt-3 text-3xl font-bold tracking-wider sm:text-4xl">No.1ではなく、<span className="mt-2 block text-5xl text-amber-300 sm:text-7xl">ONLY 1へ。</span></h2>
            <div className="mx-auto mt-6 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">{[["1円","利益を守る"],["1分","時間を守る"],["1件","仕事を大切に"],["1社","共に成長する"]].map(([n,t]) => <div key={n} className="rounded-xl border border-white/20 p-4"><p className="text-2xl font-bold text-amber-300">{n}</p><p className="mt-2 text-sm">{t}</p></div>)}</div>
            <p className="mt-6 text-lg font-bold leading-8"><span className="block sm:inline-block">1円の見直しから。</span><span className="block sm:inline-block">1つの相談から。</span><span className="block sm:inline-block">1つの取引から。</span><span className="block text-amber-300">そして、長いお付き合いへ。</span></p>
            <p className="mt-6 text-2xl font-bold text-amber-300">〜上へ。前へ。〜</p>
            <div className="mx-auto mt-7 flex w-fit items-center justify-center rounded-xl bg-white p-5"><img src="/images/logo.png" alt="株式会社GAMI" className="h-auto w-40 sm:w-52" /></div>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/80">GAMIのロゴは、上と前を示す矢印。現状に満足せず、常に未来進行形であり続けることを大切にしています。</p>
            <a href="/company#team" className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-300 underline underline-offset-4">役員メッセージを見る →</a>
          </div>
        </section>
        <section id="faq" className="scroll-mt-24 bg-white text-zinc-900 py-10 sm:py-14">
          <div className={container}>
            <p className={label}>FAQ</p>
            <h2 className={`${heading} text-zinc-900`}>よくあるご質問</h2>
            <div className="mt-5 divide-y divide-black/10 rounded-xl border border-black/10">
              {homeFaq.map(({q,a}) => <details key={q} className="group p-4 sm:p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-left text-zinc-900 font-bold [&::-webkit-details-marker]:hidden"><span className="min-w-0 text-zinc-900 [overflow-wrap:anywhere]">{q}</span><span aria-hidden="true" className="shrink-0 text-amber-700 group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-zinc-700">{a}</p></details>)}
            </div>
            <p className="mt-5 font-bold">まずは、小さなご相談から。</p>
            <a href="/company#contact" className={`${button} mt-3 w-full sm:w-auto`}>無料相談・お見積り →</a>
            <p className="mt-3 text-xs leading-6 text-zinc-600">詳細が未定でもご相談いただけます。営業・勧誘目的のご連絡はご遠慮ください。</p>
          </div>
        </section>

        <section id="online-consultation" aria-labelledby="online-consultation-heading" className="scroll-mt-24 bg-[#fbfaf7] py-8 sm:py-12">
          <div className={container}>
            <div className="overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm">
              <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[220px_minmax(0,1fr)] md:items-center md:gap-10">
                <div className="flex items-center gap-4 md:flex-col md:text-center">
                  <img src="/images/seo-team-mayu.webp" alt="オンライン相談担当のMayu Kotera" width={1024} height={1536} decoding="async" className="h-28 w-28 shrink-0 rounded-2xl bg-[#fbfaf7] object-contain sm:h-36 sm:w-36 md:h-48 md:w-48" />
                  <div>
                    <p className="text-xs font-bold text-amber-800">オンライン相談担当</p>
                    <p className="mt-1 text-2xl font-bold text-zinc-950">Mayu Kotera</p>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className={label}>ONLINE CONSULTATION</p>
                  <h2 id="online-consultation-heading" className={heading}>メールを待たずに、<span className="block text-amber-700">その場で相談予約。</span></h2>
                  <p className="mt-3 text-sm leading-7 text-zinc-700 sm:text-base">内職・検品・流通加工・発送代行など、どんな小さなご相談も歓迎します。数量や納期が決まっていなくても大丈夫です。まずはお気軽にお聞かせください。</p>
                  <ul className="mt-4 flex flex-wrap gap-2 text-xs font-bold text-zinc-800 sm:text-sm">
                    {["相談無料", "約30分", "Google Meet", "契約不要"].map((item) => (
                      <li key={item} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2">{item}</li>
                    ))}
                  </ul>
                  <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={`${button} mt-5 w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700 sm:w-auto sm:px-8`}>空いている日時を選ぶ ↗</a>
                  <p className="mt-2 text-xs leading-6 text-zinc-600">Google カレンダーの予約ページが開きます。ご希望の日時を選択し、予約を確定してください。</p>
                  <div className="mt-4 border-t border-zinc-200 pt-4">
                    <p className="font-bold text-zinc-950">ご来社・倉庫見学も歓迎します。</p>
                    <p className="mt-1 text-sm leading-7 text-zinc-700">大日駅から徒歩約5分。お車でお越しの際は、倉庫の目の前に駐車いただけます。</p>
                    <a href="/company#contact-form" className="mt-1 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">ご来社・メールでのご相談はこちら →</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}
