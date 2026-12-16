import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const title = "クリエイター・推し活グッズ発送代行｜大阪・株式会社GAMI"
const description = "アーティスト、VTuber、作家、アイドル、インフルエンサーのグッズ発送代行。メーカー直納、検品、セット組み、梱包、個別発送まで。小ロット・スポット歓迎。専属窓口や発送元住所の利用も個別相談。"
const url = "https://www.gamigami.net/creator"
const heroImage = "/images/gami-photo-studio.webp"
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website", locale: "ja_JP", siteName: "株式会社GAMI", images: [heroImage] },
  twitter: { card: "summary_large_image", title, description, images: [heroImage] },
}

const container = "mx-auto max-w-6xl px-4 sm:px-6"
const eyebrow = "text-xs font-bold tracking-[0.16em] text-amber-700"
const heading = "mt-3 text-[clamp(1.35rem,4.8vw,2.5rem)] font-bold leading-[1.45] tracking-tight"
const button = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-amber-500 px-5 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
const contact = "/company?inquiry=creator#contact"
const dedicated = "/company?inquiry=dedicated#contact"
const diagnosis = "/company?inquiry=diagnosis#contact"
const services = [
  { title: "グッズの検品・仕分け", text: "アクリルスタンド、缶バッジ、カード、衣類など。仕様に沿って数量や外観を確認します。", image: "/images/gami-photo-inspection-work.webp" },
  { title: "袋詰め・特典封入", text: "OPP袋への封入、メッセージカードや購入特典の同梱などに対応します。", image: "/images/gami-photo-bagging.webp" },
  { title: "セット組み・限定商品", text: "複数グッズの組み合わせや限定セットを、企画に合わせて準備します。", image: "/images/gami-photo-kitting.webp" },
  { title: "ギフト梱包", text: "ファンに喜んでもらえる開封体験を意識した包装や梱包をご提案します。", image: "/images/gami-photo-gift-wrap.webp" },
  { title: "個別発送・大量発送", text: "少量の注文からイベント後の一斉発送まで、物量と納期に合わせて対応します。", image: "/images/gami-photo-bulk-shipping.webp" },
  { title: "オリジナル梱包資材", text: "印刷段ボールや商品に合う資材を手配します。製造納期は仕様・数量によります。", image: "/images/gami-photo-packing-materials.webp" },
]
const faq = [
  ["個人のクリエイターでも依頼できますか？", "はい。個人事業主や個人で活動されるクリエイターの事業用グッズ発送もご相談いただけます。"],
  ["一度だけの発送でも大丈夫ですか？", "はい。限定販売、イベント、クラウドファンディング返礼品など、単発案件も歓迎します。"],
  ["メーカーから直接納品できますか？", "はい。事前に数量や納品条件を確認したうえで、メーカーや工場からGAMIへ直接納品いただけます。"],
  ["自宅住所を発送元にしたくないのですが？", "GAMIの拠点を発送元・返品先として利用する有料オプションをご相談いただけます。契約条件・配送会社の規定・法定表示に従うため、完全な匿名性を保証するものではありません。"],
  ["長期の倉庫契約は必要ですか？", "長期契約を前提としません。発送や加工に伴う保管期間を個別に調整します。作業だけのご依頼も歓迎します。"],
  ["急ぎの発送や大量発送も相談できますか？", "はい。商品の入荷状況・作業内容・空き状況に応じ、最短当日から作業開始できます。発送日や納期は個別に確認します。"],
  ["専属の窓口を設けられますか？", "はい。有料オプションとして、専属窓口・専用オペレーションを業務範囲や期間に合わせてご提案します。"],
  ["料金が決まっていなくても相談できますか？", "はい。数量・サイズ・作業内容・希望納期など、分かる範囲でお知らせください。ご相談とお見積りは無料です。"],
]

