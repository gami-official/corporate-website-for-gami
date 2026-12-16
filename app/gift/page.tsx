import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const title = "大阪のギフト発送・セット組み・包装代行｜株式会社GAMI"
const description = "季節ギフト・推し活グッズ・限定商品のセット組み、包装、個別発送。メーカー直納、オリジナル印刷段ボール、開封体験の提案も。小ロット・スポット歓迎。無料単価診断、条件が整えば最短当日作業開始。"
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://www.gamigami.net/gift" },
  openGraph: { title, description, type: "website", url: "https://www.gamigami.net/gift", images: ["/images/gami-photo-gift-wrap.webp"] },
}
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const label = "text-[11px] font-bold tracking-[0.18em] text-amber-700"
const heading = "mt-3 text-[clamp(1.5rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-700"
const contact = "/company?inquiry=gift#contact"
const diagnosis = "/company?inquiry=diagnosis#contact"
const services = [
  { title: "セット組み・詰め合わせ", text: "複数の商品を仕様に合わせて組み合わせ、数量や内容を確認します。", image: "/images/gami-photo-kitting.webp" },
  { title: "ギフト包装・梱包", text: "ギフト箱への梱包、カードや案内状の封入、ラベル貼りなどをご相談いただけます。", image: "/images/gami-photo-gift-wrap.webp" },
  { title: "個別発送・一括発送", text: "お届け先ごとの梱包・送り状作成・発送まで。ご指定の納品先への一括納品もご相談ください。", image: "/images/gami-photo-bulk-shipping.webp" },
]
const faq = [
  ["少量でも依頼できますか？", "はい。小ロットからご相談いただけます。数量や仕様に合わせてお見積りします。"],
  ["一回きりの発送や包装作業でも依頼できますか？", "はい、もちろんです。季節ギフト・記念品・キャンペーンなど、一回きりの発送や単発作業も承ります。長期契約は必要ありません。"],
  ["包装方法や予算が未定でも相談できますか？", "はい。商品や贈る相手、ご希望のイメージをお聞かせください。資材や包装方法から一緒に考えます。"],
  ["セット組みだけでも依頼できますか？", "はい。保管や発送を伴わない作業だけでもご相談ください。"],
  ["急ぎの案件にも対応できますか？", "商品の入荷状況・作業内容・空き状況に応じて、最短当日から作業開始できます。"],
  ["箱や資材も相談できますか？", "はい。商品サイズやご希望の包装仕様を確認し、必要な資材をご提案します。"],
  ["送り先ごとに内容を変えられますか？", "仕様・件数・データ形式を確認して対応可否をご案内します。"],
  ["大量発送も相談できますか？", "はい。数量・納期・作業条件に応じて、自社倉庫や提携倉庫を活用した体制をご提案します。"],
  ["メーカーから直接納品できますか？", "はい。事前に納品条件を確認し、メーカーや工場からGAMIへ直接納品いただけます。長期保管契約は不要です。"],
  ["オリジナル印刷の段ボールも用意できますか？", "はい。デザイン・サイズ・数量を確認し、迅速に手配します。製造納期は仕様や数量により異なります。"],
  ["クリエイターや個人事業主でも依頼できますか？", "はい。アーティスト・作家・アイドル・SNS発ブランドなど、事業として活動される方の小ロット・限定企画も歓迎します。"],
  ["自宅住所を購入者に知られず発送できますか？", "発送元・返品先としてGAMIの物流拠点を利用するオプションをご相談いただけます。法定表示、配送会社の規定、契約条件に従うため、完全な匿名性を保証するものではありません。"],
  ["期間限定で専用の物流体制を組めますか？", "はい。専属窓口や案件別の物流オペレーションを有料オプションとしてご提案します。内容・物量・納期に応じて体制を調整します。"],
  ["包装やセット組みの単価だけ診断できますか？", "はい。現在の単価と作業条件をお知らせください。1項目から無料で診断します。見積書の共有も歓迎し、契約は不要です。"],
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
            <h1 className="mt-5 text-[clamp(1.55rem,6vw,3.8rem)] font-bold leading-[1.4] tracking-tight"><span className="block text-amber-400"><span className="inline-block">ギフト発送・</span><span className="inline-block">セット組み</span></span><span className="mt-3 block text-[0.65em]"><span className="inline-block">箱を開ける瞬間まで、</span><span className="inline-block">私たちの仕事です。</span></span></h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">一回きりのギフト発送も、小ロットも歓迎。<br />メーカー直納から包装・セット組み・発送まで。</p>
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
              {services.map((item) => <article key={item.title} className="overflow-hidden rounded-xl border border-zinc-200 bg-white"><img src={item.image} alt={`${item.title}の参考イメージ`} loading="lazy" width={1280} height={720} className="aspect-video w-full object-contain bg-zinc-100"/><div className="p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.text}</p><a href={contact} className="mt-3 inline-flex min-h-[44px] items-center font-bold text-sm text-amber-800 underline underline-offset-4">作業費・納期を相談する →</a></div></article>)}
            </div>
          </div>
        </section>
        <section className="bg-amber-50 py-10 sm:py-14"><div className={container}><p className={label}>WELCOME TO GAMI</p><h2 className={heading}>こんな案件も歓迎します。</h2><div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">{["季節ギフト","記念品・贈答品","ノベルティ・販促品","限定商品","キャンペーン発送","定期便・詰め合わせ"].map(item=><div key={item} className="rounded-lg border border-amber-200 bg-white p-4 text-sm font-bold">{item}</div>)}</div><p className="mt-5 text-sm leading-7">メーカー・EC事業者・広告代理店・印刷会社・物流会社様からのご相談も歓迎します。</p><a href={contact} className={`${button} mt-5`}>ギフト発送の見積りを依頼する →</a></div></section>
        <section id="unboxing" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} grid items-center gap-8 lg:grid-cols-2`}>
            <div>
              <p className="text-xs font-bold tracking-widest text-amber-300">BEYOND PACKAGING</p>
              <h2 className={heading}><span className="inline-block">届けるのは、</span><span className="inline-block">商品だけではない。</span></h2>
              <p className="mt-4 text-sm leading-8 text-zinc-200">箱を開ける瞬間のワクワク。商品を手にしたときの喜び。思わず誰かに伝えたくなる体験。私たちは、届いた瞬間まで想像して梱包をご提案します。</p>
              <p className="mt-4 text-xl font-bold leading-relaxed text-amber-300">物流を、ブランドの演出に。</p>
              <ul className="mt-5 grid gap-2 text-sm leading-7 text-white/90 sm:grid-cols-2">
                {["オリジナル印刷段ボールの手配", "ギフト包装・詰め合わせ", "メッセージカード・特典の封入", "商品特性に合わせた梱包"].map(item => <li key={item}>✓ {item}</li>)}
              </ul>
              <a href={contact} className={`${button} mt-6`}>オリジナル梱包を相談する →</a>
              <p className="mt-3 text-xs leading-6 text-white/65">印刷資材の製造納期は仕様・数量によります。</p>
            </div>
            <img src="/images/gami-photo-packing-materials.webp" alt="オリジナル梱包資材の作業イメージ" loading="lazy" width={1280} height={720} className="aspect-video w-full rounded-xl object-contain" />
          </div>
        </section>
        <section className="py-8 bg-amber-50"><div className={container}><h2 className="text-lg font-bold">関連サービスもお気軽にご相談ください。</h2><div className="mt-4 flex flex-wrap gap-4 text-sm font-bold text-amber-800"><a id="creator" href="/creator" className="underline">グッズ発送 →</a><a id="diagnosis" href={diagnosis} className="underline">無料単価診断 →</a><a id="dedicated" href="/company?inquiry=dedicated#contact" className="underline">専属物流体制 →</a></div></div></section>
        <section className="py-12 sm:py-16"><div className={container}><p className={label}>HOW IT WORKS</p><h2 className={heading}>ご依頼までの流れ</h2><ol className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">{["お問い合わせ","仕様・数量の確認","無料お見積り","作業・発送開始"].map((item,i)=><li key={item} className="rounded-lg border border-zinc-200 bg-white p-4"><p className={label}>STEP {i+1}</p><p className="mt-2 font-bold text-sm">{item}</p></li>)}</ol></div></section>
        <section id="faq" className="scroll-mt-24 bg-white py-12 text-zinc-950 sm:py-16"><div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくあるご質問</h2><div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">{faq.map(([q,a])=><details key={q} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold text-sm text-zinc-950 sm:text-base"><span>{q}</span><span aria-hidden="true" className="shrink-0 text-amber-700 group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-zinc-600">{a}</p></details>)}</div></div></section>
        <section className="bg-zinc-950 py-12 text-white"><div className={`${container} text-center`}><h2 className={heading}>一度だけでも。<br /><span className="text-amber-300">小さな贈り物でも。</span></h2><p className="mt-4 text-sm leading-7 text-zinc-200">数量・予算・包装仕様が未定でも大丈夫です。包装だけ、発送だけ、見積りだけでも歓迎します。まずはお気軽にご相談ください。</p><a href={contact} className={`${button} mt-6`}>無料相談・お見積り →</a></div></section>
        <p className="px-4 py-3 text-center text-xs text-zinc-500">掲載の作業イメージはAI生成画像です。</p>
      </main>
      <Footer />
    </div>
  )
}
