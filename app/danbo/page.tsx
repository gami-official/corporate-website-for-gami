import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const title = "大阪の段ボール・梱包資材のお見積り｜株式会社GAMI"
const description = "大阪府守口市の株式会社GAMI。法人向け段ボール・梱包資材のお見積り。小ロット、スポット、継続購入、現在の購入価格との比較、サイズのご相談も歓迎。"
const image = "/images/gami-pixel-cardboard.webp"
const quote = "/company?inquiry=cardboard#contact"
export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: "https://www.gamigami.net/danbo" },
  openGraph: { type: "website", locale: "ja_JP", siteName: "株式会社GAMI", url: "https://www.gamigami.net/danbo", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
}
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const label = "text-xs font-bold tracking-widest text-amber-700"
const heading = "mt-3 text-[clamp(1.5rem,4.5vw,2.4rem)] font-bold leading-[1.5] tracking-tight [text-wrap:balance]"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
const faqs = [
  ["オリジナル印刷の段ボールも相談できますか？", "はい。デザイン・寸法・数量・希望納期を確認し、仕様に合わせて手配をご提案します。"],
  ["段ボールだけの見積りでも大丈夫ですか？", "はい。発送代行や保管の契約がなくても、段ボール・梱包資材のみのお見積りをご相談いただけます。"],
  ["少量や1回限りの購入でも相談できますか？", "はい。小ロット・スポット購入も歓迎します。最低発注数量や配送条件は資材ごとに確認します。"],
  ["現在の購入価格と比較できますか？", "はい。現在の見積書や仕様、数量、納品条件をもとに比較できる条件をご提案します。"],
  ["希望の寸法で相談できますか？", "はい。縦・横・高さをミリ単位でお知らせください。内寸・外寸、材質、形状などを確認します。"],
  ["サイズや数量がまだ決まっていなくても大丈夫ですか？", "はい。梱包する商品の大きさや用途からご相談いただけます。"],
  ["急ぎの納品にも対応できますか？", "まずは希望納期をお知らせください。在庫・調達状況を確認して、速やかに対応可否をご案内します。"],
  ["定期的な購入や大量発注も相談できますか？", "はい。月間使用量や納品頻度などを確認してご提案します。"],
  ["大阪以外でも相談できますか？", "大阪府内を中心にご案内しています。府外への納品は数量・配送条件に応じてご相談ください。"],
  ["梱包や発送作業もお願いできますか？", "はい。資材調達とあわせて、梱包・セット組み・発送代行などもご相談いただけます。"],
  ["見積りだけでも大丈夫ですか？", "はい。正式発注前の比較や情報収集でも、無料でご相談いただけます。"],
]
const service = { "@context": "https://schema.org", "@type": "Service", name: "段ボール・梱包資材の見積り相談", description, url: "https://www.gamigami.net/danbo", provider: { "@type": "Organization", name: "株式会社GAMI", url: "https://www.gamigami.net/" }, areaServed: { "@type": "AdministrativeArea", name: "大阪府" } }