function Picture({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return <img src={src} alt={alt} width={1280} height={720} loading="lazy" decoding="async" className={`aspect-video w-full rounded-xl object-contain ${className}`} />
}

export default function CreatorPage() {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover">
            <source src="/video/hero-logistics.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/75 to-black/55" />
          <div className={`${container} relative py-14 sm:py-24 lg:py-28`}>
            <p className="text-xs font-bold tracking-widest text-amber-300">CREATOR &amp; FAN FULFILLMENT</p>
            <h1 className="mt-5 text-[clamp(1.65rem,6vw,3.8rem)] font-bold leading-[1.4] tracking-tight text-amber-400">
              <span className="block">クリエイター・</span><span className="block">グッズ発送代行</span>
            </h1>
            <p className="mt-4 text-[clamp(1.15rem,4vw,2rem)] font-bold leading-relaxed"><span className="block">あなたは、作品をつくる。</span><span className="block">私たちは、感動を届ける。</span></p>
            <p className="mt-5 text-sm leading-7 text-white/90 sm:text-base">小ロット・単発から継続発送まで。<br />全国のクリエイターの皆様に対応します。</p>
            <a href={contact} className={`${button} mt-6`}>無料相談・お見積り →</a>
          </div>
        </section>
        <MetricsBar />
        <section className="bg-[#0b0b0b] py-12 text-white sm:py-16">
          <div className={`${container} grid items-center gap-7 lg:grid-cols-2`}>
            <div>
              <p className="text-xs font-bold tracking-widest text-amber-300">FOR YOUR NEXT STAGE</p>
              <h2 className={heading}><span className="block">人気が出ることを、</span><span className="block">恐れないでください。</span></h2>
              <p className="mt-4 text-lg font-bold text-amber-300">物流は、GAMIが支えます。</p>
              <p className="mt-4 text-sm leading-8 text-zinc-200">注文が増えるほど、梱包や発送に時間を取られていませんか。制作や配信、ファンとの交流に集中できるよう、商品の受入れから発送までお任せいただけます。</p>
            </div>
            <Picture src={heroImage} alt="クリエイターのグッズ発送を支えるGAMIの作業イメージ" />
          </div>
        </section>
        <section className="py-12 sm:py-16">
          <div className={container}>
            <p className={eyebrow}>WHO WE SUPPORT</p><h2 className={heading}>こんな皆様をサポート。</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {["アーティスト・バンド", "アイドル・ファンクラブ", "VTuber・配信者", "YouTuber・SNS発ブランド", "漫画家・イラストレーター", "作家・同人クリエイター", "クラウドファンディング", "イベント・限定販売"].map(item => <div key={item} className="rounded-xl border border-purple-200 bg-purple-50 p-3 text-sm font-bold leading-relaxed sm:p-5">{item}</div>)}
            </div>
            <p className="mt-5 text-sm leading-7 text-zinc-700">法人・個人事業主・個人クリエイターの事業用発送を歓迎します。宅配便100サイズまでの小型商品を中心に対応します。</p>
          </div>
        </section>
        <section id="services" className="scroll-mt-24 bg-zinc-50 py-12 sm:py-16">
          <div className={container}>
            <p className={eyebrow}>OUR SERVICES</p><h2 className={heading}>必要な作業だけでも。</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(item => <article key={item.title} className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white"><Picture src={item.image} alt={`${item.title}の作業イメージ`} className="!rounded-none" /><div className="flex flex-1 flex-col p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-zinc-700">{item.text}</p><a href={contact} className="mt-4 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">作業費・納期を相談する →</a></div></article>)}
            </div>
          </div>
        </section>
        <section className="py-12 sm:py-16">
          <div className={container}>
            <p className={eyebrow}>SIMPLE FULFILLMENT</p><h2 className={heading}><span className="block">商品だけ、送ってください。</span><span className="block">あとはGAMIが動きます。</span></h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-4">
              {[["01", "無料相談", "数量・商品・納期・ご希望の作業を確認。"], ["02", "メーカー直納", "自宅や事務所を経由せず、GAMIへ納品。"], ["03", "検品・梱包", "仕様に合わせてセット組みや特典封入。"], ["04", "ファンへ発送", "お届け先データと出荷条件を確認して発送。"]].map(([no, name, text]) => <article key={no} className="rounded-xl border border-zinc-200 p-5"><p className="font-bold text-amber-700">{no}</p><h3 className="mt-2 font-bold">{name}</h3><p className="mt-2 text-sm leading-7 text-zinc-700">{text}</p></article>)}
            </div>
            <a href={contact} className={`${button} mt-6`}>グッズ発送を相談する →</a>
          </div>
        </section>
        <section id="osaka-base" className="scroll-mt-24 bg-[#0b0b0b] py-12 text-white sm:py-16">
          <div className={`${container} grid items-center gap-8 lg:grid-cols-2`}>
            <div>
              <p className="text-xs font-bold tracking-widest text-amber-300">GAMI OSAKA BASE</p>
              <h2 className={heading}><span className="block">倉庫を借りずに、</span><span className="block">物流拠点を持つ。</span></h2>
              <p className="mt-4 text-sm leading-8 text-zinc-200">GAMIの物流拠点を、あなたのブランドの物流拠点としてご活用ください。長期の倉庫契約を前提とせず、販売期間や企画に合わせて体制を組み立てます。</p>
              <h3 className="mt-6 text-lg font-bold text-amber-300">専属物流チームという選択肢。</h3>
              <p className="mt-3 text-sm leading-8 text-zinc-200">専属窓口・専用オペレーション、発送元・返品先としての拠点利用などを有料オプションでご提案します。業務範囲・期間・料金は個別にご相談ください。</p>
              <p className="mt-3 text-xs leading-6 text-zinc-300">住所利用は契約条件・配送会社の規定・法定表示に従います。完全な匿名性や専用倉庫の所有を意味するものではありません。</p>
              <a href={dedicated} className={`${button} mt-6`}>専属物流体制を相談する →</a>
            </div>
            <Picture src="/images/gami-photo-storage.webp" alt="専属窓口と物流オペレーションの作業イメージ" />
          </div>
        </section>
        <section className="bg-amber-50 py-12 sm:py-16">
          <div className={`${container} grid items-center gap-7 lg:grid-cols-2`}>
            <Picture src="/images/gami-photo-cost.webp" alt="物流コストの無料診断イメージ" />
            <div><p className={eyebrow}>FREE COST CHECK</p><h2 className={heading}><span className="block">今の発送費、</span><span className="block">1項目から無料診断。</span></h2><p className="mt-4 text-sm leading-8 text-zinc-700">運賃・梱包費・資材費など、現在の単価と作業条件をお知らせください。比較できる条件で見直しをご提案します。契約は不要です。</p><a href={diagnosis} className={`${button} mt-5`}>無料単価診断を相談する →</a></div>
          </div>
        </section>
        <section id="faq" className="scroll-mt-24 bg-white py-12 text-zinc-950 sm:py-16">
          <div className={`${container} max-w-4xl`}>
            <p className={eyebrow}>FAQ</p><h2 className={heading}>よくあるご質問</h2>
            <div className="mt-6 space-y-3">{faq.map(([q,a]) => <details key={q} className="group rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-zinc-950 sm:p-5"><summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-bold leading-relaxed text-zinc-950 [&::-webkit-details-marker]:hidden"><span>{q}</span><span aria-hidden="true" className="shrink-0 text-xl text-amber-700 group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl text-amber-700 group-open:block">−</span></summary><p className="mt-3 border-t border-zinc-200 pt-4 text-sm leading-8 text-zinc-700">{a}</p></details>)}</div>
          </div>
        </section>
        <section className="bg-[#0b0b0b] py-14 text-center text-white sm:py-20">
          <div className={container}><p className="text-xs font-bold tracking-widest text-amber-300">LET'S GROW TOGETHER</p><h2 className={heading}><span className="block">あなたはファンを増やす。</span><span className="mt-2 block text-amber-300">私たちは想いを届ける。</span></h2><p className="mt-5 text-sm leading-7 text-zinc-200">数量・予算・納期が未定でもご相談ください。</p><a href={contact} className={`${button} mt-6 w-full sm:w-auto`}>無料相談・お見積り →</a><p className="mt-5 text-sm text-amber-300">〜上へ。前へ。〜</p></div>
        </section>
        <p className="px-4 py-3 text-center text-xs text-zinc-500">掲載の作業イメージはAI生成画像です。</p>
      </main>
      <Footer />
    </div>
  )
}
