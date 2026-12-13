import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"
import { LogisticsCostSimulator } from "@/components/logistics-cost-simulator"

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

const homeFaq = [
  {q: "少量の商品でも依頼できますか？", a: "はい。段ボール数箱からでもご相談ください。保管は1坪から対応します。"},
  {q: "1回限りのスポット依頼でも大丈夫ですか？", a: "はい。単発・短期・繁忙期だけのご依頼も歓迎します。"},
  {q: "内職や検品だけでも依頼できますか？", a: "はい。保管や発送を伴わない作業だけのご依頼も歓迎します。"},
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
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">〜上へ。前へ。〜</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">
              <span className="block text-amber-400">早く返す。早く動く。</span>
              <span className="mt-3 block text-[0.65em]">物流を、前へ。</span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">発送代行・EC物流・内職・検品・流通加工<br />全国どこからでもご相談ください。</p>
            <a href="/company#contact" className={`${button} mt-5`}>無料相談・お見積り →</a>
          </div>
        </section>

        <MetricsBar />

        <section id="speed" className="scroll-mt-24 bg-zinc-950 py-10 text-white sm:py-14">
          <div className={container}>
            <p className={labelDark}>GAMI SPEED RESPONSE</p>
            <h2 className={heading}>物流のスピードは、ご相談から。</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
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
            <a href="/company?inquiry=spot#contact" className={`${button} mt-5`}>お急ぎの案件を相談する →</a>
          </div>
        </section>

        <section id="why-outsource" className="scroll-mt-24 bg-[#fbfaf7] py-12 sm:py-16">
          <div className={container}>
            <p className={label}>BREAK THE STATUS QUO</p>
            <h2 className={heading}><span className="block">物流に追われる経営から。</span><span className="block text-amber-700">事業を伸ばす経営へ。</span></h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl bg-zinc-950 p-5 text-white sm:p-8">
                <p className={labelDark}>自社で物流を行っている企業様へ</p>
                <h3 className="mt-3 text-2xl font-bold leading-relaxed">その仕事、<br />御社がやる必要がありますか？</h3>
                <p className="mt-4 text-sm leading-8 text-white/85">開梱、検品、セット組み、ギフト包装、梱包、送り状作成、運賃交渉、荷物の持ち込み、配送会社との調整。既存の社員が行えば追加の外注費はかかりません。しかし、その時間も人材も場所も無料ではありません。</p>
                <p className="mt-4 text-lg font-bold leading-relaxed text-amber-300">社員の時間を、もっと売上を生む仕事へ。<br />オフィスを、新しい仕事が生まれる場所へ。</p>
                <p className="mt-3 text-sm leading-7 text-white/85">注文が増えるたびに人員やスペースを増やす前に、物流はプロへ。営業・商品開発・販路拡大に集中できる体制を考えませんか。</p>
                <a href="/company?inquiry=logistics#contact" className={`${button} mt-5 w-full`}>自社物流の外注を相談する →</a>
              </article>
              <article className="rounded-2xl border border-amber-200 bg-white p-5 sm:p-8">
                <p className={label}>すでに物流を委託している企業様へ</p>
                <h3 className="mt-3 text-2xl font-bold leading-relaxed">その物流会社、<br />本当に最適ですか？</h3>
                <ul className="mt-4 space-y-2 text-sm leading-7 text-zinc-700">
                  {["返信が遅いのに待っている。", "急な依頼を断られても我慢している。", "値上げされても比較していない。", "融通が利かなくても諦めている。"].map(text => <li key={text} className="flex gap-2"><span aria-hidden="true" className="font-bold text-amber-700">✓</span><span>{text}</span></li>)}
                </ul>
                <p className="mt-4 text-lg font-bold leading-relaxed text-amber-800">物流会社に、御社が合わせる必要はありません。</p>
                <p className="mt-3 text-sm leading-7 text-zinc-700">お客様の事業に合わせた物流を提案するのが私たちの仕事です。今の価格・品質・対応力・スピードを、GAMIと比較してください。</p>
                <a href="/company?inquiry=compare#contact" className={`${button} mt-5 w-full`}>今の物流会社と比較する →</a>
              </article>
            </div>
            <div className="mt-6 rounded-2xl bg-zinc-950 p-5 text-white sm:p-8">
              <p className={labelDark}>DECISION FOR THE FUTURE</p>
              <h3 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">これまでのお付き合いも大切に。<br /><span className="text-amber-300">これからの未来は、もっと大切に。</span></h3>
              <p className="mt-4 max-w-3xl text-sm leading-8 text-white/85 sm:text-base">長年のお付き合い、信頼関係、これまでの経緯。その大切さは私たちも経営者として十分に理解しています。しかし、社員や仲間を守り、会社を成長させることが最優先ではないでしょうか。現状維持が最善とは限りません。物流の見直しで、社員への還元や新たな事業への投資という選択肢を広げましょう。</p>
            </div>
            <h3 className="mt-9 text-xl font-bold sm:text-2xl">物流を任せ、経営資源を取り戻す。<span className="block text-sm mt-2 text-amber-800">5つの経営メリット</span></h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
            <div className="mt-8 rounded-2xl bg-zinc-950 p-5 text-white sm:p-8">
              <p className={labelDark}>THE HIDDEN COST</p>
              <h3 className="mt-3 text-2xl font-bold leading-relaxed">インコストという名の、<br /><span className="text-amber-300">見えないコスト。</span></h3>
              <p className="mt-3 text-sm leading-7 text-white/85">社員3人が毎日2時間、物流作業を行う場合。東京都内の企業を想定し、総人件費を1時間2,500円、月20営業日として試算します。</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {[["年間人件費相当", "360万円"], ["年間作業時間", "1,440時間"], ["月間人件費相当", "30万円"], ["8時間勤務換算", "180人日"]].map(([title, value]) => <div key={title} className="rounded-xl border border-white/20 p-3 sm:p-5"><p className="text-xs text-white/80">{title}</p><p className="mt-2 text-xl font-bold tabular-nums text-amber-300 sm:text-3xl">{value}</p></div>)}
              </div>
              <p className="mt-5 text-lg font-bold leading-relaxed">外注費が発生しないことと、コストが発生していないことは、まったく別の話です。</p>
              <p className="mt-3 text-xs leading-6 text-white/70">※2,500円は会社負担分等を含む想定値で、東京都の公式平均時給ではありません。運賃・資材費・保管費・委託費は含まない人件費相当額の試算であり、実際の削減額ではありません。</p>
            </div>
            <LogisticsCostSimulator />
            <div className="mt-6 rounded-xl border border-black/10 bg-white p-5 sm:p-6">
              <h3 className="text-xl font-bold">月々の差を、年間で考える。</h3>
              <p className="mt-2 text-sm leading-7 text-zinc-700">仮に物流の総コストを見直せた場合、その差は会社の未来に使える資金になります。</p>
              <div className="mt-4 space-y-3">
                {[1, 3, 5, 10, 20].map(amount => <div key={amount}><div className="flex justify-between gap-2 text-sm"><span>月{amount}万円</span><strong className="text-amber-800">年間{amount * 12}万円</strong></div><div className="mt-1 h-2 overflow-hidden rounded-full bg-zinc-100"><div className="h-full rounded-full bg-amber-600" style={{ width: `${amount / 20 * 100}%` }} /></div></div>)}
              </div>
              <p className="mt-3 text-xs leading-6 text-zinc-600">※改善額が実現した場合の年間換算例です。削減を保証するものではありません。</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg bg-zinc-100 p-4"><p className="font-bold">自社物流</p><p className="mt-2 text-sm leading-7 text-zinc-700">人件費 ＋ 保管・作業スペース ＋ 資材費 ＋ 運賃 ＋ 管理工数</p></div>
                <div className="rounded-lg bg-amber-50 p-4"><p className="font-bold">物流委託</p><p className="mt-2 text-sm leading-7 text-zinc-700">委託費 ＋ 運賃・資材等 ＋ 自社に残る管理工数</p></div>
              </div>
            </div>
            <div className="mt-6 rounded-2xl bg-zinc-950 p-5 text-white sm:p-8">
              <p className={labelDark}>CHALLENGE GAMI</p>
              <h3 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">今の物流会社を、すぐに変えなくても結構です。<span className="mt-2 block text-amber-300">まずは1案件。GAMIを試してください。</span></h3>
              <p className="mt-4 text-sm leading-8 text-white/85">検品だけ、セット組みだけ、段ボール数箱の発送、急なスポット案件からでも。価格・品質・レスポンス・スピードを実際に比較してください。</p>
              <div className="mt-5 border-y border-white/20 py-5">
                <h4 className="text-xl font-bold text-amber-300 sm:text-2xl">今のお見積書、私たちに見せてください。</h4>
                <p className="mt-3 text-sm leading-8 text-white/85">見積書・請求書・単価表、または現在の単価。先に条件を共有いただければ、すぐに比較に着手します。余計なやり取りを減らし、お客様の時間を守ります。</p>
                <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">{["発送運賃", "保管料金", "ピッキング料金", "検品・流通加工費", "梱包・セット組み費", "システム・業務管理費"].map(item => <li key={item} className="flex gap-2"><span aria-hidden="true" className="text-amber-300">✓</span>{item}</li>)}</ul>
                <p className="mt-4 text-sm leading-7 text-white/85">価格だけでなく、数量・作業範囲・品質・対応条件まで確認して比較します。見積りだけでも歓迎。共有可能な資料のみで結構です。</p>
              </div>
              <p className="mt-4 text-xl font-bold text-amber-300 sm:text-2xl">私たちは、比較されることを恐れません。</p>
              <a href="/company?inquiry=compare#contact" className={`${button} mt-5`}>無料で比較見積りを依頼する →</a>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={container}>
            <p className={label}>OUR SERVICES</p>
            <h2 className={heading}>GAMIの物流サービス</h2>
            <div className="mt-7 grid gap-5 md:grid-cols-3">
              {[
                { id: "fulfillment", number: "02", title: "発送代行・EC物流", image: "gami-ec-shipping.webp", text: "日々のEC出荷から小型商品の大量発送まで。ピッキング・梱包・送り状作成をお任せください。", detail: "ネコポス・ゆうパケット・60〜100サイズを中心に対応。", href: "/logistics", quote: "logistics", action: "発送費を見積もる" },
                { id: "inspection", number: "04", title: "内職・検品・流通加工", image: "seo-case-inspection.webp", text: "検品・袋詰め・封入・シール貼り・タグ付け。保管や発送を伴わない作業だけのご依頼も歓迎します。", detail: "スポット・短期・継続案件に対応。", href: "/naishoku", quote: "naishoku", action: "作業費・納期を相談する" },
                { id: "gifts", number: "09", title: "ギフト発送・セット組み", image: "gami-gift-packing.webp", text: "季節ギフト・記念品・ノベルティ・限定商品などの詰め合わせ、包装、個別発送。", detail: "仕様・資材・納期に合わせてご提案。", href: "/gift", quote: "gift", action: "ギフト梱包を相談する" },
              ].map(item => (
                <article id={item.id} key={item.id} className="scroll-mt-24 overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9]">
                  <span id={`service-${item.number}`} className="block scroll-mt-24" />
                  {item.id === "inspection" && <span id="service-03" className="block scroll-mt-24" />}
                  {item.image && <figure><img src={`/images/${item.image}`} alt={`${item.title}の参考イメージ`} width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" /></figure>}
                  <div className="p-5 sm:p-6">
                    <h3 className="text-xl font-bold leading-relaxed [word-break:auto-phrase]">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-700">{item.text}</p>
                    <p className="mt-2 text-xs leading-6 text-zinc-500">{item.detail}</p>
                    <a href={item.href} className="relative z-10 mt-3 inline-flex min-h-[44px] items-center rounded-full border border-amber-300 bg-white px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600" aria-label={`${item.title}の詳細を見る`}>サービス詳細 →</a>
                    <a href={`/company?inquiry=${item.quote}#contact`} className={`${button} mt-3 w-full`}>{item.action} →</a>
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

        <section id="welcome" className="scroll-mt-24 bg-amber-50 py-10 sm:py-14">
          <div className={container}>
            <p className={label}>WELCOME TO GAMI</p>
            <h2 className={heading}>小さなご依頼から、大量案件まで。</h2>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {["小ロット歓迎", "スポット歓迎", "作業のみ歓迎", "急ぎの案件歓迎", "相見積り歓迎", "継続案件歓迎"].map(item => <p key={item} className="rounded-lg border border-amber-200 bg-white p-3 text-sm font-bold text-zinc-800">✓ {item}</p>)}
            </div>
            <h3 className="mt-6 text-lg font-bold">こんなお悩みもご相談ください。</h3>
            <p className="mt-3 text-sm leading-8 text-zinc-700">急な検品、人手不足、繁忙期の外注、発送作業の負担、物流会社の切り替え。物流会社様からの作業外注も歓迎します。</p>
            <a href="/company#contact" className={`${button} mt-4`}>物流のお悩みを相談する →</a>
          </div>
        </section>

        <section id="team" className="scroll-mt-24 bg-[#fbfaf7] py-10 sm:py-14">
          <div className={container}>
            <p className={label}>OUR TEAM</p>
            <h2 className={heading}>相談しやすく、決断も、行動も早く。</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600">最初のご相談から現場まで、経営陣が連携して対応します。</p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                { name: "Kazuhiro Fuchigami", role: "代表取締役社長", image: "/images/seo-team-kazuhiro.webp", height: 1024, title: "必要とされるなら、全国どこへでも。", text: "必要に応じて全国へ直接訪問。海外のお客様のもとへも足を運びます。迅速な判断と行動で物流課題に向き合います。" },
                { name: "Mayu Kotera", role: "専務取締役", image: "/images/seo-team-mayu.webp", height: 1536, title: "どんな小さなお悩みも、まずは私に。", text: "物流に限らず、日々のお仕事や事業のお悩みもお気軽に。GAMIの最初の相談窓口として、丁寧にお話を聞き、代表・現場と速やかに連携します。" },
              ].map((person) => (
                <article key={person.name} className="flex flex-col rounded-2xl border border-black/10 bg-white p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                  <img src={person.image} alt={`${person.role} ${person.name}のイラスト`} width={1024} height={person.height} loading="lazy" className="mx-auto h-40 w-40 shrink-0 object-contain sm:mx-0" />
                  <div className="mt-3 sm:mt-0">
                    <p className="text-xs font-bold text-amber-700">{person.role}</p>
                    <h3 className="mt-1 text-lg font-bold">{person.name}</h3>
                    <p className="mt-3 font-bold leading-7">{person.title}</p>
                    <p className="mt-2 text-sm leading-7 text-zinc-600">{person.text}</p>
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
                  <figure><img src={item.image} alt={item.alt} width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[3/2] w-full object-cover" /></figure>
                  <div className="p-4 sm:p-5"><p className="text-xs font-bold text-amber-700">{item.industry}</p><h3 className="mt-2 text-lg font-bold leading-relaxed [word-break:auto-phrase]">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.summary}</p></div>
                </article>
              ))}
            </div>
            <p className="mt-2 text-xs leading-6 text-zinc-500">配送日数・対応条件は各事例における内容です。</p>
            <a href="/company#contact" className={`${button} mt-4`}>同様の案件を相談する →</a>
          </div>
        </section>

        <section id="osaka-leadtime" className="scroll-mt-24 bg-amber-50 py-12 sm:py-16">
          <div className={container}>
            <p className={label}>COST &amp; SPEED</p>
            <h2 className={heading}>コストも、スピードも。<br />まずはご相談ください。</h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-700 sm:text-base">今の物流費を見直したい、もう少し早く届けたい。現在の見積書や単価を先にお知らせください。条件を確認し、速やかに比較・ご提案します。</p>
            <p className="mt-3 text-sm leading-7 text-zinc-700">お客様にとって、より良い物流を一緒に考えます。</p>
            <a href="/company?inquiry=compare#contact" className={`${button} mt-5 w-full sm:w-auto`}>現在の物流費を比較する →</a>
          </div>
        </section>

        <section id="cardboard" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={`${container} grid gap-5 sm:grid-cols-2 sm:items-center`}>
            <img src="/images/seo-section-cardboard-supply.webp" alt="段ボール・梱包資材の参考イメージ" width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover" />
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
              <h2 className={heading}>海外から毎回発送するより、<br />日本に物流拠点を。</h2>
              <p className="mt-4 text-sm leading-8 text-white/80">商品をまとめて日本へ輸送し、大阪で在庫を保管。国内発送に切り替えることで、配送費や配送日数の改善につながる場合があります。返品・交換品発送や輸出入もご相談ください。</p>
              <p className="mt-3 text-xs leading-6 text-white/60">輸出入・通関・商品規制・対応範囲は個別に確認します。</p>
              <a href="/international" lang="en" className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-white/35 px-5 py-2 text-sm font-bold">ENGLISH →</a>
            </div>
            <figure><img src="/images/seo-section-japan-fulfillment.webp" alt="国内保管・発送のイメージ" width={1536} height={1024} loading="lazy" decoding="async" className="aspect-[16/9] w-full rounded-xl object-cover" /></figure>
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

        <section id="faq" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className={container}>
            <p className={label}>FAQ</p>
            <h2 className={heading}>よくあるご質問</h2>
            <div className="mt-5 divide-y divide-black/10 rounded-xl border border-black/10">
              {homeFaq.map(({q,a}) => <details key={q} className="group p-4 sm:p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-bold [&::-webkit-details-marker]:hidden"><span className="min-w-0">{q}</span><span aria-hidden="true" className="shrink-0 text-amber-700 group-open:rotate-45">＋</span></summary><p className="mt-3 text-sm leading-7 text-zinc-700">{a}</p></details>)}
            </div>
            <p className="mt-5 font-bold">まずは、小さなご相談から。</p>
            <a href="/company#contact" className={`${button} mt-3`}>無料相談・お見積り →</a>
          </div>
        </section>

        <section id="company" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}>
            <p className={labelDark}>OUR PHILOSOPHY</p>
            <h2 className="mt-3 text-3xl font-bold tracking-wider sm:text-4xl">〜上へ。前へ。〜</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-white/80">GAMIのロゴは、上と前を示す矢印。現状に満足せず、常に未来進行形であり続けることを大切にしています。</p>
            <a href="/company#team" className="mt-5 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-300 underline underline-offset-4">役員メッセージを見る →</a><div><a href="/company#contact" className={`${button} mt-4 w-full sm:w-auto`}>無料お見積り・お問い合わせ →</a></div>
            <p className="mt-4 text-xs leading-6 text-white/60">詳細が未定でもご相談いただけます。営業・勧誘目的のご連絡はご遠慮ください。</p>
          </div>
        </section>
        <p className="mx-auto max-w-6xl px-4 py-3 text-[10px] leading-5 text-zinc-500 sm:px-6">掲載画像にはサービス内容を表現した生成画像が含まれます。</p>
      </main>
      <Footer />
    </div>
  )
}
