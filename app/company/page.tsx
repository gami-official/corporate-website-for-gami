import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CredentialsSection } from "@/components/credentials-section"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: { absolute: "会社概要・物流のご相談｜株式会社GAMI" },
  description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・EC物流・物流に伴う小ロット保管・国際物流を承ります。",
  alternates: { canonical: "https://www.gamigami.net/company",
  },
  openGraph: { type: "website", locale: "ja_JP", url: "https://www.gamigami.net/company", siteName: "株式会社GAMI", title: "会社概要・物流のご相談｜株式会社GAMI", description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・EC物流・物流に伴う小ロット保管・国際物流を承ります。", images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "株式会社GAMI｜大阪の物流・発送代行・倉庫保管" }] },
  twitter: { card: "summary_large_image", title: "会社概要・物流のご相談｜株式会社GAMI", description: "株式会社GAMIの会社概要・代表紹介・許認可・物流のお見積り。大阪府守口市の約100坪の自社倉庫を拠点に、内職・検品・流通加工・ギフト発送・EC物流・物流に伴う小ロット保管・国際物流を承ります。", images: ["/ogp.jpg"] },
}

const companyInfo = [
  { label: "会社名", value: "株式会社GAMI" },
  { label: "代表", value: "代表取締役社長 Kazuhiro Fuchigami" },
  { label: "設立", value: "2025年6月17日" },
  {
    label: "主要事業",
    value:
      "発送代行・EC物流・内職・検品・流通加工・ギフト梱包・物流に伴う保管・輸送手配・国際物流支援",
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
    label: "大阪本社アクセス",
    value: "大日駅から徒歩約5分。お車でのご来社も歓迎します。倉庫の目の前に駐車いただけます。",
  },
  {
    label: "福岡支社",
    value: "〒810-0071 福岡県福岡市中央区那の津3丁目6-5",
  },
]

