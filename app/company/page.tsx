
import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CredentialsSection } from "@/components/credentials-section"
import { ContactForm } from "@/components/contact-form"
import { MetricsBar } from "@/components/metrics-bar"

export const metadata: Metadata = {
  title: { absolute: "会社概要・物流のご相談｜株式会社GAMI" },
  description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・商品撮影・EC物流・小ロット保管・国際物流を承ります。",
  alternates: { canonical: "https://www.gamigami.net/company",
  },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/company", siteName: "株式会社GAMI", title: "会社概要・物流のご相談｜株式会社GAMI", description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・商品撮影・EC物流・小ロット保管・国際物流を承ります。", images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "株式会社GAMI｜大阪の物流・発送代行・倉庫保管" }] },
  twitter: { card: "summary_large_image", title: "会社概要・物流のご相談｜株式会社GAMI", description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・商品撮影・EC物流・小ロット保管・国際物流を承ります。", images: ["/ogp.jpg"] },
}

const companyInfo = [
  { label: "会社名", value: "株式会社GAMI" },
  { label: "代表", value: "代表取締役 淵上 和博" },
  { label: "設立", value: "2025年6月17日" },
  {
    label: "主要事業",
    value:
      "内職・検品・流通加工・セット組み・ギフト梱包・商品写真撮影・倉庫保管・在庫管理・発送代行・EC物流・輸送手配・国際物流支援",
  },
  {
    label: "メール",
    value: "info@gamigami.email",
  },
  { label: "TEL", value: "06-6115-9935" },
  { label: "FAX", value: "06-6115-9936" },
  {
    label: "古物商",
    value: "大阪府公安委員会許可 第62229R076690号",
  },
  {
    label: "化粧品製造",
    value: "共同運営会社A-produce株式会社が化粧品製造業（包装・表示・保管）許可を保有（27CZ201072）。対応業務は許可範囲を確認のうえご案内します。",
  },
  {
    label: "利用運送",
    value:
      "第一種貨物利用運送事業・貨物自動車運送（近運自貨第1190号）",
  },
  {
    label: "インボイス",
    value: "T9120001277055",
  },
  {
    label: "大阪本社",
    value: "〒570-0003 大阪府守口市大日町1-8-18",
  },
  {
    label: "福岡支社",
    value: "〒819-0014 福岡県福岡市西区豊浜2-20-20-2",
  },
]

const siteUrl = "https://www.gamigami.net"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "株式会社GAMI",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  description:
    "大阪府守口市の自社倉庫を主軸に、福岡・神戸の協力ネットワークと連携。物流運送、発送代行、倉庫保管、流通加工、内職作業に対応しています。",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+81-6-6115-9935",
    contactType: "customer service",
    email: "info@gamigami.email",
    areaServed: "JP",
    availableLanguage: ["Japanese", "English"],
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "大日町1-8-18",
    addressLocality: "守口市",
    addressRegion: "大阪府",
    postalCode: "570-0003",
    addressCountry: "JP",
  },
  knowsAbout: [
    "物流運送",
    "発送代行",
    "倉庫保管",
    "流通加工",
    "内職作業",
    "検品代行",
    "ギフト発送",
    "セット組み",
    "商品写真撮影",
    "EC物流",
    "国際物流支援",
  ],
}

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "ホーム",
      item: siteUrl,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "会社概要",
      item: `${siteUrl}/company`,
    },
  ],
}

