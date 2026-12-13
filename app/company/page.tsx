import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CredentialsSection } from "@/components/credentials-section"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: { absolute: "会社概要・物流のご相談｜株式会社GAMI" },
  description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・EC物流・小ロット保管・国際物流を承ります。",
  alternates: { canonical: "https://www.gamigami.net/company",
  },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/company", siteName: "株式会社GAMI", title: "会社概要・物流のご相談｜株式会社GAMI", description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・EC物流・小ロット保管・国際物流を承ります。", images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "株式会社GAMI｜大阪の物流・発送代行・倉庫保管" }] },
  twitter: { card: "summary_large_image", title: "会社概要・物流のご相談｜株式会社GAMI", description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・EC物流・小ロット保管・国際物流を承ります。", images: ["/ogp.jpg"] },
}

const companyInfo = [
  { label: "会社名", value: "株式会社GAMI" },
  { label: "代表", value: "代表取締役社長 Kazuhiro Fuchigami" },
  { label: "設立", value: "2025年6月17日" },
  {
    label: "主要事業",
    value:
      "発送代行・EC物流・内職・検品・流通加工・ギフト梱包・倉庫保管・輸送手配・国際物流支援",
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

            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">
              <span className="block text-amber-400">〜上へ。前へ。〜</span>
              <span className="mt-3 block text-[0.65em]">常に、未来進行形。</span>
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/85 sm:text-base">株式会社GAMI</p>
          </div>
        </section>

        <section className="bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-700">PHILOSOPHY</p>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">上を目指し、前へ進む。</h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              「〜上へ。前へ。〜」には、代表・淵上の名前と、上と前を示すGAMIのロゴに込めた想いがあります。現状に満足せず、常に未来進行形であり続けることを大切にしています。
            </p>
            <p className="mt-4 text-lg font-bold leading-relaxed">早く返す。早く動く。最後までやり切る。</p>
          </div>
        </section>

        {/* COMPANY INFO */}
        <section id="company-info" className="scroll-mt-24 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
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
                  {row.label === "TEL" ? (
                    <a href="tel:0661159935" className="underline decoration-amber-600 underline-offset-4">{row.value}</a>
                  ) : row.label === "メール" ? (
                    <a href="mailto:info@gamigami.email" className="break-all underline decoration-amber-600 underline-offset-4">{row.value}</a>
                  ) : row.value}
                </dd>
              </div>
            ))}
          </dl>


        </section>

        <section id="network" className="scroll-mt-24 bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-700">OUR NETWORK</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">大阪を拠点に、全国へ。</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                {area: "OSAKA", name: "GAMI OSAKA BASE", note: "約100坪の自社倉庫"},
                {area: "FUKUOKA", name: "株式会社マックスエクスプレス", note: "物流協力会社"},
                {area: "KOBE", name: "株式会社エスグロー", note: "物流協力会社"},
              ].map(item => (
                <article key={item.area} className="rounded-xl border border-black/10 p-5">
                  <p className="text-xs font-bold tracking-widest text-amber-700">{item.area}</p>
                  <h3 className="mt-2 text-base font-bold leading-relaxed">{item.name}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{item.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* EXECUTIVE MESSAGES */}
        <section id="team" className="scroll-mt-24 py-10 sm:py-14">
          <div id="executive-messages" className="mx-auto max-w-5xl scroll-mt-24 px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-700">OUR TEAM</p>
            <p className="mt-2 text-sm font-bold text-zinc-600">役員紹介・メッセージ</p>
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

        <section className="bg-zinc-950 py-10 text-white sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-300">SPEED & FLEXIBILITY</p>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">早く返す。早く動く。</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">ご相談から現場まで、距離が近い。作業条件を速やかに確認し、見積りから作業開始まで柔軟に対応します。</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                {title: "迅速なレスポンス", text: "数量や仕様が未定でもご相談いただけます。"},
                {title: "スピーディーなお見積り", text: "相見積りや委託先の切り替え相談も歓迎。"},
                {title: "最短当日から作業開始", text: "商品の入荷状況・作業内容・受入体制によります。"},
              ].map(item => (
                <article key={item.title} className="rounded-xl border border-white/20 p-4">
                  <h3 className="font-bold text-amber-300">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/80">{item.text}</p>
                </article>
              ))}
            </div>
            <a href="#contact" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300">無料相談・お見積り →</a>
          </div>
        </section>

        <CredentialsSection />

        <section id="contact" className="scroll-mt-24 bg-[#fbfaf7] px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-amber-700">CONTACT / REQUEST A QUOTE</p>
            <h2 className="mt-3 text-[clamp(1.5rem,6vw,2.25rem)] font-bold leading-relaxed">
              <span className="block">物流のご相談・お見積り</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">全国の企業様から、小ロット・スポット・作業のみのご相談も歓迎します。数量・予算・納期が未定でも、相見積りだけでもお気軽にお問い合わせください。</p>
            <div className="mt-6 min-w-0"><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