export default function DanboPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" aria-hidden="true">
            <source src="/video/hero-logistics.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">PACKAGING MATERIALS</p>
            <h1 className="mt-5 text-[clamp(1.55rem,6vw,3.8rem)] font-bold leading-[1.4] tracking-tight"><span className="block text-amber-400"><span className="inline-block">段ボール・</span><span className="inline-block">梱包資材</span></span><span className="mt-3 block text-[0.65em]"><span className="inline-block">資材だけのご相談も</span><span className="inline-block">歓迎。</span></span></h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">小ロット・スポットから継続購入まで。</p>
          </div>
        </section>
        <MetricsBar />
        <section className="bg-zinc-950 py-10 text-white sm:py-14">
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">SPEED &amp; FLEXIBILITY</p>
            <h2 className="mt-3 text-3xl font-bold leading-relaxed sm:text-4xl">早く返す。<span className="block text-amber-400 sm:inline">早く動く。</span></h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[["迅速なレスポンス", "資材のご相談にも速やかに対応。"], ["スピーディーなお見積り", "仕様・数量・配送条件を確認し、ご提案。"], ["急ぎの納品相談", "在庫や調達状況を確認し、納期をご案内。"]].map(([name, text]) => <article key={name} className="rounded-xl border border-white/20 p-4"><h3 className="font-bold text-amber-300">{name}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{text}</p></article>)}
            </div>
            <a href={quote} className={`${button} mt-5 w-full sm:w-auto`}>段ボールの無料見積りを依頼する →</a>
          </div>
        </section>
        <section id="materials" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={`${container} grid gap-6 sm:grid-cols-2 sm:items-center`}>
            <img src={image} alt="段ボール・梱包資材を紹介するドット絵" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video h-auto w-full rounded-xl object-contain" />
            <div><p className={label}>PACKAGING SUPPLY</p><h2 className={heading}>今の資材費、<span className="block">見直してみませんか？</span></h2><p className="mt-3 text-sm leading-7 text-zinc-700">発送用段ボールや梱包資材について、用途・サイズ・数量に合わせてご相談いただけます。他社様のお見積りをお持ちの場合も歓迎します。</p>
              <div className="mt-4 grid grid-cols-2 gap-2">{["小ロット相談歓迎", "スポット購入歓迎", "相見積り歓迎", "継続購入歓迎"].map(item => <span key={item} className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-center text-sm font-bold text-amber-900">{item}</span>)}</div>
              <a href={quote} className={`${button} mt-5 w-full sm:w-auto`}>現在の購入価格と比較する →</a>
            </div>
          </div>
        </section>
        <section className="bg-zinc-950 py-10 text-white sm:py-14">
          <div className={`${container} grid gap-6 sm:grid-cols-2 sm:items-center`}>
            <img src="/images/gami-pixel-creator-v3.webp" alt="オリジナル梱包とグッズ物流のドット絵" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video h-auto w-full rounded-xl object-contain" />
            <div>
              <p className="text-xs font-bold tracking-widest text-amber-400">ORIGINAL PACKAGING</p>
              <h2 className={heading}><span className="block">箱を開ける瞬間まで、</span><span className="block text-amber-400">ブランドの演出に。</span></h2>
              <p className="mt-3 text-sm leading-7 text-zinc-200">オリジナル印刷段ボールやギフト箱、緩衝材もご相談ください。商品やブランドの世界観に合わせて、資材の手配から梱包・発送までご提案します。</p>
              <p className="mt-3 text-xs leading-6 text-zinc-300">製造納期・最低発注数量は仕様に応じて確認します。</p>
              <a href={quote} className={`${button} mt-5 w-full sm:w-auto`}>オリジナル資材を相談する →</a>
            </div>
          </div>
        </section>
        <section className="py-10 sm:py-14"><div className={container}>
          <p className={label}>QUOTE CHECKLIST</p><h2 className={heading}>お見積りに必要な情報</h2><p className="mt-3 text-sm leading-7 text-zinc-700">分かる範囲でお知らせください。未定の項目があってもご相談いただけます。</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{[["サイズ・仕様", "縦×横×高さ（mm）、内寸・外寸、形状や材質"], ["数量・購入頻度", "希望枚数、月間使用量、単発・継続"], ["納品先・希望納期", "納品先の地域、ご希望の納品日"], ["現在の価格（任意）", "比較をご希望の場合は、購入単価や送料など"]].map(([name, text]) => <article key={name} className="rounded-xl border border-zinc-200 bg-white p-5"><h3 className="font-bold">{name}</h3><p className="mt-2 text-sm leading-7 text-zinc-700">{text}</p></article>)}</div>
        </div></section>
        <section className="bg-white py-10 sm:py-14"><div className={container}><p className={label}>ONE STOP SUPPORT</p><h2 className={heading}><span className="inline-block">資材から、</span><span className="inline-block">作業・発送まで。</span></h2><p className="mt-3 text-sm leading-7 text-zinc-700">資材だけの購入はもちろん、物流作業をまとめて外注したい企業様もご相談ください。</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{[["発送代行・EC物流", "/logistics", "梱包・発送・保管のご相談"], ["内職・検品・流通加工", "/naishoku", "セット組み・袋詰めなどの作業のご相談"]].map(([name, href, text]) => <a key={href} href={href} className="block rounded-xl border border-zinc-200 p-5 hover:border-amber-500"><h3 className="font-bold">{name} →</h3><p className="mt-2 text-sm text-zinc-600">{text}</p></a>)}</div></div></section>
        <section id="faq" className="scroll-mt-24 py-10 sm:py-14"><div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくあるご質問</h2><div className="mt-5 space-y-3">{faqs.map(([q, a]) => <details key={q} className="group rounded-xl border border-zinc-200 bg-white p-4 text-zinc-950 sm:p-5"><summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 font-bold leading-7 text-zinc-950 [&::-webkit-details-marker]:hidden"><span className="min-w-0">Q. {q}</span><span aria-hidden="true" className="shrink-0 text-xl text-amber-700 group-open:rotate-45">+</span></summary><p className="mt-3 border-t border-zinc-100 pt-3 text-sm leading-7 text-zinc-700">{a}</p></details>)}</div></div></section>
        <section className="bg-zinc-950 py-12 text-white sm:py-16"><div className={`${container} text-center`}><p className="text-xs font-bold tracking-widest text-amber-400">FREE QUOTE</p><h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">まずは、<span className="block sm:inline">小さなご相談から。</span></h2><p className="mt-3 text-sm leading-7 text-zinc-300">資材だけ・相見積り・数量未定でも歓迎します。</p><a href={quote} className={`${button} mt-6 w-full sm:w-auto`}>無料相談・お見積り →</a></div></section>
      </main>
      <Footer />
    </div>
  )
}
