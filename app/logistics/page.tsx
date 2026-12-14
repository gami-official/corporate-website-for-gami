import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle =
  "大阪の発送代行・EC物流・ギフト発送｜株式会社GAMI"

const pageDescription =
  "大阪府守口市の発送代行・EC物流。小ロット・単発・ギフト発送・小型商品の大量発送まで全国対応。条件が整えば最短当日から作業開始。クリエイター・推し活グッズの短期発送、メーカー直納、オリジナル梱包、無料単価診断もご相談ください。"

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: {
    canonical: "https://www.gamigami.net/logistics",
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://www.gamigami.net/logistics",
    siteName: "株式会社GAMI",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/gami-pixel-ec-shipping.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/gami-pixel-ec-shipping.webp"],
  },
}

const container = "mx-auto max-w-6xl px-4 sm:px-6"

const label =
  "text-[11px] font-bold tracking-[0.18em] text-amber-700"

const heading =
  "mt-3 text-[clamp(1.3rem,4.8vw,2.5rem)] font-bold leading-[1.5] tracking-tight [overflow-wrap:anywhere]"

const button =
  "inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400"

const contactHref = "/company?inquiry=logistics#contact"

const services = [
  {
    id: "ec-fulfillment",
    quote: "logistics",
    action: "発送費を見積る",
    english: "EC FULFILLMENT",
    title: "EC物流・発送代行",
    text: "注文に応じたピッキング・梱包・送り状作成・発送。日々のEC出荷をお任せいただけます。",
    image: "/images/gami-pixel-ec-shipping.webp",
  },
  {
    id: "gift",
    quote: "gift",
    action: "ギフト発送を相談する",
    english: "GIFT FULFILLMENT",
    title: "ギフト梱包・発送",
    text: "季節ギフト・記念品・ノベルティの詰め合わせ、包装、カード封入、個別発送。",
    image: "/images/gami-pixel-gift-v2.webp",
  },
  {
    id: "spot",
    quote: "bulk",
    action: "スポット・大量発送を相談する",
    english: "BULK SHIPPING",
    title: "スポット・大量発送",
    text: "キャンペーン商品・トレーディングカード・グッズなどの一斉発送。大量案件もご相談ください。",
    image: "/images/gami-pixel-bulk-shipping.webp",
  },
  {
    id: "kitting",
    quote: "naishoku",
    action: "作業費・納期を相談する",
    english: "VALUE-ADDED SERVICES",
    title: "検品・セット組み",
    text: "袋詰め・シール貼り・特典封入・セット組みなど、発送前の作業にも対応します。",
    image: "/images/gami-pixel-naishoku.webp",
  },
]

const products = [
  "アパレル・衣類",
  "帽子・アクセサリー",
  "化粧品・美容商材",
  "キャラクターグッズ",
  "トレーディングカード",
  "ノベルティ・販促品",
  "ギフト・記念品",
  "雑貨・小型EC商品",
]