export default function CompanyPage() {
  return (
    <div className="min-h-screen bg-[#fbfaf7] text-zinc-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Header />

      <main>
        {/* HERO - VIDEO BACKGROUND */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/hero-logistics.png"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
            aria-hidden="true"
          >
            <source
              src="/video/hero-logistics.mp4"
              type="video/mp4"
            />
          </video>

          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">
              COMPANY PROFILE
            </p>

            <h1 className="mt-5 text-[30px] font-bold leading-[1.35] tracking-tight sm:text-5xl lg:text-6xl">
              <span className="block">
                株式会社GAMI
              </span>
              <span className="block">
                について
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-sm leading-8 text-white/85 sm:text-base sm:leading-9">
              大阪を拠点に、お客様の事業を支える株式会社GAMI。
              小型商品の内職・検品・流通加工から保管・発送まで。必要な工程だけでも、まとめてでも。国内外の企業様の物流を支えます。
            </p>

            <div className="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
              <Link
                href="#company-info"
                className="flex min-h-[52px] flex-1 items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400"
              >
                会社情報を見る ↓
              </Link>

              <Link
                href="#contact"
                className="flex min-h-[52px] flex-1 items-center justify-center rounded-full border border-white/40 bg-black/20 px-6 py-3 text-center text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/10"
              >
                物流のご相談・お見積り
              </Link>
            </div>

            <p className="mt-8 text-xs font-medium tracking-[0.16em] text-white/60">
              OSAKA · FUKUOKA · KOBE
            </p>
          </div>
        </section>

        <MetricsBar />

        {/* LOGISTICS BASE */}
        <section className="border-b border-black/5 bg-white px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-5xl">
            <p className="text-[11px] font-bold tracking-[0.16em] text-amber-700">
              OUR LOGISTICS BASE
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
              大阪を拠点に、全国へ。
            </h2>

            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-600">
              株式会社GAMIは、大阪府守口市の自社倉庫を
              物流事業の中心拠点としています。
              保管・発送代行・検品・流通加工などを提供し、
              案件に応じて福岡・神戸の物流協力会社と連携します。
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <article className="rounded-2xl border border-amber-300 bg-amber-50 p-5">
                <p className="text-[10px] font-bold tracking-[0.14em] text-amber-800">
                  MAIN BASE / OWN WAREHOUSE
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  OSAKA
                </h3>

                <p className="mt-2 text-sm font-semibold">
                  GAMI OSAKA BASE
                </p>

                <p className="mt-3 text-xs leading-6 text-zinc-600">
                  大阪府守口市大日町1-8-18。
                  約100坪の自社倉庫を主軸に、
                  保管・検品・流通加工・発送業務を展開。
                </p>

                <Link
                  href="/warehouse"
                  className="mt-4 inline-flex min-h-[40px] items-center text-xs font-bold text-amber-800 underline underline-offset-4"
                >
                  大阪の物流拠点を見る →
                </Link>
              </article>

              <article className="rounded-2xl border border-black/10 bg-[#fbfaf7] p-5">
                <p className="text-[10px] font-bold tracking-[0.14em] text-zinc-500">
                  PARTNER NETWORK
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  FUKUOKA
                </h3>

                <p className="mt-2 text-sm font-semibold">
                  株式会社マックスエクスプレス
                </p>

                <p className="mt-3 text-xs leading-6 text-zinc-600">
                  福岡の物流協力会社。
                  案件規模や作業内容に応じて連携し、
                  柔軟な物流体制を構築します。
                </p>
              </article>

              <article className="rounded-2xl border border-black/10 bg-[#fbfaf7] p-5">
                <p className="text-[10px] font-bold tracking-[0.14em] text-zinc-500">
                  PARTNER NETWORK
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  KOBE
                </h3>

                <p className="mt-2 text-sm font-semibold">
                  株式会社エスグロー
                </p>

                <p className="mt-3 text-xs leading-6 text-zinc-600">
                  神戸の物流協力会社。
                  作業内容や配送条件に応じて連携し、
                  物流ネットワークを補完します。
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* COMPANY INFO */}
        <section id="company-info" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
          <p className="text-[11px] font-bold tracking-[0.12em] text-amber-700">
            COMPANY INFO
          </p>

          <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
            会社概要
          </h2>

          <dl className="mt-5 overflow-hidden rounded-2xl border border-black/10 bg-white">
            {companyInfo.map((row, index) => (
              <div
                key={row.label}
                className={`grid grid-cols-[82px_minmax(0,1fr)] gap-3 px-4 py-3 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-6 sm:px-6 sm:py-4 ${
                  index < companyInfo.length - 1
                    ? "border-b border-black/5"
                    : ""
                }`}
              >
                <dt className="text-xs font-semibold leading-6 text-zinc-500 sm:text-sm">
                  {row.label}
                </dt>

                <dd className="min-w-0 break-words text-sm leading-6 text-zinc-800 sm:leading-7">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>


        </section>

        {/* TEAM */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-[11px] font-bold tracking-[0.18em] text-amber-700">
              OUR TEAM
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-[1.45] tracking-tight sm:text-4xl">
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
                    淵上 和博 / Kazuhiro Fuchigami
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
                    小寺 まゆ / Mayu Kotera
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

        {/* PHILOSOPHY */}
        <section className="border-y border-black/5 bg-amber-50 px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-5xl sm:grid sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-8">
            <div>
              <p className="text-[11px] font-bold tracking-[0.12em] text-amber-700">
                PHILOSOPHY
              </p>

              <h2 className="mt-2 text-xl font-bold leading-7">
                〜上へ、前へ。〜
              </h2>
            </div>

            <div className="mt-3 text-sm leading-7 text-zinc-600 sm:mt-0">
              <p>
                小さな事業の最初の一歩から、
                取扱量が増えたときまで。
                困ったときに相談できる物流パートナーを目指します。
              </p>

              <p className="mt-2">
                すぐに答えが出ないご相談でも、まずご連絡。
                商品・数量・作業・納期を確認し、
                現場に合う方法を一緒に考えます。
              </p>

              <p className="mt-3 text-xs leading-6 text-zinc-500">
                ※土日祝の作業・出荷は事前相談により、
                対応内容や条件を個別に確認いたします。
              </p>
            </div>
          </div>
        </section>

        {/* LOGISTICS SERVICES */}
        <section id="logistics-services" className="bg-zinc-950 px-4 py-14 text-white sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400">OUR SERVICES</p>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-4xl">小さな商品に、強い物流。</h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-white/80">小ロットから小型商品の大量案件まで。スポット・継続案件、作業だけのご依頼、現在の物流会社との相見積もりも歓迎します。</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { href: "/naishoku", title: "内職・検品・流通加工", text: "袋詰め・封入・シール貼り・タグ付け・セット組み。発送を伴わない作業も歓迎。" },
                { href: "/logistics", title: "発送代行・EC物流・ギフト発送", text: "小型配送・60・80・100サイズを中心に、個別発送・一斉発送・定期便をサポート。" },
                { href: "/warehouse", title: "倉庫保管・在庫管理", text: "大阪の約100坪の自社倉庫。1坪からの保管相談、短期・継続保管。" },
                { href: "/international", title: "国際物流・日本国内物流拠点", text: "海外からまとめて輸入し、国内で保管・検品・加工・発送する物流体制をご提案。英語でのご相談も歓迎。" },
                { href: "/naishoku#photography", title: "商品写真撮影", text: "ECサイト掲載用の商品写真撮影。保管・加工・発送とあわせてご相談可能。" },
                { href: "#contact", title: "輸送手配・梱包資材", text: "物流に伴う国内輸送やダンボール資材の見積りにも対応。" },
              ].map(item => (
                <Link key={item.href} href={item.href} className="rounded-2xl border border-white/15 bg-white/5 p-5 transition hover:border-amber-400 sm:p-6">
                  <h3 className="text-lg font-bold text-amber-300">{item.title} →</h3>
                  <p className="mt-3 text-sm leading-7 text-white/75">{item.text}</p>
                </Link>
              ))}
            </div>
            <p className="mt-5 text-xs leading-6 text-white/60">輸出入・通関・許認可が必要な商品は、条件と役割分担を確認し、必要に応じて協力会社と連携します。365日発送の条件は案件ごとに取り決めます。</p>
          </div>
        </section>

        {/* CREDENTIALS */}
        <CredentialsSection />

        {/* CONTACT */}
        <section
          id="contact"
          className="scroll-mt-24 px-4 py-10 sm:px-6 sm:py-14"
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-[11px] font-bold tracking-[0.12em] text-amber-700">
              LOGISTICS CONTACT / REQUEST A QUOTE
            </p>

            <h2 className="mt-2 text-[23px] font-bold leading-[1.5] tracking-tight sm:text-4xl">
              <span className="inline-block">
                「これ頼める？」
              </span>
              <span className="inline-block">
                まずはご相談を。
              </span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-zinc-600">
              内職・検品・流通加工・ギフト梱包・セット組み・商品写真撮影・倉庫保管・発送代行・EC物流・国際物流など。
              作業だけのご依頼、小ロット、スポット、大量案件、継続案件も歓迎します。
              現在の物流会社との相見積もりや、開始時期・数量が未定のご相談もお気軽にお寄せください。
            </p>

            <div className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-4">
              <p className="text-sm font-bold leading-6">
                分かる範囲の記入で大丈夫です。
              </p>

              <ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-sm leading-6 text-zinc-600">
                <li>・商品・大きさ</li>
                <li>・保管量・発送数</li>
                <li>・作業・お困りごと</li>
                <li>・希望時期・納期</li>
                <li>・スポット／継続</li>
                <li>・現在の物流費（任意）</li>
              </ul>
            </div>

            <p className="mt-4 rounded-xl border border-black/10 bg-white p-4 text-xs leading-6 text-zinc-600">
              本フォームは法人・事業者様の物流業務のご相談・お見積り専用です。営業・勧誘を目的としたお問い合わせはご遠慮ください。
            </p>

            <div className="mt-5 min-w-0">
              <ContactForm />
            </div>


          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