const siteUrl = "https://www.gamigami.net"
const bookingUrl = "https://calendar.app.google/BVm74Xj9za6xe46VA"

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "株式会社GAMI",
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  description:
    "大阪府守口市の自社倉庫を主軸に、近隣および全国の提携物流ネットワークと連携。発送代行、流通加工、内職作業、物流に伴う保管に対応しています。",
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

        <section id="philosophy" className="scroll-mt-24 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-700">PHILOSOPHY</p>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-4xl">No.1ではなく、<br /><span className="text-amber-700">ONLY 1へ。</span></h2>
            <div className="mt-6 grid items-center gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
              <div className="flex justify-center rounded-xl border border-black/10 bg-white p-5"><img src="/images/logo.png" alt="株式会社GAMI" className="h-auto w-40" loading="lazy" /></div>
              <div className="space-y-3 text-sm leading-7 text-zinc-700 sm:text-base">
                <p>「〜上へ。前へ。〜」には、代表の名前と、上と前を示すGAMIのロゴに込めた想いがあります。</p>
                <p>現状に満足せず、常に未来進行形であり続ける。規模を競うのではなく、お客様にとってかけがえのない存在を目指します。</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["1円", "利益を大切に"],
                ["1分", "時間を大切に"],
                ["1件", "仕事を大切に"],
                ["1社", "お客様を大切に"],
              ].map(([value, label]) => (
                <div key={value} className="rounded-xl border border-black/10 p-4 text-center">
                  <p className="text-3xl font-bold text-amber-700">{value}</p>
                  <p className="mt-2 text-sm font-medium">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-2xl bg-zinc-950 p-6 text-white sm:p-9">
              <h3 className="text-xl font-bold leading-relaxed text-amber-300 sm:text-3xl">ビジネスを動かす倉庫。</h3>
              <p className="mt-4 max-w-3xl text-sm leading-8 text-white/90">倉庫を埋めることが、私たちの目的ではありません。商品が動き、販売が進み、お客様の事業が成長する。その流れを検品・流通加工・発送・在庫管理で支えます。保管のみをご希望の場合は、条件に合う別の倉庫をご紹介できる場合があります。</p>
              <p className="mt-5 text-lg font-bold leading-relaxed"><span className="block sm:inline-block">規模より、機動力。</span><span className="block text-amber-300 sm:ml-3 sm:inline-block">設備より、成果。</span></p>
              <p className="mt-3 text-sm leading-7 text-white/80">商品特性や物量に合わせて、人員・設備・作業工程を組み立てます。お客様の事業に必要な方法を選ぶことを大切にしています。</p>
            </div>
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
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl"><span className="block sm:inline-block">100坪は、</span><span className="block sm:inline-block">私たちの限界ではない。</span></h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-600">大阪府守口市の自社倉庫を起点に、近隣や全国の提携倉庫と連携します。案件の規模・作業内容・各拠点の受入状況に合わせ、必要な物流体制をご提案します。</p>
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
        <section id="team" className="scroll-mt-24 bg-[#fbfaf7] py-12 sm:py-16">
          <div id="executive-messages" className="mx-auto max-w-5xl scroll-mt-24 px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-700">EXECUTIVE MESSAGE</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">経営陣からのメッセージ</h2>
            <div className="mt-8 grid gap-6">
              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="grid items-center gap-5 bg-zinc-950 text-white p-5 sm:p-8 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
                  <div className="mx-auto flex w-full max-w-[240px] items-center justify-center overflow-hidden rounded-xl bg-[#fafaf9]">
                    <img src="/images/seo-team-kazuhiro.webp" alt="Kazuhiro Fuchigamiのドット絵イラスト" width={1024} height={1024} loading="lazy" decoding="async" className="h-auto max-h-[300px] w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-[#d4af65]">CEO MESSAGE</p>
                  <h3 className="mt-5 text-[clamp(2rem,6vw,3.5rem)] font-bold leading-tight">誰よりも早く。<br /><span className="text-[#d4af65]">誰よりも前へ。</span></h3>
                  <div className="mt-6 space-y-3 text-base leading-8">
                    <p>大きな会社より、大きな存在でありたい。</p>
                    <p>必要とされるなら、全国どこへでも。</p>
                    <p>小さな商品を扱う会社ですが、志まで小さくするつもりはありません。</p>
                  </div>
                  <p className="mt-6 text-xl font-bold text-[#d4af65]">No.1ではなく、ONLY 1へ。</p>
                  <div className="mt-6 text-right"><p className="text-xs text-zinc-300">株式会社GAMI　代表取締役社長</p><p className="mt-1 text-xl font-bold">Kazuhiro Fuchigami</p></div>
                  </div>
                </div>
                <details className="group p-5 sm:p-8">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden"><span><span className="block text-xs font-bold tracking-widest text-amber-700">FOUNDING STORY</span><span className="mt-2 block font-bold">人生を変えた、一本のインターホン。</span><span className="mt-1 block text-sm text-zinc-600">代表メッセージ・創業ストーリーを読む</span></span><span aria-hidden="true" className="text-2xl text-amber-700 group-open:hidden">＋</span><span aria-hidden="true" className="hidden text-2xl text-amber-700 group-open:inline">−</span></summary>
                  <div className="mt-6 space-y-4 border-t border-black/10 pt-6 text-sm leading-8 text-zinc-700 sm:text-base">
                    <h4 className="text-xl font-bold text-zinc-950">安定より、挑戦。肩書きより、実力。</h4>
                    <p>10代の頃から、30代で独立するという目標を持ち続けてきました。</p>
                    <p>大学では流通科学を学び、物流関連分野を専攻。卒業後、日本全国、知らない人はいないであろう某大手運送会社に新卒入社。</p>
                    <p>16年以上勤務し、そのうち約8年間は営業管理職として、物流業界の第一線で経験を積んできました。</p>
                    <p>そこで培った経験、知識、そして福岡で築き上げた人とのご縁は、今も私の大切な財産です。</p>
                    <p>しかし、私には常に一つの問いがありました。</p>
                    <p className="font-bold">会社の看板を外したとき、自分自身の実力はどこまで通用するのか。</p>
                    <p>誰も自分を知らない場所で、ゼロから勝負してみたい。</p>
                    <h4 className="border-t border-black/10 pt-6 text-xl font-bold text-zinc-950">人生を変えた、一本のインターホン。</h4>
                    <p>大阪を訪れた際、偶然見つけた一つの倉庫。場所は、大阪府守口市。</p>
                    <p>当時の私は守口市の読み方すら知らず、そんな市が存在することさえ知りませんでした。</p>
                    <p>知り合いは一人もいない。しかし、挑戦するには最高の環境でした。</p>
                    <p>大家さんのインターホンを鳴らし、直接交渉。返ってきた言葉は、</p>
                    <p className="text-2xl font-bold text-amber-700">「ええですよ〜！」</p>
                    <p>その一言をきっかけに、16年以上勤めた大企業からの脱サラを決意。</p>
                    <p>会社の看板も、肩書きも、安定した立場も手放し、縁もゆかりもない大阪の地で勝負することを選びました。</p>
                    <p>これが、株式会社GAMIの原点です。</p>
                    <h4 className="border-t border-black/10 pt-6 text-xl font-bold text-zinc-950">必要とされるなら、全国どこへでも。</h4>
                    <p>私が会社員時代から最も大切にしてきたのは、レスポンスの速さです。</p>
                    <p>お客様を待たせない。判断を先延ばしにしない。</p>
                    <p>メールや電話だけでは伝わらないことがあるなら、直接会いに行く。必要とされるなら、全国どこへでも足を運ぶ。</p>
                    <p>大手企業で培った経験と、小さな会社だからこそできる柔軟性を武器に、迅速に、そして大胆に行動する。</p>
                    <p className="font-bold">大きな会社より、大きな存在でありたい。</p>
                    <p>小さな商品を扱う会社ですが、志まで小さくするつもりはありません。</p>
                    <p className="text-xl font-bold text-amber-700">No.1ではなく、ONLY 1へ。</p>
                    <p>あの日、一本のインターホンから始まった挑戦は、今も続いています。</p>
                    <div className="rounded-xl bg-zinc-950 p-6 text-center text-white"><p className="text-xl font-bold text-[#d4af65]">〜上へ。前へ。〜</p><p>常に、未来進行形。</p></div>
                    <p className="text-right font-bold">株式会社GAMI　代表取締役社長　Kazuhiro Fuchigami</p>
                  </div>
                </details>
              </article>
              <article className="overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="grid items-center gap-5 bg-white p-5 sm:p-8 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
                  <div className="mx-auto flex w-full max-w-[240px] items-center justify-center overflow-hidden rounded-xl bg-[#fafaf9]">
                    <img src="/images/seo-team-mayu.webp" alt="Mayu Koteraのドット絵イラスト" width={1024} height={1536} loading="lazy" decoding="async" className="h-auto max-h-[300px] w-full object-contain" />
                  </div>
                  <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-amber-700">DIRECTOR MESSAGE</p>
                  <h3 className="mt-5 text-2xl font-bold leading-tight sm:text-4xl">どんな小さなご相談も、<br /><span className="text-amber-700">大切なご縁です。</span></h3>
                  <p className="mt-5 text-base leading-8">小ロットでも、急なご依頼でも、まだ内容が決まっていなくても構いません。</p>
                  <p className="mt-3 font-bold leading-8">お客様にとって、最も相談しやすい物流パートナーへ。</p>
                  <div className="mt-6 text-right"><p className="text-xs text-zinc-600">株式会社GAMI　専務取締役</p><p className="mt-1 text-xl font-bold">Mayu Kotera</p></div>
                  </div>
                </div>
                <details className="group border-t border-black/10 p-5 sm:p-8">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">Mayu Koteraのメッセージを読む<span aria-hidden="true" className="text-2xl text-amber-700 group-open:hidden">＋</span><span aria-hidden="true" className="hidden text-2xl text-amber-700 group-open:inline">−</span></summary>
                  <div className="mt-6 space-y-4 text-sm leading-8 text-zinc-700 sm:text-base">
                    <h4 className="text-xl font-bold text-zinc-950">まずは、一つのご相談から。</h4>
                    <p>「こんな小さな仕事でもお願いできるのかな？」<br />「急な依頼だけど、対応してもらえるかな？」<br />「今の物流コストは適正なのかな？」</p>
                    <p>そんな疑問やお悩みがございましたら、ぜひ一度、GAMIにご相談ください。</p>
                    <p>ご依頼内容が具体的に決まっていなくても構いません。</p>
                    <p>お客様のお話を丁寧にお伺いし、商品特性や物量、ご予算に合わせて、最適な物流方法を一緒に考えてまいります。</p>
                    <p>私たちが大切にしているのは、迅速なレスポンスと、きめ細やかな対応です。</p>
                    <p>小ロットの内職・検品・流通加工から、継続的な発送代行まで、一つひとつのご依頼に誠実に向き合います。</p>
                    <p>無理に契約をおすすめすることはありません。現在のお取引条件が適切であれば、そのまま継続されることをおすすめする場合もございます。</p>
                    <p className="font-bold">一つのご相談から、一つのお取引へ。そして、長いお付き合いへ。</p>
                    <p>お客様にとって、最も相談しやすい物流パートナーでありたいと考えております。</p>
                  </div>
                </details>
                <div className="grid gap-3 px-5 pb-6 sm:grid-cols-2 sm:px-8"><a href="#contact" className="rounded-full bg-amber-500 px-5 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400">無料相談・お見積り →</a><a href="/company?inquiry=diagnosis#contact" className="rounded-full border border-zinc-900 px-5 py-3 text-center text-sm font-bold">無料物流コスト・単価診断 →</a></div>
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
                {title: "迅速なレスポンス", text: "専務が一次窓口となり、代表と現場が連携して対応します。"},
                {title: "スピーディーなお見積り", text: "現在の単価や見積書をもとに、迅速に比較・検討します。"},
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

        <section className="bg-white py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="text-xs font-bold tracking-widest text-amber-700">GROW TOGETHER</p>
            <h2 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl"><span className="block"><span className="inline-block">1つの相談から、</span><span className="inline-block">1つの取引へ。</span></span><span className="block"><span className="inline-block">そして、</span><span className="inline-block">長いお付き合いへ。</span></span></h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-zinc-600">内職・検品・流通加工など、1項目の単価から無料で診断します。現在の条件が適切であれば、継続をおすすめします。無理に契約を勧めることはありません。</p>
            <p className="mt-5 text-xl font-bold text-amber-700"><span className="inline-block">私たちは、</span><span className="inline-block">比較されることを</span><span className="inline-block">恐れません。</span></p>
            <a href="/company?inquiry=diagnosis#contact" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">無料物流コスト・単価診断 →</a>
          </div>
        </section>

        <section className="bg-zinc-950 py-10 text-white sm:py-14">
          <div className="mx-auto grid max-w-5xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <img src="/images/gami-photo-base.webp" alt="物流保管の参考イメージ（生成画像）" width={1280} height={720} loading="lazy" className="h-auto w-full rounded-xl object-contain" />
            <div>
              <p className="text-xs font-bold tracking-widest text-amber-300">GAMI OSAKA BASE</p>
              <h2 className="mt-3 text-[clamp(1.35rem,5vw,1.875rem)] font-bold leading-relaxed"><span className="block">御社の物流部門へ。</span><span className="block text-amber-300">専属の物流チームを。</span></h2>
              <p className="mt-4 text-sm leading-7 text-white/90">倉庫を借りずに、ブランドの物流拠点を持つ。メーカーからの直接納品や、検品・梱包・発送まで、必要な体制をご提案します。</p>
              <p className="mt-3 text-sm leading-7 text-white/90">専属窓口・専用オペレーションも有料オプションとして対応可能です。業務範囲や体制は個別にご相談ください。</p>
              <a href="#contact" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-300">専属物流体制を相談する →</a>
            </div>
          </div>
        </section>

        <CredentialsSection />

        <section id="contact" className="scroll-mt-24 bg-[#fbfaf7] px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-bold tracking-widest text-amber-700">CONTACT / REQUEST A QUOTE</p>
            <h2 className="mt-3 text-[clamp(1.5rem,6vw,2.25rem)] font-bold leading-relaxed">
              <span className="block">物流のご相談・お見積り</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600">全国の企業様から、小ロット・スポット・作業のみのご相談も歓迎します。数量・予算・納期が未定でも、無料単価診断・相見積りだけでもお気軽にお問い合わせください。</p>
            <div id="online-consultation" className="mt-6 scroll-mt-24 rounded-2xl border border-amber-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="grid items-center gap-5 sm:grid-cols-[144px_minmax(0,1fr)]">
                <div className="flex items-center gap-4 sm:flex-col sm:text-center">
                  <img src="/images/seo-team-mayu.webp" alt="オンライン相談担当のMayu Kotera" width={1024} height={1536} loading="lazy" decoding="async" className="h-28 w-28 shrink-0 rounded-xl bg-[#fafaf9] object-contain sm:h-36 sm:w-36" />
                  <div>
                    <p className="text-xs font-bold text-amber-800">オンライン相談担当</p>
                    <p className="mt-1 text-xl font-bold text-zinc-950">Mayu Kotera</p>
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold tracking-widest text-amber-700">ONLINE CONSULTATION</p>
                  <h3 className="mt-2 text-[clamp(1.35rem,5vw,1.875rem)] font-bold leading-relaxed text-zinc-950">まずは、<span className="block text-amber-700">直接お話ししませんか？</span></h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-700">内職・検品・流通加工・発送代行など、どんな小さな案件も歓迎します。資料のご準備や正式なご依頼は必要ありません。</p>
                  <ul className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-zinc-800">
                    {["相談無料", "約30分", "Google Meet", "契約不要"].map((item) => (
                      <li key={item} className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-2">{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-5 flex min-h-[50px] w-full items-center justify-center rounded-full bg-amber-500 px-5 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700">空いている日時を選んで予約する ↗</a>
              <p className="mt-2 text-xs leading-6 text-zinc-600">Google カレンダーの予約ページからご希望の日時を選択し、ご予約ください。</p>
              <div className="mt-4 border-t border-zinc-200 pt-4">
                <p className="font-bold text-zinc-950">ご来社・倉庫見学も歓迎します。</p>
                <p className="mt-1 text-sm leading-7 text-zinc-700">大日駅から徒歩約5分。お車でお越しの際は、倉庫の目の前に駐車いただけます。</p>
                <a href="#contact-form" className="mt-1 inline-flex min-h-[44px] items-center text-sm font-bold text-amber-800 underline underline-offset-4">ご来社・メールでのご相談はこちら ↓</a>
              </div>
            </div>
            <div id="contact-form" className="mt-8 min-w-0 scroll-mt-24 border-t border-zinc-200 pt-6">
              <h3 className="text-xl font-bold text-zinc-950">お問い合わせフォーム</h3>
              <div className="mt-4"><ContactForm /></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
