import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const title = "大阪の段ボール・梱包資材のお見積り｜株式会社GAMI"
const description = "大阪府守口市の株式会社GAMI。法人向け段ボール・梱包資材のお見積り。小ロット、スポット、継続購入、現在の購入価格との比較、サイズのご相談も歓迎。"
const image = "/images/gami-photo-packaging.webp"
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
  ["段ボールだけの見積りでも大丈夫ですか？", "はい。発送代行や保管の契約は不要です。資材だけのお見積りも歓迎します。"],
  ["少量や一回きりの購入でも相談できますか？", "はい。小ロット・スポット購入も歓迎します。最低発注数量や配送条件は資材ごとに確認します。"],
  ["一回きりの発送もお願いできますか？", "はい。一回限りの梱包・発送も承ります。資材の購入とあわせて、または発送だけでもご相談ください。"],
  ["オリジナル印刷の段ボールも相談できますか？", "はい。デザイン・寸法・数量・希望納期を確認し、仕様に合わせて手配をご提案します。"],
  ["現在の購入価格と比較できますか？", "はい。現在の見積書や仕様、数量、納品条件をもとに比較できる条件をご提案します。"],
  ["希望の寸法で相談できますか？", "はい。縦・横・高さをミリ単位でお知らせください。内寸・外寸、材質、形状などを確認します。"],
  ["サイズや数量がまだ決まっていなくても大丈夫ですか？", "はい。梱包する商品の大きさや用途から一緒に考えます。予算や仕様が未定でもお気軽にご相談ください。"],
  ["急ぎの納品にも対応できますか？", "まずは希望納期をお知らせください。在庫・調達状況を確認して、速やかに対応可否をご案内します。"],
  ["定期的な購入や大量発注も相談できますか？", "はい。月間使用量や納品頻度などを確認してご提案します。"],
  ["大阪以外でも相談できますか？", "大阪府内を中心にご案内しています。府外への納品は数量・配送条件に応じてご相談ください。"],
  ["梱包や発送作業もお願いできますか？", "はい。資材調達とあわせて、梱包・セット組み・発送代行などもご相談いただけます。"],
  ["見積りだけでも大丈夫ですか？", "はい。正式発注前の比較や情報収集でも、無料でご相談いただけます。相見積りも歓迎します。"],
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
            <h1 className="mt-5 text-[clamp(1.55rem,6vw,3.8rem)] font-bold leading-[1.4] tracking-tight"><span className="block text-amber-400">段ボール・梱包資材</span><span className="mt-3 block text-[0.65em]">資材だけのご相談も、大歓迎。</span></h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">一回きりの購入から継続調達まで。<br />物流契約は不要です。相見積りも歓迎します。</p>
            <a href={quote} className={`${button} mt-6`}>無料相談・お見積り →</a>
          </div>
        </section>
        <MetricsBar />
        <section id="materials" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={`${container} grid gap-6 sm:grid-cols-2 sm:items-center`}>
            <figure><img src={image} alt="段ボール・梱包資材の参考イメージ" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video h-auto w-full rounded-xl object-contain" /><figcaption className="mt-2 text-xs text-zinc-500">AI生成による参考イメージ</figcaption></figure>
            <div><p className={label}>PACKAGING SUPPLY</p><h2 className={heading}>今の資材費、<span className="block">見直してみませんか？</span></h2><p className="mt-3 text-sm leading-7 text-zinc-700">発送用段ボールや梱包資材について、用途・サイズ・数量に合わせてご相談いただけます。他社様のお見積りをお持ちの場合も歓迎します。</p>
              <div className="mt-4 grid grid-cols-2 gap-2">{["小ロット相談歓迎", "スポット購入歓迎", "相見積り歓迎", "継続購入歓迎"].map(item => <span key={item} className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-center text-sm font-bold text-amber-900">{item}</span>)}</div>
              <a href={quote} className={`${button} mt-5 w-full sm:w-auto`}>現在の購入価格と比較する →</a>
            </div>
          </div>
        </section>
        <section className="py-10 sm:py-14"><div className={container}>
          <p className={label}>MATERIAL OPTIONS</p><h2 className={heading}>商品に合う資材を、一緒に考えます。</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[["発送用段ボール", "商品の寸法や重量、配送サイズに合わせた箱をご相談いただけます。"], ["オリジナル印刷段ボール", "ロゴやデザイン、寸法、数量に応じた手配をご提案します。"], ["ギフト箱", "贈答品や限定商品の用途に合わせた箱をご相談ください。"], ["緩衝材・梱包資材", "商品を保護するための資材や梱包方法をご提案します。"]].map(([name,text]) => <article key={name} className="rounded-xl border border-zinc-200 bg-white p-5"><h3 className="font-bold">{name}</h3><p className="mt-2 text-sm leading-7 text-zinc-700">{text}</p></article>)}</div>
          <p className="mt-4 text-xs leading-6 text-zinc-600">取扱可否・最低発注数量・納期は仕様や調達状況に応じてご案内します。</p>
        </div></section>
        <section className="bg-zinc-950 py-10 text-white sm:py-14">
          <div className={`${container} grid gap-6 sm:grid-cols-2 sm:items-center`}>
            <figure><img src="/images/gami-photo-packing-materials.webp" alt="梱包資材の参考イメージ" width={1280} height={720} loading="lazy" decoding="async" className="aspect-video h-auto w-full rounded-xl object-contain" /><figcaption className="mt-2 text-xs text-zinc-400">AI生成による参考イメージ</figcaption></figure>
            <div><p className="text-xs font-bold tracking-widest text-amber-400">ORIGINAL PACKAGING</p><h2 className={heading}>サイズも、印刷も。<span className="block text-amber-400">用途に合わせた箱づくり。</span></h2><p className="mt-3 text-sm leading-7 text-zinc-200">オリジナル印刷段ボールやギフト箱もご相談ください。商品やブランドに合わせて資材の手配をご提案します。デザインや寸法が未定でも歓迎します。</p><p className="mt-3 text-xs leading-6 text-zinc-300">製造納期・最低発注数量は仕様に応じて確認します。</p><a href={quote} className={`${button} mt-5 w-full sm:w-auto`}>オリジナル資材を相談する →</a></div>
          </div>
        </section>
        <section className="py-10 sm:py-14"><div className={container}>
          <p className={label}>QUOTE CHECKLIST</p><h2 className={heading}>お見積りに必要な情報</h2><p className="mt-3 text-sm leading-7 text-zinc-700">分かる範囲でお知らせください。未定の項目があってもご相談いただけます。</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">{[["サイズ・仕様", "縦×横×高さ（mm）、内寸・外寸、形状や材質"], ["数量・購入頻度", "希望枚数、月間使用量、単発・継続"], ["納品先・希望納期", "納品先の地域、ご希望の納品日"], ["現在の価格（任意）", "比較をご希望の場合は、購入単価や送料など"]].map(([name,text]) => <article key={name} className="rounded-xl border border-zinc-200 bg-white p-5"><h3 className="font-bold">{name}</h3><p className="mt-2 text-sm leading-7 text-zinc-700">{text}</p></article>)}</div>
          <a href={quote} className={`${button} mt-5`}>分かる範囲で相談する →</a>
        </div></section>
        <section id="faq" className="scroll-mt-24 bg-white py-10 sm:py-14"><div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくあるご質問</h2><div className="mt-5 space-y-3">{faqs.map(([q,a]) => <details key={q} className="group rounded-xl border border-zinc-200 bg-white p-4 text-zinc-950 sm:p-5"><summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-3 font-bold leading-7 text-zinc-950 [&::-webkit-details-marker]:hidden"><span className="min-w-0">Q. {q}</span><span aria-hidden="true" className="shrink-0 text-xl text-amber-700 group-open:rotate-45">+</span></summary><p className="mt-3 border-t border-zinc-100 pt-3 text-sm leading-7 text-zinc-700">{a}</p></details>)}</div><p className="mt-6 text-sm leading-7 text-zinc-700">作業も必要な場合は、<a href="/logistics" className="font-bold text-amber-800 underline">発送代行・EC物流</a>、<a href="/naishoku" className="font-bold text-amber-800 underline">内職・検品・流通加工</a>もご覧ください。</p></div></section>
        <section className="bg-zinc-950 py-12 text-white sm:py-16"><div className={`${container} text-center`}><p className="text-xs font-bold tracking-widest text-amber-400">FREE QUOTE</p><h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">一度だけでも。<span className="block text-amber-400">資材だけでも。</span></h2><p className="mt-3 text-sm leading-7 text-zinc-300">サイズ・数量・予算が未定でも大丈夫です。<br />見積りだけ、価格の比較だけでも歓迎します。<br />まずはお気軽にご相談ください。</p><a href={quote} className={`${button} mt-6 w-full sm:w-auto`}>無料相談・お見積り →</a></div></section>
      </main>
      <Footer />
    </div>
  )
}