const faqs = [
  { question: "メーカーから直接納品できますか？", answer: "はい。入荷日・数量・発送先データ等を事前に確認し、メーカーからGAMIに直納できます。長期保管契約は不要です。" },
  { question: "期間限定のグッズ販売でも依頼できますか？", answer: "はい。案件ごとの短期物流オペレーションをご提案します。専用体制の構築はオプションです。" },
  { question: "自宅住所を購入者に知られずに発送できますか？", answer: "発送元・返品先としてGAMIの倉庫を利用するオプションをご相談いただけます。法定表示や配送会社の規定に従うため、完全な匿名性を保証するものではありません。" },
  { question: "オリジナル印刷の段ボールも手配できますか？", answer: "はい。仕様・数量・納期を確認し、速やかに手配をご提案します。" },
  { question: "保管だけでも依頼できますか？", answer: "GAMIは作業・発送を伴う物流を中心としています。保管のみの場合は適した倉庫をご紹介できる場合があります。" },
  { question: "検品など1項目の単価だけでも診断できますか？", answer: "はい。現在の単価と作業条件から無料で診断します。契約や切り替えは不要です。" },
  { question: "少量の発送でもお願いできますか？", answer: "はい。段ボール数箱からでもご相談いただけます。毎日の発送だけでなく、単発のご依頼も歓迎します。" },
  { question: "急ぎですが、いつから作業できますか？", answer: "条件が整えば最短当日から作業を開始します。商品入荷・作業内容・希望納期を確認して対応可否をご案内します。" },
  { question: "検品やセット組みだけでも依頼できますか？", answer: "はい。発送や保管を伴わない作業だけのご相談も歓迎します。" },
  { question: "数量や予算が未定でも見積りできますか？", answer: "はい。分かる範囲の情報からご相談いただけます。条件を確認してお見積りをご案内します。" },
  { question: "現在の物流会社から切り替えたいのですが？", answer: "現在の作業内容・出荷量・費用などを確認し、在庫移管や発送体制の進め方をご提案します。" },
  { question: "物流会社からの外注依頼も可能ですか？", answer: "はい。繁忙期の作業、検品、梱包、スポット発送など、同業の企業様からもご相談いただけます。" },
  { question: "大阪以外からでも依頼できますか？", answer: "はい。全国からご依頼いただけます。企業・個人事業主・クリエイターを問わず、商品の入荷方法や配送条件もご案内します。" },
  {
    question: "大量発送にも対応できますか？",
    answer:
      "小型商品の数千件・数万件以上の発送もご相談ください。協力会社との連携を含め、対応体制を検討します。",
  },
  {
    question: "土日祝・年末年始も発送できますか？",
    answer:
      "365日の発送体制をご提案しています。出荷日や受付締切、当日出荷の条件は事前に取り決めます。",
  },
  {
    question: "他社の見積りと比較できますか？",
    answer:
      "もちろんです。現在のお見積りや物流費をもとに、作業内容や配送条件を確認してご提案します。",
  },
]

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gamigami.net/logistics#service",
  name: "発送代行・EC物流サービス",
  description: pageDescription,
  url: "https://www.gamigami.net/logistics",
  provider: {
    "@type": "Organization",
    "@id": "https://www.gamigami.net/#organization",
    name: "株式会社GAMI",
    url: "https://www.gamigami.net/",
  },
  areaServed: {
    "@type": "Country",
    name: "Japan",
  },
  serviceType: [
    "発送代行",
    "EC物流",
    "ギフト発送",
    "セット組み",
    "大量発送",
    "流通加工",
  ],
}

