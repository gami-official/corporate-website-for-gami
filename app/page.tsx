import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

const pageTitle = "大阪の内職・検品・流通加工・小型商品発送代行｜株式会社GAMI"
const pageDescription = "大阪府守口市の約100坪の自社倉庫。内職・検品・セット組み・ギフト発送・商品撮影・EC物流を、スポットから継続まで。1坪からの保管、365日発送対応、海外企業の日本国内物流拠点もご相談ください。"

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

const services = [
  {
    "number": "04",
    "image": "seo-section-logistics-team.webp",
    "english": "VALUE-ADDED SERVICES",
    "title": "内職・流通加工",
    "text": "保管や発送を伴わない作業だけの外注も歓迎。小型商品の手作業を、数量・納期・仕様に合わせてご提案します。",
    "points": [
      "袋詰め・封入・シール貼り",
      "ラベル貼り・タグ付け・値札付け",
      "箱組立・セット組み・アッセンブリ",
      "物流会社からの外注も歓迎"
    ]
  },
  {
    "number": "03",
    "image": "seo-case-inspection.webp",
    "english": "INSPECTION",
    "title": "商品検品・仕分け",
    "text": "入荷時や出荷前の外観・数量・品番確認など。検品だけのスポット依頼もご相談ください。",
    "points": [
      "外観・パッケージ確認",
      "数量・品番・付属品の照合",
      "仕分け・出荷前チェック",
      "検品結果の管理・報告"
    ]
  },
  {
    "number": "09",
    "image": null,
    "english": "GIFT & KITTING",
    "title": "ギフト梱包・セット組み",
    "text": "複数商品の詰め合わせ、ギフト包装、特典封入から一斉発送まで。作業のみの委託も歓迎します。",
    "points": [
      "ギフト・販促品・記念品",
      "化粧品・グッズのセット組み",
      "季節ギフト・キャンペーン",
      "定期便・サブスク商品の準備"
    ]
  },
  {
    "number": "05",
    "image": "seo-section-japan-fulfillment.webp",
    "english": "SPOT & BULK",
    "title": "スポット物流・大量作業",
    "text": "短期・繁忙期・発売前の作業や、小型商品の大量封入・一斉発送をご相談ください。",
    "points": [
      "単発・短期の内職・検品",
      "キャンペーン・販促物の発送",
      "大量セット組み・封入",
      "協力物流会社との連携"
    ]
  },
  {
    "number": "10",
    "image": null,
    "english": "PRODUCT PHOTOGRAPHY",
    "title": "商品写真撮影",
    "text": "ECサイトなどの商品掲載用写真の撮影もご相談いただけます。物流と併せて依頼でき、商品の移動や手配の手間を減らせます。",
    "points": [
      "商品写真撮影",
      "小型EC商品・アパレル・雑貨",
      "撮影と検品・加工の一括相談",
      "撮影仕様・納品形式は個別相談"
    ]
  },
  {
    "number": "02",
    "image": "seo-section-365-fulfillment.webp",
    "english": "FULFILLMENT",
    "title": "発送代行・EC物流",
    "text": "ネコポス・ゆうパケット・60〜100サイズを中心に、小型商品の継続出荷から一斉発送までご相談いただけます。",
    "points": [
      "ピッキング・梱包・送り状作成",
      "EC・通販・企業向け発送",
      "小型商品の大量発送",
      "365日発送体制の相談"
    ]
  },
  {
    "number": "01",
    "image": "seo-warehouse-interior-nesting.webp",
    "english": "WAREHOUSING",
    "title": "小ロット保管・在庫管理",
    "text": "大阪府守口市の自社倉庫で、1坪からの保管相談に対応。商品特性・数量・期間に合わせた運用をご提案します。",
    "points": [
      "1坪からの保管",
      "EC商品・販売在庫の保管",
      "一時保管・繁忙期の保管",
      "入出庫・在庫管理"
    ]
  },
  {
    "number": "07",
    "image": "seo-section-education-kitting.webp",
    "english": "EDUCATIONAL MATERIALS",
    "title": "教材・印刷物・パンフレット",
    "text": "教材や印刷物の丁合・折り・封入から、セット組み・発送まで。印刷会社や広告代理店からの作業依頼も歓迎します。",
    "points": [
      "教材の丁合・内容照合",
      "パンフレット・案内状の封入",
      "受講者・教室への個別発送",
      "定期発送・一斉発送"
    ]
  }
]

const strengths = [
  {
    number: "01",
    title: "365日、事業に合わせて。",
    text: "土日祝・年末年始も見据えた出荷体制をご提案。現場との距離の近さを活かし、柔軟に対応します。",
  },
  {
    number: "02",
    title: "小ロットから大規模まで。",
    text: "段ボール数箱の保管から、大量の封入・梱包・一斉発送まで対応をご提案します。",
  },
  {
    number: "03",
    title: "大阪の自社倉庫が主軸。",
    text: "GAMI OSAKA BASEを中心に、福岡・神戸の協力ネットワークと連携します。",
  },
  {
    number: "04",
    title: "御社の物流拠点として。",
    text: "GAMIの大阪倉庫を、お客様自身の物流拠点として活用することもご相談可能です。",
  },
]