export default function LogisticsPage() {
  return (
    <div className="min-h-screen bg-[#f7f7f5] text-zinc-950">

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Header />

      <main>

        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover">
            <source src="/video/hero-logistics.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className={`${container} relative py-16 sm:py-24 lg:py-32`}>
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">SHIPPING &amp; EC FULFILLMENT</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">
              <span className="block text-amber-400">発送代行・EC物流</span>
              <span className="mt-3 block text-[0.65em]">早く返す。早く動く。</span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">小ロット・単発から継続出荷まで。<br />全国の企業・個人事業主・<br className="sm:hidden" />クリエイターの皆様に対応します。</p>
            <a href={contactHref} className={`${button} mt-5`}>無料相談・お見積り →</a>
          </div>
        </section>

        <MetricsBar />

        <section id="speed" className="scroll-mt-24 bg-zinc-950 py-7 text-white sm:py-10">
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">SPEED &amp; FLEXIBILITY</p>
            <h2 className={heading}><span className="block">急なご依頼にも、</span><span className="block">すぐ動く。</span></h2>
            <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>対応スピードの詳細を見る</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["迅速なレスポンス", "ご相談内容を速やかに確認します。"],
                ["スピーディーなお見積り", "数量・配送条件に合わせてご提案します。"],
                ["最短当日から作業開始", "条件が整えば、ご依頼当日から作業を開始します。"],
              ].map(([title, text]) => (
                <article key={title} className="rounded-xl border border-white/15 p-5">
                  <h3 className="font-bold text-amber-400">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-zinc-300">{text}</p>
                </article>
              ))}
            </div></div>
            </details>
            <p className="mt-3 text-xs leading-6 text-zinc-400">※開始日は入荷状況・作業内容・受入体制によります。当日発送を保証するものではありません。</p>
            <a href="/company?inquiry=spot#contact" className={`${button} mt-5`}>お急ぎの案件を相談する →</a>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="services"
          className="scroll-mt-24 bg-white py-12 sm:py-16"
        >
          <div className={container}>

            <p className={label}>OUR SERVICES</p>

            <h2 className={heading}>
              対応サービス
            </h2>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              {services.map((item) => (
                <article
                  key={item.title}
                  id={item.id}
                  className="scroll-mt-24 min-w-0 overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9]"
                >

                  {item.image && <figure>
                    <img
                      src={item.image}
                      alt={`${item.title}のイメージ`}
                      width={1280}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full object-contain"
                    />
                  </figure>}

                  {!item.image && <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 bg-zinc-950 px-4 text-center text-white"><span className="text-xs font-bold tracking-widest text-amber-400">BULK SHIPPING</span><span className="text-2xl font-bold leading-relaxed">小型商品の<br />一斉発送に対応。</span></div>}
                  <div className="p-5 sm:p-6">

                    <p className={label}>
                      {item.english}
                    </p>

                    <h3 className="mt-2 text-xl font-bold leading-8">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-zinc-600">
                      {item.text}
                    </p>
                    <a href={`/company?inquiry=${item.quote}#contact`} className={`${button} mt-4 w-full`}>{item.action} →</a>

                  </div>

                </article>
              ))}

            </div>

            <p className="mt-6 text-sm leading-7 text-zinc-600">
              在庫管理・返品対応なども、必要な工程に合わせてご相談いただけます。
              
            </p>


            <a
              href="/naishoku"
              className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
            >
              内職・検品・流通加工の詳細 →
            </a>

          </div>
        </section>

        <section id="welcome" className="scroll-mt-24 bg-amber-50 py-10 sm:py-14">
          <div className={container}>
            <p className={label}>WELCOME TO GAMI</p>
            <h2 className={heading}><span className="block">小さなご依頼から、</span><span className="block">歓迎します。</span></h2>
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {["小ロット歓迎", "スポット歓迎", "作業のみ歓迎", "繁忙期の外注歓迎", "物流会社の切り替え", "相見積り歓迎"].map(item => <div key={item} className="rounded-lg border border-amber-200 bg-white p-3 text-center text-sm font-bold">{item}</div>)}
            </div>
            <p className="mt-4 text-sm leading-7 text-zinc-700">発送作業が追いつかない、今の委託先の対応が遅い、物流費を見直したい。物流会社様からの外注相談も歓迎します。数量や納期が未定でもお気軽にご相談ください。</p>
            <a href={contactHref} className={`${button} mt-5`}>物流のお悩みを相談する →</a>
          </div>
        </section>

        <section id="creator" className="scroll-mt-24 bg-[#101010] py-12 text-white sm:py-16">
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">CREATOR &amp; FAN BUSINESS LOGISTICS</p>
            <h2 className={heading}><span className="block">商品だけ、</span><span className="block">送ってください。</span><span className="block text-amber-400">あとはGAMIが動きます。</span></h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-white/85">アーティスト・アイドル・作家・VTuber・インフルエンサー・SNS発のブランドへ。人気が出て発送に追われる前に、物流をお任せください。メーカーから直接納品し、長期保管を前提とせず、検品からファンへの発送まで対応します。</p>
            <img src="/images/gami-pixel-creator-v3.webp" alt="クリエイター向けグッズ物流のイラスト" width={1280} height={720} loading="lazy" decoding="async" className="mt-6 h-auto w-full rounded-xl object-contain" />
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[["01","メーカー直納","自宅や事務所を経由せず、商品をGAMIへ。"],["02","案件別の物流体制","期間限定・イベント・クラウドファンディングも。専用オペレーションはオプション。"],["03","感動まで届ける","印刷段ボールの迅速な手配、ギフト包装、特典・メッセージ封入。箱を開ける瞬間まで考えます。"]].map(([n,t,d]) => <article key={n} className="rounded-xl border border-white/20 p-5"><p className="text-2xl font-bold text-amber-400">{n}</p><h3 className="mt-2 font-bold">{t}</h3><p className="mt-2 text-sm leading-7 text-white/80">{d}</p></article>)}
            </div>
            <div className="mt-5 rounded-xl border border-amber-400/40 p-5"><h3 className="font-bold text-amber-300">個人住所の公開を抑えたい方へ</h3><p className="mt-2 text-sm leading-7 text-white/85">発送元・返品先として当社倉庫を利用するオプションもご相談ください。法定表示や配送会社の規定、契約条件に沿って対応します。完全な匿名性を保証するものではありません。</p></div>
            <p className="mt-5 text-xl font-bold"><span className="block">あなたは、作品をつくる。</span><span className="block text-amber-400">私たちは、感動を届ける。</span></p>
            <p className="mt-2 text-xs leading-6 text-white/70">資材製造納期・作業開始日・発送条件は仕様、数量、入荷状況に応じて確認します。</p>
            <a href="/company?inquiry=creator#contact" className={`${button} mt-5`}>グッズ発送・短期物流を相談する →</a>
          </div>
        </section>

        <section id="dedicated-operation" className="scroll-mt-24 bg-zinc-950 py-10 text-white sm:py-14">
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">GAMI OSAKA BASE / OPTION</p>
            <h2 className={heading}><span className="block">あなたのブランドに、</span><span className="block text-amber-400">専属の物流チームを。</span></h2>
            <img src="/images/gami-pixel-dedicated-operation.webp" alt="専属窓口と物流オペレーションのイラスト" width={1280} height={720} loading="lazy" decoding="async" className="mt-6 h-auto w-full rounded-xl object-contain" />
            <p className="mt-5 text-sm leading-7 text-zinc-200">自社で倉庫を借りたり、物流スタッフを採用したりすることなく、GAMI OSAKA BASEをブランドの物流拠点としてご活用いただけます。</p>
            <p className="mt-3 text-sm leading-7 text-zinc-200">専属窓口・専用オペレーションの構築にも対応します。ご希望の業務範囲に合わせて個別にご提案する有料オプションです。</p>
            <a href="/company?inquiry=dedicated#contact" className={`${button} mt-5 w-full sm:w-auto`}>専用物流体制を相談する →</a>
          </div>
        </section>

        <section id="cost-review" className="scroll-mt-24 bg-amber-50 py-10 sm:py-14"><div className={container}><p className={label}>FREE COST REVIEW</p><h2 className={heading}><span className="block">1つの単価から、</span><span className="block">無料診断。</span></h2><img src="/images/gami-pixel-cost-diagnosis.webp" alt="物流費の無料診断のイラスト" width={1280} height={720} loading="lazy" decoding="async" className="mt-6 h-auto w-full rounded-xl object-contain" /><p className="mt-3 text-sm leading-7 text-zinc-700">現在の運賃・検品費・内職費・梱包費など、気になる1項目だけでも結構です。共有可能な見積書や単価と作業条件をもとに迅速に比較します。契約義務はありません。</p><a href="/company?inquiry=diagnosis#contact" className={`${button} mt-5`}>無料単価診断 →</a></div></section>

        {/* SHIPPING SIZE */}
        <section
          id="shipping-size"
          className="scroll-mt-24 py-12 sm:py-16"
        >
          <div className={container}>

            <p className={label}>SHIPPING SIZE</p>

            <h2 className={heading}>
              小型商品の発送に強い。
            </h2>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-5">

              {[
                "ネコポス",
                "ゆうパケット",
                "60サイズ",
                "80サイズ",
                "100サイズ",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-amber-200 bg-white px-3 py-5 text-center text-sm font-bold"
                >
                  {item}
                </div>
              ))}

            </div>

            <p className="mt-4 text-xs leading-6 text-zinc-500">
              配送方法・料金は商品のサイズ、重量、内容物、
              配送先や契約条件に合わせてご案内します。
            </p>

            <h3 id="products" className="scroll-mt-24 mt-8 text-lg font-bold">
              主な取扱商品
            </h3>

            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">

              {products.map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-black/10 bg-white px-3 py-3 text-xs font-semibold leading-6 sm:text-sm"
                >
                  {item}
                </div>
              ))}

            </div>

          </div>
        </section>

        {/* OSAKA ADVANTAGE */}
        <section id="operations-365" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className={`${container} grid gap-7 lg:grid-cols-2 lg:items-center`}>

            <div>

              <p className={label}>OSAKA BASE</p>

              <h2 className={heading}>
                <span className="block">大阪から、</span>
                <span className="block">
                  届くまでを短く。
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-zinc-600">
                お客様の所在地に関係なく、
                全国から物流業務をご相談いただけます。
                大阪の立地を活かし、
                配送時間や輸送ルートの改善をご提案します。
              </p>

              <p className="mt-4 text-sm leading-8 text-zinc-600">
                自社倉庫での在庫管理から発送まで。
                土日祝・年末年始を含む出荷体制もご相談ください。
              </p>

              <p className="mt-4 text-xs leading-6 text-zinc-500">
                出荷日・受付締切・作業条件は案件ごとに取り決めます。
              </p>

            </div>

            <figure>

              <img
                src="/images/osaka-leadtime-map-ja-v2.png"
                alt="大阪を拠点とした国内配送ルートの概略図"
                width={2400}
                height={2000}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl"
              />

              <figcaption className="mt-2 text-xs leading-6 text-zinc-500">
                配送日数は配送会社・地域・受付締切等によって異なります。
              </figcaption>

            </figure>

          </div>
        </section>

        {/* CASE STUDY */}
        <section id="case-studies" className="scroll-mt-24 py-12 sm:py-16">
          <div className={container}>

            <p className={label}>CASE STUDY</p>

            <h2 className={heading}>物流改善事例</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">

              <article className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6">

                <p className={label}>
                  CASE 01 / アパレル事業者様
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  届くまでの2日を、1日へ。
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  出荷拠点を大阪へ変更し、
                  対象地域への配送を翌日に短縮した事例です。
                </p>

              </article>

              <article className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6">

                <p className={label}>
                  CASE 02 / 美容関連事業者様
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  365日の出荷体制。
                </h3>

                <p className="mt-3 text-sm leading-7 text-zinc-600">
                  継続的な発送業務と日々の現場調整を通じて、
                  お客様の事業運営を支えています。
                </p>

              </article>

            </div>

            <p className="mt-3 text-xs leading-6 text-zinc-500">
              ※配送日数・対応条件は各事例における内容です。
            </p>

            <a
              href="/#case-studies"
              className="mt-4 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4"
            >
              その他の導入事例 →
            </a>
            <div><a href={contactHref} className={`${button} mt-4`}>同様の案件を相談する →</a></div>

          </div>
        </section>

        <section id="workflow" className="scroll-mt-24 py-10 sm:py-14">
          <div className={container}>
            <p className={label}>HOW TO START</p>
            <h2 className={heading}>ご依頼までの流れ</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-4">
              {[["ご相談", "数量・仕様が未定でもOK"], ["内容確認", "作業内容・納期を確認"], ["無料お見積り", "相見積りも歓迎"], ["作業開始", "条件が整えば最短当日"]].map(([title, text], i) => <div key={title} className="rounded-xl border border-black/10 bg-white p-4"><p className={label}>STEP {i + 1}</p><h3 className="mt-2 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600">{text}</p></div>)}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 bg-white py-12 text-zinc-950 sm:py-16"
        >
          <div className={container}>

            <p className={label}>FAQ</p>

            <h2 className={heading}>よくある質問</h2>

            <div className="mt-6 space-y-3">

              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-xl border border-black/10 bg-[#fafaf9] p-4 sm:p-5"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold leading-7 text-zinc-950 [&::-webkit-details-marker]:hidden">

                    <span className="min-w-0">{item.question}</span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-xl text-amber-700 group-open:rotate-45"
                    >
                      +
                    </span>

                  </summary>

                  <p className="mt-3 border-t border-black/10 pt-3 text-sm leading-7 text-zinc-600">
                    {item.answer}
                  </p>

                </details>
              ))}

            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 bg-zinc-950 py-12 text-white sm:py-16">
          <div className={`${container} text-center`}>

            <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
              COST &amp; SPEED
            </p>

            <h2 className={heading}>
              <span className="block">コストも、スピードも。</span>
              <span className="block text-amber-400">
                まずはご相談ください。
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
              今の物流費を見直したい。
              もう少し早く商品を届けたい。
              そんなお悩みもお気軽にお聞かせください。
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-zinc-300">
              他社様のお見積りをお持ちでしたら、
              そちらをもとに比較・ご提案することも可能です。
            </p>

            <a
              href={contactHref}
              className={`${button} mt-7 w-full sm:w-auto`}
            >
              無料お見積り・物流のご相談 →
            </a>

          </div>
        </section>

      </main>

      <Footer />

    </div>
  )
}