const caseStudies = [
  {
    "id": "apparel",
    "industry": "アパレル販売事業者様",
    "image": "/images/seo-case-apparel.webp",
    "alt": "帽子・衣類の梱包を表現したイメージ",
    "title": "届くまでの2日を、1日へ。",
    "summary": "大阪での仕分けと即日出荷を組み合わせ、お届けまでの時間を短縮しました。",
    "paragraphs": [
      "関東地方のメーカーから商品を九州地方へ送り、サイズやカラーなどを組み合わせて発送していたお客様。従来の九州地方の拠点では、お届けまでに2日かかる配送先がありました。",
      "GAMIでは、商品の組み合わせ作業と発送を大阪で実施。即日出荷の運用と合わせて、従来2日かかっていた配送先へのお届けを翌日へと短縮しました。",
      "商品を早く出荷し、届け先に近い場所から発送する。その両方を整えることで、注文から到着までの時間を短縮。購入した商品を楽しみに待つお客様の満足度につながっています。"
    ]
  },
  {
    "id": "distribution",
    "industry": "九州地方の事業者様",
    "image": "/images/seo-case-distribution.webp",
    "alt": "大阪を拠点に各地へ届ける物流のイメージ",
    "title": "会社は九州地方に。物流拠点は大阪へ。",
    "summary": "主要な届け先に合わせて出荷拠点を見直し、配送リードタイムの課題を解消しました。",
    "paragraphs": [
      "九州地方で調達した商品を、中国地方・関西地方・関東地方へ発送しているお客様。主要な届け先が九州地方の外にあるため、配送にかかる時間が課題となっていました。",
      "そこで、大阪に物流拠点を設け、発送の流れを見直しました。GAMIが大阪での物流業務を担うことで、主要な配送エリアへのリードタイムの問題を解消しています。",
      "会社の所在地と、商品を発送する場所は、それぞれに適した場所を選べます。GAMIの大阪拠点を活用し、届け先に合わせた出荷体制を整えています。"
    ]
  },
  {
    "id": "rice",
    "industry": "ふるさと納税返礼品を扱う食品事業者様",
    "image": "/images/seo-case-rice.webp",
    "alt": "お米の返礼品と発送用ダンボールのイメージ",
    "title": "返礼品を、もっと早く。待つ間の不安を減らす。",
    "summary": "大阪で作業・発送する体制に変え、寄附者様の安心と配送確認の負担軽減につなげています。",
    "paragraphs": [
      "中国地方のお米を九州地方へ運び、作業してから各地へ発送していた食品事業者様。関西地方・関東地方の寄附者様へ届けるまでの流れに、改善の余地がありました。",
      "GAMIでは、大阪で作業・発送する体制を整備。中国地方から九州地方を経由していた流れを見直し、関西地方・関東地方の寄附者様へ、より早く届けられるよう手配しています。",
      "返礼品の到着を待つ時間が長くなると、配送状況への不安や確認のお問い合わせにつながります。早く届ける体制づくりは、寄附者様の安心につながり、配送確認に対応するお客様側の負担軽減にも役立っています。"
    ]
  },
  {
    "id": "beauty",
    "industry": "美容関連事業者様",
    "image": "/images/seo-case-beauty.webp",
    "alt": "美容商材を丁寧に梱包するイメージ",
    "title": "365日対応の、その先へ。相談と現場が近い物流。",
    "summary": "出荷できる日を増やし、素早いレスポンスと細かな提案で日々の運営を支えています。",
    "paragraphs": [
      "出荷業務を365日委託することで、事業運営の自由度を高めたお客様。日々の発送を任せられる体制に加えて、GAMIの提案や柔軟な対応も喜んでいただいています。",
      "ご相談には素早く応え、必要に応じて現場と調整。ご依頼どおりに作業を進めるだけでなく、より進めやすい方法があれば、GAMIからも提案しています。",
      "小さな組織だからこそ、細かなご要望にも目を配れる。相談する相手と実際に商品を扱う現場が近く、話が届きやすい。その距離の近さを活かし、一つひとつの作業や日々のやり取りまで大切にしています。"
    ]
  },
  {
    "id": "inspection",
    "industry": "化粧品メーカー様",
    "image": "/images/seo-case-inspection.webp",
    "alt": "手袋を着けて化粧品容器を検品するイメージ",
    "title": "急な検品にも、すぐ動く。品質と納期に向き合う。",
    "summary": "急ぎの容器検品を納期までに対応。現在も大阪と九州地方で検品を行っています。",
    "paragraphs": [
      "九州地方の化粧品メーカー様から、急ぎの容器検品をご依頼いただきました。限られた時間の中で、お客様が求める検品水準に応えられるよう、速やかに対応を進めました。",
      "求められる品質と納期の両方に向き合い、細部まで確認しながら作業を実施。必要な納期に間に合わせることができ、現在も大阪と九州地方で容器検品を行っています。",
      "検品に伴う輸送も、第一種貨物利用運送事業の登録を持つGAMIが手配。作業と輸送をまとめて相談でき、輸送コストにも配慮したご提案が可能です。",
      "さらに大阪では、同一倉庫内で連携する許可保有会社と協力し、許可範囲に応じたセット組みなどもご相談いただけます。検品から加工、輸送まで、必要な工程をつなぎ、お客様の商品づくりを支えています。"
    ]
  }
]

const warehouseInfo = [
  {
    label: "拠点名",
    value: "GAMI OSAKA BASE",
  },
  {
    label: "所在地",
    value: "大阪府守口市大日町1-8-18",
  },
  {
    label: "倉庫面積",
    value: "約100坪",
  },
  {
    label: "保管対応",
    value: "1坪から相談可能",
  },
  {
    label: "対応業務",
    value: "保管・検品・商品撮影・教材丁合・加工・梱包・発送",
  },
  {
    label: "出荷対応",
    value: "365日対応（事前相談・条件による）",
  },
  {
    label: "利用形態",
    value: "お客様の物流拠点としての利用も相談可能",
  },
  {
    label: "案件規模",
    value: "小ロット・継続・スポット",
  },
]

const photos = [
  {
    src: "/images/seo-warehouse-moriguchi.webp",
    alt: "GAMI OSAKA BASEの倉庫外観",
    english: "EXTERIOR",
    caption: "倉庫外観",
  },
  {
    src: "/images/seo-warehouse-interior-nesting.webp",
    alt: "ネステナーのある倉庫内観と茶色の中二階を表現した運用イメージ",
    english: "INTERIOR",
    caption: "倉庫内観（運用イメージ）",
  },
  {
    src: "/images/seo-warehouse-operations-clean.webp",
    alt: "物流作業スペース",
    english: "OPERATIONS",
    caption: "作業スペース（イメージ）",
  },
  {
    src: "/images/seo-warehouse-dispatch-clean.webp",
    alt: "商品保管スペース",
    english: "STORAGE",
    caption: "商品保管（イメージ）",
  },
  {
    src: "/images/seo-warehouse-processing-clean.webp",
    alt: "箱組立・流通加工の作業風景",
    english: "PROCESSING",
    caption: "箱組立・流通加工（イメージ）",
  },
]

function SectionImage({ src, alt, dark = false }: { src: string; alt: string; dark?: boolean }) {
  return <figure className="mt-7 overflow-hidden rounded-2xl"><img decoding="async" src={`/images/${src}`} alt={alt} width={1536} height={1024} loading="lazy" className="aspect-[16/9] w-full object-cover" /><figcaption className={`pt-2 text-[11px] leading-6 ${dark ? "text-white/60" : "text-zinc-500"}`}>サービスのイメージです。</figcaption></figure>
}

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
              <p className={labelDark}>
                365-DAY FULFILLMENT / GAMI
              </p>

              <p className="mt-4 inline-flex max-w-full whitespace-nowrap rounded-full border border-amber-300/50 bg-amber-300/10 px-3 py-2 text-[11px] font-bold leading-5 text-amber-200 sm:text-sm">土日祝・年末年始も、365日対応。</p>
              <p className="mt-4 text-xs font-semibold tracking-[0.14em] text-white/65">
                OSAKA / FUKUOKA / KOBE
              </p>

              <h1 className="mt-5 text-[clamp(2.1rem,7vw,4.4rem)] font-black leading-[1.3] tracking-tight">
                物流を、
                <br />
                <span className="text-amber-400">
                  もっと自由に。
                </span>
              </h1>

              <p className="mt-5 text-lg font-bold leading-relaxed sm:text-2xl">
                まず返す。すぐ動く。
                <br />
                その先まで、やり切る。
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-white/80 sm:text-base">
                大阪の自社倉庫を主軸に、福岡・神戸と連携。
                1坪からの保管、小ロットの発送代行、
                検品・流通加工から大規模な一斉発送まで。
                土日祝・年末年始を含む365日の出荷体制を、ご依頼に合わせて整えます。
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/company#contact"
                  className={button}
                >
                  365日対応・物流を相談する →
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

        <nav aria-label="トップページ内の案内" className="border-b border-black/10 bg-white">
          <div className={`${container} flex flex-wrap gap-2 py-4`}>
            {[["#services","内職・検品"],["#gifts","ギフト・セット組み"],["#spot","スポット・大量作業"],["#products","取扱商品"],["#international","国際物流"],["#fulfillment","発送代行"],["#warehouse","倉庫・保管"],["#case-studies","導入事例"],["#faq","よくある質問"]].map(([href,text]) => <a key={href} href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-black/10 px-4 py-2 text-xs font-bold text-zinc-700 hover:border-amber-400 hover:bg-amber-50">{text}</a>)}
          </div>
        </nav>

        <section id="small-products" className="bg-white py-12 sm:py-20">
          <div className={container}>
            <p className={label}>SMALL PRODUCT LOGISTICS</p>
            <h2 className={heading}>小さな商品に、強い物流。</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-700">内職・検品・流通加工・ギフト発送・商品撮影・保管・発送代行。スポットから継続案件まで、必要な作業を、必要な分だけ。小型商品の大量作業も歓迎します。</p>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {["内職・検品だけでもOK","ギフト・セット組み","スポット・継続歓迎","小型商品の大量作業","物流会社からの外注歓迎","商品撮影も相談可能"].map(item => <div key={item} className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-bold leading-6">{item}</div>)}
            </div>
            <Link href="/company#contact" className={`${button} mt-7 w-full sm:w-auto`}>物流のご相談・相見積もり →</Link>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-white py-16 sm:py-24">
          <div className={container}>
            <p className={label}>OUR SERVICES</p>
            <h2 id="services-heading" className={heading}>内職・検品・流通加工。<br />作業だけのご依頼も歓迎。</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">保管から発送まで一括でのご依頼も、検品やセット組みなど一部の工程だけでも。必要な工程だけでもお気軽にご相談ください。写真はサービスのイメージです。</p>
            <div className="mt-8 grid items-start gap-4 sm:grid-cols-2">
              {services.map(service=>(
                <article id={`service-${service.number}`} key={service.number} className="scroll-mt-24 rounded-2xl border border-black/10 bg-[#fafaf9] p-5 sm:p-6">
                  <div className="flex min-h-[60px] items-center gap-4">
                    {service.image && <img decoding="async" src={`/images/${service.image}`} alt={`${service.title}のイメージ`} width={240} height={180} loading="lazy" className="h-20 w-24 shrink-0 rounded-xl object-cover sm:h-24 sm:w-32" />}<div className="min-w-0 flex-1"><span className="block text-[10px] font-bold tracking-[0.14em] text-amber-700">{service.number} / {service.english}</span><h3 className="mt-3 text-lg font-bold leading-7 sm:text-xl">{service.title}</h3></div>
                  </div>
                  <div className="mt-5 border-t border-black/10 pt-5">
                    <p className="text-sm leading-8 text-zinc-600">{service.text}</p>
                    <ul className="mt-4 space-y-2">{service.points.map(point=><li key={point} className="flex items-start gap-3 text-sm leading-7"><span aria-hidden="true" className="text-amber-700">✓</span><span>{point}</span></li>)}</ul>
                    <Link href={service.number === "07" ? "/company?inquiry=education#contact" : "/company#contact"} className="mt-4 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">この業務について相談する →</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gifts" className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-20">
          <div className={container}>
            <p className={labelDark}>GIFT PACKING &amp; ASSEMBLY</p>
            <h2 className={heading}>ひと手間かかる物流こそ、GAMIへ。</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-white/80 sm:text-base">ギフト包装・詰め合わせ・セット組み・特典封入から全国への個別発送まで。商品の仕様、包装方法、同梱物、納期に合わせて作業をご提案します。</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {["企業の記念品・ノベルティ","化粧品・美容ギフト","キャラクターグッズ・限定セット","季節ギフト・定期便"].map(item => <article key={item} className="rounded-xl border border-white/20 bg-white/5 p-5"><h3 className="font-bold text-amber-300">{item}</h3></article>)}
            </div>
            <p className="mt-5 text-sm leading-7 text-white/75">セット組みだけ、包装だけ、発送だけでもご相談ください。特殊包装・資材・食品等は商品条件に応じて確認します。</p>
            <Link href="/company#contact" className={`${button} mt-6 w-full sm:w-auto`}>ギフト・セット組みを相談する →</Link>
          </div>
        </section>

        <section id="spot" className="scroll-mt-24 bg-white py-14 sm:py-20">
          <div className={`${container} grid gap-7 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>SPOT &amp; BULK OPERATIONS</p><h2 className={heading}>1回だけでも、継続でも。<br />小型商品の大量案件も歓迎。</h2><p className="mt-5 text-sm leading-8 text-zinc-600">急な検品、発売前のセット組み、キャンペーンの一斉発送、繁忙期だけの作業。物流会社・印刷会社・広告代理店からの作業外注にも対応をご相談いただけます。数量・納期を確認し、協力会社と連携した体制をご提案します。</p><Link href="/company#contact" className={`${button} mt-6 w-full sm:w-auto`}>スポット作業・大量案件を相談する →</Link></div>
            <SectionImage src="seo-section-logistics-team.webp" alt="内職・流通加工の作業イメージ" />
          </div>
        </section>

        <section id="products" className="scroll-mt-24 py-14 sm:py-20">
          <div className={container}>
            <p className={label}>PRODUCTS &amp; INDUSTRIES</p><h2 className={heading}>小型商品の取り扱いに特化。</h2>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {["アパレル・衣類","帽子・ファッション小物","アクセサリー","生活雑貨・小型EC商品","化粧品・美容商材","アニメ・キャラクターグッズ","トレーディングカード","ノベルティ・販促品","印刷物・紙製品","教材・パンフレット"].map(item => <div key={item} className="rounded-xl border border-black/10 bg-white p-4 text-sm font-bold leading-6">{item}</div>)}
            </div>
            <p className="mt-6 text-sm leading-8 text-zinc-600">EC事業者・D2Cブランド・メーカー・商社・印刷会社・広告代理店・物流会社など、幅広い企業様からのご依頼を歓迎します。</p>
          </div>
        </section>

        <section id="international" className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-20">
          <div className={container}>
            <p className={labelDark}>JAPAN FULFILLMENT / INTERNATIONAL LOGISTICS</p>
            <h2 className={heading}>海外から毎回発送するより、<br />日本に物流拠点を。</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-white/80 sm:text-base">海外から日本のお客様へ注文ごとに発送する代わりに、商品をまとめて輸入し、大阪のGAMIで在庫を保管。日本国内から発送することで、物流コストや配送時間の見直し、国内での返品・交換対応につながる場合があります。</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[{title:"01 海外から一括輸入",text:"輸入方法・通関後の倉庫納品を協力会社と相談。"},{title:"02 GAMI大阪で保管・加工",text:"検品・ラベル貼り・商品撮影・在庫管理など。"},{title:"03 日本国内へ発送",text:"注文ごとの発送・追跡情報・返品や交換品発送の相談。"}].map(item => <article key={item.title} className="rounded-xl border border-white/20 bg-white/5 p-5"><h3 className="font-bold text-amber-300">{item.title}</h3><p className="mt-3 text-sm leading-7 text-white/75">{item.text}</p></article>)}
            </div>
            <SectionImage src="seo-section-japan-fulfillment.webp" alt="海外商品の日本国内保管・発送を支える物流イメージ" dark />
            <p className="mt-5 text-sm leading-8 text-white/75">日本市場に進出する海外企業、輸入販売事業者、日本から海外へ商品を届けたい企業へ。輸出入や国際輸送についても協力会社と連携し、商品・仕向地・規制・輸送条件に応じてご案内します。</p>
            <p className="mt-3 text-xs leading-6 text-white/60">通関・輸入者の役割・規制対象品・返品対応の範囲は事前に確認します。費用や配送日数の削減を一律に保証するものではありません。</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row"><Link href="/company#contact" className={button}>輸出入・日本国内物流を相談する →</Link><Link href="/international" lang="en" className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/35 px-6 py-3 text-sm font-bold">English / Japan Fulfillment →</Link></div>
          </div>
        </section>

        <section id="fulfillment" className="scroll-mt-24 bg-white py-14 sm:py-20">
          <div className={`${container} grid gap-7 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>EC FULFILLMENT</p><h2 className={heading}>小型商品の発送代行・EC物流。</h2><p className="mt-5 text-sm leading-8 text-zinc-600">ピッキング・梱包・送り状作成から国内発送まで。小ロットの日々のEC出荷も、大量の一斉発送もご相談いただけます。</p><div className="mt-5 flex flex-wrap gap-2">{["ネコポス","ゆうパケット","60サイズ","80サイズ","100サイズ"].map(item => <span key={item} className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-bold">{item}</span>)}</div><p className="mt-4 text-xs leading-6 text-zinc-500">配送サービスは商品寸法・重量・内容物・契約条件に応じてご案内します。</p><Link href="/company#contact" className={`${button} mt-6 w-full sm:w-auto`}>発送代行を相談する →</Link></div>
            <SectionImage src="seo-section-365-fulfillment.webp" alt="小型EC商品の梱包・発送作業イメージ" />
          </div>
        </section>

        <section id="storage" className="scroll-mt-24 py-14 sm:py-20">
          <div className={container}><p className={label}>WAREHOUSING</p><h2 className={heading}>1坪から、大阪に物流拠点を。</h2><p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">約100坪の自社倉庫を活用し、小ロット保管・一時保管・継続的な在庫管理をご提案。必要に応じて検品・商品撮影・流通加工・発送までまとめてご相談いただけます。</p><Link href="#warehouse" className={`${button} mt-6`}>大阪自社倉庫の詳細を見る →</Link></div>
        </section>

        {/* 365-DAY OPERATIONS */}
        <section id="operations-365" aria-labelledby="operations-heading" className="scroll-mt-24 py-16 sm:py-24">
          <div className={container}>
            <p className={label}>365-DAY OPERATIONS</p>
            <h2 id="operations-heading" className={heading}>土日祝も、年末年始も。<br />発送を止めない、365日対応。</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              「土日祝に発送できない」「年末年始に出荷が止まる」。そんなお悩みに、GAMIの365日対応で応えます。
              EC商品や教材、美容商材など、事前に取り決めた作業内容・出荷条件に合わせて対応。
              カレンダーに合わせて発送を待つ運用から、お客様の事業に合わせた出荷体制へ。
              小さな組織だからこそ、お客様と現場が近く、細かな調整や改善提案まで一緒に進めます。
            </p>
            <SectionImage src="seo-section-365-fulfillment.webp" alt="365日対応の出荷作業イメージ" />
            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {[{title:"休日の注文も、次の出荷へ。",text:"平日までの出荷待ちを減らし、お客様に商品を届ける流れを整えます。"},{title:"年末年始も見据えた体制。",text:"必要な出荷日・件数・受付締切を事前に確認し、継続して任せられる運用をご提案します。"},{title:"365日対応と、細かな対応力。",text:"出荷するだけでなく、セット内容の確認や梱包の工夫、現場との連絡まで支えます。"}].map(item=><article key={item.title} className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><h3 className="font-bold leading-7">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.text}</p></article>)}
            </div>
            <details className="group mt-7 rounded-2xl border border-black/10 bg-white p-5 sm:p-7">
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">受付・作業・連絡の進め方を確認する<span aria-hidden="true" className="text-xl group-open:rotate-45">+</span></summary>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: "必要な出荷日を確認", text: "平日・土日祝を含め、出荷を希望する日や頻度を伺います。" },
                { title: "受付と出荷の流れを設計", text: "商品・件数・作業内容に合わせ、発送指示の方法や受付締切を取り決めます。" },
                { title: "セット組みと確認手順", text: "同梱物や梱包方法を確認し、事前準備を含めた作業の進め方を決めます。" },
                { title: "連絡・繁忙期対応を相談", text: "日々の連絡方法と、出荷が増える時期・数量を確認し、対応体制を調整します。" },
              ].map((item, index) => (
                <article key={item.title} className="rounded-2xl border border-black/10 bg-white p-6">
                  <p className="text-xs font-bold tracking-[0.18em] text-amber-700">0{index + 1}</p>
                  <h3 className="mt-4 text-base font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-600">{item.text}</p>
                </article>
              ))}
            </div>
            </details>
            <p className="mt-5 text-xs leading-6 text-zinc-500">※365日対応は24時間受付・作業を意味するものではありません。出荷日・受付締切・当日出荷の条件・休日の作業体制・費用を案件ごとに事前に取り決めます。</p>
            <Link href="/company#contact" className={`${button} mt-6`}>365日対応・年末年始の出荷を相談する →</Link>
          </div>
        </section>

        {/* OSAKA LEAD TIME ADVANTAGE */}
        <section id="osaka-leadtime" aria-labelledby="leadtime-heading" className="scroll-mt-24 bg-amber-50 py-14 sm:py-20">
          <div className={container}>
            <p className={label}>THE OSAKA ADVANTAGE</p>
            <div className="mt-4 grid gap-7 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 id="leadtime-heading" className={heading}>大阪から、<br />届くまでを短く。</h2>
                <p className="mt-5 text-sm leading-8 text-zinc-700">九州から関東まで、幅広いエリアへの翌日配送を見込める大阪の立地。即日出荷と組み合わせることで、注文から到着までの待ち時間を短くする物流をご提案します。</p>
                <p className="mt-3 text-sm leading-8 text-zinc-700">「早く届く」は、購入したお客様の安心や満足度につながります。会社や調達先の場所にとらわれず、届け先に合った大阪の出荷拠点を活用しませんか。</p>
                <ol className="mt-6 space-y-3">{[{title:"発送指示を受ける",text:"商品・件数・受付締切を事前に取り決めます。"},{title:"大阪で即日出荷",text:"取り決めた条件に沿って、検品・セット組み・梱包から出荷まで対応。"},{title:"九州〜関東の対象地域へ翌日配送",text:"ご利用の配送サービス・お届け先に合わせて手配します。"}].map((item,i)=><li key={item.title} className="flex gap-3 rounded-xl border border-amber-200 bg-white p-4"><span className="text-sm font-bold text-amber-700">0{i+1}</span><div><h3 className="text-sm font-bold leading-6">{item.title}</h3><p className="mt-1 text-xs leading-6 text-zinc-600">{item.text}</p></div></li>)}</ol>
                <Link href="/company#contact" className={`${button} mt-6`}>配送日数・即日出荷について相談する →</Link>
              </div>
              <figure className="min-w-0"><img decoding="async" src="/images/osaka-leadtime-map-ja-v2.png" alt="大阪から九州・中国・四国・中部・関東へ向かう配送ルートの概略図" width={2400} height={2000} loading="lazy" className="h-auto w-full rounded-2xl border border-amber-200" /><figcaption className="mt-3 text-xs leading-6 text-zinc-600">配送ルートの概略です。翌日配送はすべての地域・荷物に適用されるものではありません。配送会社・宛先・受付締切・離島等の条件により異なり、道路状況・天候・繁忙期などで遅延する場合があります。</figcaption></figure>
            </div>
          </div>
        </section>

        {/* WHY GAMI */}
        <section className="bg-white py-16 sm:py-24">
          <div className={container}>
            <p className={label}>
              WHY GAMI
            </p>

            <h2 className={heading}>
              選ばれる理由は、
              <br />
              動けること。
            </h2>

            <SectionImage src="seo-section-logistics-team.webp" alt="現場と連携しながら進める物流業務のイメージ" />
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {strengths.map((item) => (
                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-6"
                >
                  <p className="text-xs font-bold tracking-[0.2em] text-amber-700">
                    {item.number}
                  </p>

                  <h3 className="mt-4 text-lg font-bold sm:text-xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CASE STUDY SLIDER — swipe, horizontal scroll and numbered links */}
        <section id="case-studies" aria-labelledby="cases-heading" className="scroll-mt-24 py-16 sm:py-24">
          <div className={container}>
            <p className={label}>OUR EXPERIENCE</p>
            <h2 id="cases-heading" className={heading}>物流を変えると、<br />事業の動きが変わる。</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">
              商品を扱う場所、出荷するタイミング、日々の連絡の取り方。
              お客様ごとの課題に向き合い、商品が届くまでの流れを整えています。
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p id="case-slide-help" className="text-xs leading-6 text-zinc-500">横にスワイプ・スクロールしてご覧ください →</p>
              <nav aria-label="導入事例を選択" className="flex gap-2">
                {caseStudies.map((item, index) => (
                  <a key={item.id} href={`#case-${item.id}`} aria-label={`事例${index + 1}：${item.industry}へ`} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/15 bg-white text-xs font-bold text-zinc-700 transition hover:border-amber-500 hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600">
                    0{index + 1}
                  </a>
                ))}
              </nav>
            </div>
            <div role="region" aria-label="導入事例5件のスライド" aria-describedby="case-slide-help" tabIndex={0} className="mt-5 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto overscroll-x-contain rounded-2xl pb-6 motion-safe:scroll-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600">
              {caseStudies.map((item, index) => (
                <article id={`case-${item.id}`} key={item.id} aria-labelledby={`case-heading-${item.id}`} className="w-[88%] min-w-0 shrink-0 snap-start scroll-mt-28 overflow-hidden rounded-2xl border border-black/10 bg-white sm:w-[65%] lg:w-[48%]">
                  <figure>
                    <img decoding="async" src={item.image} alt={item.alt} width={1536} height={1024} loading="lazy" className="aspect-[3/2] w-full object-cover" />
                    <figcaption className="px-5 pt-2 text-[11px] text-zinc-500">画像はイメージです</figcaption>
                  </figure>
                  <div className="p-5 sm:p-7">
                    <p className="text-[11px] font-bold tracking-[0.12em] text-amber-700">CASE 0{index + 1}</p>
                    <p className="mt-2 text-xs font-semibold leading-6 text-zinc-500">{item.industry}</p>
                    <h3 id={`case-heading-${item.id}`} className="mt-3 text-lg font-bold leading-8 sm:text-xl">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-zinc-600">{item.summary}</p>
                    <details className="group mt-5 border-t border-black/10 pt-4">
                      <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">
                        詳しいエピソードを読む
                        <span aria-hidden="true" className="text-xl group-open:rotate-45">+</span>
                      </summary>
                      <div className="mt-3 space-y-4">
                        {item.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-8 text-zinc-600">{paragraph}</p>)}
                      </div>
                    </details>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-3 text-xs leading-6 text-zinc-500">※お客様名・ブランド名は非公開です。配送日数・対応条件は、各事例における内容です。</p>
            <Link href="/company#contact" className={`${button} mt-6`}>自社の物流について相談する →</Link>
          </div>
        </section>

        {/* COSMETICS & BEAUTY */}
        <section id="beauty-logistics" aria-labelledby="beauty-heading" className="scroll-mt-24 bg-[#fbfaf7] py-16 sm:py-24">
          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>
            <div>
              <p className={label}>COSMETICS &amp; BEAUTY</p>
              <h2 id="beauty-heading" className={heading}>化粧品・美容商材の、<br />検品からセット組み、発送まで。</h2>
              <p className="mt-5 text-sm leading-8 text-zinc-600">大阪拠点で連携する許可保有会社の体制を活かし、化粧品メーカー様・美容商材を扱う事業者様の作業をサポート。容器や商品の外観検品、数量・品番の確認、ギフトや販売用のセット組み、梱包・発送までご相談いただけます。</p>
              <p className="mt-3 text-sm leading-8 text-zinc-600">急な検品や発売前のセット作業なども、数量・納期・求められる品質基準を伺い、現場と一緒に進め方を考えます。</p>
              <p className="mt-3 text-xs leading-6 text-zinc-500">化粧品製造業（包装・表示・保管）の許可は同一倉庫内の協力会社が保有しています。作業内容・許可範囲を確認のうえ、対応をご案内します。</p>
              <Link href="/company?inquiry=beauty#contact" className={`${button} mt-6`}>化粧品・美容商材の作業を相談する →</Link>
            </div>
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
              <img decoding="async" src="/images/seo-case-inspection.webp" alt="化粧品容器の検品を表現したイメージ" width={1536} height={1024} loading="lazy" className="aspect-[3/2] w-full object-cover" />
              <div className="p-6"><p className="text-xs text-zinc-500">画像はイメージです。</p><ul className="mt-4 grid gap-3 text-sm font-semibold leading-7 sm:grid-cols-2">{["容器・商品の外観検品", "数量・品番・付属品の確認", "美容商材のセット組み", "ギフトセット・同梱作業", "梱包・保管・発送", "作業に伴う輸送手配"].map(item=><li key={item}>✓ {item}</li>)}</ul></div>
            </div>
          </div>
        </section>

        {/* EDUCATIONAL LOGISTICS */}
        <section id="educational-logistics" aria-labelledby="education-heading" className="scroll-mt-24 bg-zinc-950 py-16 text-white sm:py-24">
          <div className={`${container} grid gap-8 lg:grid-cols-2 lg:items-center`}>
            <div>
              <p className={labelDark}>EDUCATIONAL LOGISTICS</p>
              <h2 id="education-heading" className={heading}>
                教材の準備と発送を任せて、<br />授業・講座の運営に集中。
              </h2>
              <p className="mt-5 text-sm leading-8 text-white/75">
                学習塾・スクール・オンライン講座・セミナー運営会社様へ。
                教材やパンフレットの保管、丁合・セット組み、梱包・発送まで、まとめてご相談いただけます。
              </p>
              <Link href="/company?inquiry=education#contact" className={`${button} mt-7`}>教材・パンフレットの発送を相談する →</Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2"><SectionImage src="seo-section-education-kitting.webp" alt="教材の丁合・セット組みと発送準備のイメージ" dark /></div>
              {[
                { title: "教材の丁合・セット組み", text: "講座・コースごとに必要な教材を順番にまとめ、案内状なども同梱。" },
                { title: "受講者への個別発送", text: "継続的な教材発送や、開講に合わせた一斉発送をご相談いただけます。" },
                { title: "教室への小分け発送", text: "パンフレットなどを指定部数に分けて、全国の教室・拠点へ発送。" },
                { title: "印刷会社から直送・保管", text: "入荷後の保管から作業・出荷まで、必要な工程を組み立てます。" },
              ].map((item) => (
                <article key={item.title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <h3 className="text-base font-bold text-amber-300">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WAREHOUSE & ACCESS */}
        <section id="warehouse" aria-labelledby="warehouse-heading" className="scroll-mt-24 bg-white py-16 sm:py-24">
          <div className={container}>
            <span id="osaka-base" className="block scroll-mt-24" />
            <span id="osaka" className="block scroll-mt-24" />
            <p className={label}>GAMI OSAKA BASE</p>
            <h2 id="warehouse-heading" className={heading}>御社の物流拠点を、<br />大阪に。</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">大阪府守口市の約100坪の自社倉庫。1坪からの保管相談をはじめ、検品・加工・梱包・発送まで。自社で倉庫を新設せずに、お客様の物流拠点として活用いただくこともご相談可能です。</p>
            <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
              {photos.map(photo=>(
                <figure key={photo.src} className="overflow-hidden rounded-2xl border border-black/10 bg-[#fafaf9]">
                  <img decoding="async" src={photo.src} alt={photo.alt} width={900} height={675} loading="lazy" className="aspect-[4/3] w-full object-cover object-center" />
                  <figcaption className="px-4 py-3 text-xs font-semibold leading-6 sm:text-sm">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <section aria-labelledby="facility-info-title" className="rounded-2xl border border-black/10 bg-[#fafaf9] p-5 sm:p-6">
                <h3 id="facility-info-title" className="text-lg font-bold">大阪倉庫について</h3>
                <dl className="mt-4">{warehouseInfo.map(item=><div key={item.label} className="grid grid-cols-[80px_minmax(0,1fr)] gap-3 border-t border-black/10 py-3 text-sm sm:grid-cols-[110px_minmax(0,1fr)]"><dt className="font-semibold text-zinc-500">{item.label}</dt><dd className="min-w-0 break-words leading-7">{item.value}</dd></div>)}</dl>
                <p className="mt-3 text-xs leading-6 text-zinc-500">保管量や作業内容、ご希望の運用に合わせてご提案します。拠点としてのご利用条件は、事前にご相談ください。</p>
              </section>
              <section id="access" aria-labelledby="access-title" className="scroll-mt-24 rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
                <h3 id="access-title" className="text-lg font-bold">所在地・アクセス</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-600">GAMI OSAKA BASE<br />〒570-0003 大阪府守口市大日町1-8-18</p>
                <iframe title="GAMI OSAKA BASEの所在地" src="https://www.google.com/maps?q=大阪府守口市大日町1-8-18&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-4 h-[240px] w-full rounded-xl border-0 sm:h-[300px]" />
                <a href="https://www.google.com/maps/search/?api=1&query=大阪府守口市大日町1-8-18" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">Googleマップで開く ↗</a>
              </section>
            </div>
            <section id="network" aria-labelledby="network-title" className="mt-8 scroll-mt-24 border-t border-black/10 pt-7">
              <p className={label}>PARTNER NETWORK</p>
              <h3 id="network-title" className="mt-3 text-lg font-bold">必要な作業に合わせて、福岡・神戸とも連携。</h3>
              <p className="mt-3 text-sm leading-8 text-zinc-600">GAMIの自社倉庫は大阪にあります。案件の内容に応じて、福岡・神戸の協力会社とも連携します。</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href="https://www.maxexpress.co.jp/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-black/10 px-4 py-4 transition hover:border-amber-400"><span><span className="text-xs font-bold text-amber-700">福岡の協力会社</span><span className="mt-1 block text-sm font-semibold">株式会社マックスエクスプレス</span></span><span aria-hidden="true">↗</span></a>
                <a href="https://www.s-grow.co.jp/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-black/10 px-4 py-4 transition hover:border-amber-400"><span><span className="text-xs font-bold text-amber-700">神戸の協力会社</span><span className="mt-1 block text-sm font-semibold">株式会社エスグロー</span></span><span aria-hidden="true">↗</span></a>
              </div>
            </section>
            <Link href="/company#contact" className={`${button} mt-7`}>大阪拠点の利用を相談する →</Link>
          </div>
        </section>

        <section id="flow" className="scroll-mt-24 bg-white py-14 sm:py-20">
          <div className={container}><p className={label}>HOW TO START</p><h2 className={heading}>ご利用の流れ</h2><ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[{title:"お問い合わせ",text:"商品・数量・希望納期を分かる範囲で。"},{title:"条件確認・ご提案",text:"仕様・作業工程・物流条件を確認。"},{title:"お見積り・準備",text:"料金・納期・作業方法を取り決め。"},{title:"作業・発送開始",text:"合意した条件で作業を進めます。"}].map((item,i)=><li key={item.title} className="rounded-xl border border-black/10 p-5"><p className={label}>0{i+1}</p><h3 className="mt-3 font-bold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{item.text}</p></li>)}</ol></div>
        </section>
        <section id="faq" className="scroll-mt-24 py-14 sm:py-20">
          <div className={container}><p className={label}>FAQ</p><h2 className={heading}>よくある質問</h2><div className="mt-7 space-y-3">{[
            ["内職や検品だけでも依頼できますか？","はい。保管や発送を伴わない内職・検品・流通加工だけのご依頼も歓迎します。"],
            ["スポット・短期・大量の案件は可能ですか？","はい。小型商品の単発作業・短期作業・継続作業を歓迎します。数量・納期・作業条件を確認してご提案します。"],
            ["ギフト包装やセット組みはできますか？","ギフト梱包・詰め合わせ・特典封入・セット組みをご相談いただけます。資材や仕様は個別に確認します。"],
            ["商品写真撮影も依頼できますか？","はい。商品写真撮影も承ります。撮影内容・納品仕様はご相談ください。"],
            ["海外企業ですが日本で保管・発送できますか？","はい。海外からの商品受け入れ、国内保管・検品・発送のご相談を承ります。輸出入条件や商品規制は事前に確認します。"],
            ["他の物流会社との相見積もりは可能ですか？","歓迎します。現在の作業内容・費用が分かる範囲でお知らせください。価格だけでなく作業品質や物流全体の条件を踏まえてご提案します。"],
            ["詳細が決まっていなくても相談できますか？","はい。商品・数量・納期が未定でもお気軽にご相談ください。"],
            ["物流会社や広告代理店からの依頼も可能ですか？","物流業務の外注・販促品の作業などのご依頼を歓迎します。営業・勧誘目的の連絡はご遠慮ください。"]
          ].map(([q,a])=><details key={q} className="group rounded-xl border border-black/10 bg-white p-5"><summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="text-xl text-amber-700 group-open:rotate-45">+</span></summary><p className="mt-3 text-sm leading-8 text-zinc-600">{a}</p></details>)}</div></div>
        </section>
        <section id="company" className="scroll-mt-24 bg-white py-12 sm:py-16"><div className={container}><p className={label}>COMPANY</p><h2 className={heading}>株式会社GAMI</h2><p className="mt-4 text-sm leading-8 text-zinc-600">大阪府守口市大日町1-8-18。現場との距離の近さを活かし、小型商品の物流を支えます。</p><Link href="/company" className={`${button} mt-5`}>会社概要を見る →</Link></div></section>

        {/* TEAM */}
        <section className="py-16 sm:py-24">
          <div className={container}>
            <p className={label}>
              OUR TEAM
            </p>

            <h2 className={heading}>
              顔が見える、
              <br />
              物流パートナー。
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-600">
              大切な商品を安心してお任せいただけるように。
              GAMIは一つひとつのご相談に、人が向き合います。
            </p>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="flex h-64 items-center justify-center bg-[#fafaf9] sm:h-80">
                  <img
                    src="/images/seo-team-kazuhiro.webp"
                    alt="代表取締役社長 Kazuhiro Fuchigami"
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold text-amber-700">
                    代表取締役社長
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    Kazuhiro Fuchigami
                  </h3>

                  <p className="mt-4 text-base font-bold">
                    小さなご相談にも、大きな責任を。
                  </p>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    段ボール数箱の保管から大規模な発送案件まで、
                    一つひとつのご依頼に真剣に向き合います。
                    気軽に相談でき、安心して任せていただける会社を目指しています。
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="flex h-64 items-center justify-center bg-[#fafaf9] sm:h-80">
                  <img
                    src="/images/seo-team-mayu.webp"
                    alt="専務取締役 Mayu Kotera"
                    width={1024}
                    height={1536}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold text-amber-700">
                    専務取締役
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    Mayu Kotera
                  </h3>

                  <p className="mt-4 text-base font-bold">
                    相談しやすさも、私たちのサービスです。
                  </p>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    物流のご相談が初めてでも、
                    まだ内容が決まっていなくても大丈夫です。
                    お客様とのコミュニケーションを大切にしながら、
                    最適な進め方を一緒に考えます。
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-white py-10"><div className={container}><h2 className="text-lg font-bold">その他の物流関連サービス</h2><div className="mt-4 grid gap-3 sm:grid-cols-2"><article id="charter-transport" className="scroll-mt-24 rounded-xl border border-black/10 p-5"><span id="service-06"/><h3 className="font-bold">輸送手配</h3><p className="mt-2 text-sm leading-7 text-zinc-600">第一種貨物利用運送事業の登録を活かし、物流業務に伴う輸送手配もご相談いただけます。</p><Link href="/company?inquiry=transport#contact" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800">輸送を相談する →</Link></article><article id="cardboard" className="scroll-mt-24 rounded-xl border border-black/10 p-5"><span id="service-08"/><h3 className="font-bold">ダンボール・梱包資材</h3><p className="mt-2 text-sm leading-7 text-zinc-600">大阪・近隣府県への梱包資材のお見積りも承ります。仕様・数量・納品条件に応じてご案内します。</p><Link href="/company?inquiry=cardboard#contact" className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800">資材を相談する →</Link></article></div></div></section>

        {/* NEXT STEPS */}
        <section aria-labelledby="next-step-heading" className="bg-zinc-950 py-16 text-white sm:py-24">
          <div className={container}>
            <p className={labelDark}>LET’S TALK</p>
            <div className="max-w-3xl"><SectionImage src="seo-section-logistics-consultation.webp" alt="商品や梱包条件を確認する物流相談のイメージ" dark /></div>
            <h2 id="next-step-heading" className={heading}>「これ頼める？」<br />その一言から、始めましょう。</h2>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-white/75">商品・数量・希望時期を、分かる範囲でお知らせください。相見積もり・作業だけのご依頼も歓迎します。具体的な作業内容や費用は、お客様のご要望を伺いながら整理します。</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/company#contact" className={button}>見積り・物流相談 →</Link>
              <Link href="/#operations-365" className="inline-flex min-h-[50px] items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-bold hover:bg-white/10">365日対応の進め方を見る →</Link>
            </div>
            <p className="mt-5 text-xs leading-6 text-white/60">営業・勧誘を目的としたお問い合わせはご遠慮ください。物流業務の発注・外注に関するご相談は歓迎します。</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
