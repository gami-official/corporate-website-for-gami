"use client"

import { usePathname } from "next/navigation"
import { useState } from "react"

const serviceLinks = [
  { href: "/logistics", label: "発送代行・EC物流" },
  { href: "/naishoku", label: "内職・検品・流通加工" },
  { href: "/gift", label: "ギフト発送・セット組み" },
  { href: "/#spot", label: "小ロット・スポット案件" },
  { href: "/#warehouse", label: "物流に伴う保管・在庫管理" },
  { href: "/logistics#creator", label: "クリエイター・グッズ物流" },
  { href: "/danbo", label: "段ボール・梱包資材" },
]

const menuLinks = [
  { href: "/", label: "トップページ" },
  { href: "/#case-studies", label: "導入事例" },
  { href: "/#faq", label: "よくあるご質問" },
  { href: "/company", label: "会社概要・許認可" },
  { href: "/company?inquiry=diagnosis#contact", label: "無料物流コスト・単価診断" },
  { href: "/company#contact", label: "お問い合わせ" },
  { href: "/international", label: "ENGLISH" },
]

const internationalServiceLinks = [
  { href: "/international#services", label: "Japan Fulfillment" },
  { href: "/international#services", label: "Storage with Fulfillment" },
  { href: "/international#creator-fulfillment", label: "Creator Fulfillment" },
  { href: "/international#services", label: "Inspection & Packing" },
  { href: "/international#services", label: "Kitting & Assembly" },
  { href: "/international#services", label: "Domestic Shipping" },
  { href: "/international#services", label: "Import & Export Support" },
]

const internationalMenuLinks = [
  { href: "/international", label: "HOME" },
  { href: "/international#services", label: "SERVICES" },
  { href: "/international#why-gami", label: "WHY GAMI" },
  { href: "/international#faq", label: "FAQ" },
  { href: "/international/contact?inquiry=diagnosis", label: "FREE COST REVIEW" },
  { href: "/international/contact", label: "CONTACT US" },
  { href: "/", label: "日本語サイト" },
]

const recruitmentLinks = [
  {
    href: "https://jp.indeed.com/job/倉庫内作業スタッフ-94a8f6ed84c3f2c4",
    label: "Indeed",
  },
  {
    href: "https://en-gage.net/gamigami_saiyo/work_18707538/",
    label: "engage",
  },
]

const linkClass =
  "group flex min-h-[44px] min-w-0 items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium leading-5 text-zinc-300 transition hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 sm:text-sm"

const primaryButton =
  "flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-4 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"

const secondaryButton =
  "flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-white/25 px-5 py-3 text-center text-sm font-bold text-white transition hover:border-amber-400 hover:bg-white/5"

export function Footer() {
  const pathname = usePathname()
  const [logoError, setLogoError] = useState(false)

  const isInternational =
    pathname.startsWith("/international")

  const currentServiceLinks = isInternational
    ? internationalServiceLinks
    : serviceLinks

  const currentMenuLinks = isInternational
    ? internationalMenuLinks
    : menuLinks

  const contactHref = isInternational
    ? "/international/contact"
    : "/company#contact"

  const hideContact = pathname === "/company" || pathname === "/international/contact" || pathname === "/international/thank-you"

  return (
    <footer className="border-t border-white/10 bg-[#0c0c0c] text-white">

      <div className="mx-auto max-w-6xl px-4 pb-7 pt-7 sm:px-6 sm:pt-16">

        {/* CONTACT CTA */}
        {!hideContact && (
        <section
          aria-labelledby="footer-contact-heading"
          className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-zinc-950 p-4 sm:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className="relative grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-center">

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-amber-400">
                CONTACT GAMI
              </p>

              <h2
                id="footer-contact-heading"
                className="mt-3 text-[clamp(1.6rem,5vw,2.4rem)] font-bold leading-[1.45] tracking-tight"
              >
                {isInternational ? (
                  <>
                    Your logistics base
                    <br />
                    <span className="text-amber-400">
                      in Japan.
                    </span>
                  </>
                ) : (
                  <>
                    早く返す。
                    <br />
                    <span className="text-amber-400">
                      早く動く。
                    </span>
                  </>
                )}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-8 text-zinc-300">
                {isInternational
                  ? "Store your products in Japan and fulfill orders locally. GAMI supports warehousing, inspection, kitting, packing and domestic shipping for businesses entering the Japanese market."
                  : "小ロット・スポットから継続案件まで。お急ぎの案件も、条件が整えば最短当日から作業を開始します。"}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {(isInternational
                  ? [
                      "One-time projects",
                      "Ongoing fulfillment",
                      "Small-lot fulfillment",
                      "Bulk operations",
                    ]
                  : [
                      "スポット案件歓迎",
                      "小ロット歓迎",
                      "作業だけでもOK",
                      "無料単価診断",
                    ]
                ).map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-center text-[10px] font-semibold leading-5 text-amber-200 sm:text-xs"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6">

              <p className="text-base font-bold leading-7 sm:text-lg">
                {isInternational
                  ? "Request a logistics quotation"
                  : "物流のご相談・お見積り"}
              </p>

              <p className="mt-3 text-xs leading-7 text-zinc-400 sm:text-sm">
                {isInternational
                  ? "Please tell us about your products, estimated quantities and preferred schedule. Preliminary inquiries are welcome."
                  : "商品・数量・希望納期など、分かる範囲でお知らせください。詳細が未定の段階でもご相談いただけます。"}
              </p>

              <a
                href={contactHref}
                className={`${primaryButton} mt-5`}
              >
                {isInternational
                  ? "CONTACT US"
                  : "無料相談・お見積り"}
                <span aria-hidden="true">↗</span>
              </a>

              <a
                href={isInternational ? "/international/contact?inquiry=diagnosis" : "/company?inquiry=diagnosis#contact"}
                className={`${secondaryButton} mt-3`}
              >
                {isInternational ? "FREE COST REVIEW" : "無料物流コスト・単価診断"}
                <span aria-hidden="true">↗</span>
              </a>

              {!isInternational && (
                <a
                  href="/international"
                  className={`${secondaryButton} mt-3`}
                >
                  海外企業・輸出入物流のご相談
                  <span aria-hidden="true">↗</span>
                </a>
              )}

              <p className="mt-4 text-center text-[11px] leading-6 text-amber-300">
                {isInternational
                  ? "Free cost reviews from a single unit price. No obligation to switch."
                  : "現在の単価1項目から無料診断。契約の変更は不要です。"}
              </p>

              <p className="mt-4 border-t border-white/10 pt-4 text-[10px] leading-6 text-zinc-400">
                {isInternational
                  ? "This contact channel is for logistics service inquiries only. Sales solicitations are not accepted."
                  : "物流業務のご相談・お見積り専用です。営業・勧誘を目的としたお問い合わせはご遠慮ください。"}
              </p>

            </div>
          </div>
        </section>

        )}

        {/* FOOTER MAIN CONTENT */}
        <div className="mt-6 grid gap-6 border-t border-white/10 pt-6 lg:grid-cols-[0.95fr_1.4fr_0.8fr] lg:gap-8">

          {/* COMPANY INFORMATION */}
          <section className="min-w-0">

            <a
              href={isInternational ? "/international" : "/"}
              className="inline-flex max-w-full items-center gap-3"
              aria-label={
                isInternational
                  ? "GAMI International Home"
                  : "株式会社GAMI トップページ"
              }
            >
              <img
                src={
                  logoError
                    ? "/placeholder-logo.svg"
                    : "/images/logo.png"
                }
                alt="GAMI"
                width={48}
                height={48}
                onError={() => setLogoError(true)}
                className="h-14 w-auto max-w-[120px] shrink-0 bg-white p-1 object-contain sm:h-16 sm:max-w-[144px]"
              />

              <div className="min-w-0">
                <span className="block text-2xl font-black tracking-[0.18em] text-white">
                  GAMI
                </span>

                <span className="mt-1 block text-[9px] font-semibold tracking-wider text-zinc-400">
                  LOGISTICS &amp; FULFILLMENT
                </span>
              </div>
            </a>

            <h3 className="mt-5 text-sm font-bold">
              {isInternational
                ? "GAMI Co., Ltd."
                : "株式会社GAMI"}
            </h3>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              {isInternational
                ? "A logistics partner specializing in small products, offering inspection, value-added services, fulfillment and associated storage in Japan."
                : "ビジネスを動かす倉庫。大阪の自社倉庫と全国の提携ネットワークを活用し、発送代行・内職・検品・流通加工でお客様の成長を支えます。"}
            </p>

            <address className="mt-5 border-t border-white/10 pt-5 text-xs not-italic leading-7 text-zinc-400">

              <p className="font-bold tracking-wide text-amber-400">
                GAMI OSAKA BASE
              </p>

              {isInternational ? (
                <>
                  <p className="mt-2">
                    1-8-18 Dainichi-cho,
                    <br />
                    Moriguchi-shi, Osaka
                    <br />
                    570-0003, JAPAN
                  </p>
                </>
              ) : (
                <p className="mt-2">
                  〒570-0003
                  <br />
                  大阪府守口市大日町1-8-18
                </p>
              )}

              <dl className="mt-4 space-y-1 text-sm leading-6">
                <div className="flex flex-wrap items-center gap-x-3">
                  <dt className="w-10 shrink-0 font-semibold text-amber-400">TEL</dt>
                  <dd><a href="tel:+81661159935" className="inline-flex min-h-[44px] items-center text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">{isInternational ? "+81-6-6115-9935" : "06-6115-9935"}</a></dd>
                </div>
                <div className="flex flex-wrap items-center gap-x-3">
                  <dt className="w-10 shrink-0 font-semibold text-amber-400">FAX</dt>
                  <dd>{isInternational ? "+81-6-6115-9936" : "06-6115-9936"}</dd>
                </div>
                <div className="flex flex-wrap items-center gap-x-3">
                  <dt className="w-10 shrink-0 font-semibold text-amber-400">MAIL</dt>
                  <dd className="min-w-0"><a href="mailto:info@gamigami.email" className="inline-flex min-h-[44px] items-center break-all text-white underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400">info@gamigami.email</a></dd>
                </div>
              </dl>
            </address>

            <a
              href="/#warehouse"
              className="mt-3 inline-flex min-h-[44px] items-center text-xs font-semibold text-amber-400 underline underline-offset-4 transition hover:text-amber-300"
            >
              {isInternational
                ? "Osaka warehouse & access"
                : "大阪自社倉庫・アクセス"}
              <span className="ml-2" aria-hidden="true">→</span>
            </a>

          </section>

          {/* LOGISTICS SERVICES */}
          <nav
            aria-label={
              isInternational
                ? "Logistics services"
                : "物流サービス一覧"
            }
            className="min-w-0"
          >
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
              OUR SERVICES
            </h3>

            <p className="mt-2 text-base font-bold">
              {isInternational
                ? "Logistics services"
                : "物流サービス"}
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">

              {currentServiceLinks.map((link) => (
                <li
                  key={link.label}
                  className="min-w-0"
                >
                  <a
                    href={link.href}
                    className={linkClass}
                  >
                    <span className="min-w-0 break-words">
                      {link.label}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-amber-500 transition group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}

            </ul>
          </nav>

          {/* SITE NAVIGATION */}
          <nav
            aria-label={
              isInternational
                ? "Footer navigation"
                : "サイト案内"
            }
            className="min-w-0"
          >
            <h3 className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
              SITE MENU
            </h3>

            <p className="mt-2 text-base font-bold">
              {isInternational
                ? "Site navigation"
                : "サイト案内"}
            </p>

            <ul className="mt-4 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2 lg:grid-cols-1">

              {currentMenuLinks.map((link) => (
                <li
                  key={link.label}
                  className="min-w-0"
                >
                  <a
                    href={link.href}
                    className={linkClass}
                  >
                    <span className="min-w-0">
                      {link.label}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-amber-500"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}

            </ul>
          </nav>

        </div>

        {/* RECRUITMENT */}
        {!isInternational && (
          <section
            id="recruit"
            aria-labelledby="recruit-footer-heading"
            className="mt-8 scroll-mt-24 border-t border-white/10 pt-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h3
                  id="recruit-footer-heading"
                  className="text-xs font-bold tracking-wide text-zinc-300"
                >
                  RECRUIT / 採用情報
                </h3>

                <p className="mt-2 text-xs leading-6 text-zinc-500">
                  倉庫内作業スタッフの募集内容・ご応募は、各求人ページをご確認ください。
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {recruitmentLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-xs font-semibold text-zinc-400 transition hover:border-amber-500 hover:text-white"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>

            </div>
          </section>
        )}

        {/* COPYRIGHT */}
        <div className="mt-7 border-t border-white/10 pt-6">

          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">

            <p className="text-[11px] tracking-wide text-zinc-500">
              © GAMI Co., Ltd. ALL RIGHTS RESERVED.
            </p>

            <p className="text-[10px] font-semibold tracking-[0.14em] text-amber-500/80">
              OSAKA BASE / JAPAN
            </p>

          </div>

          <p className="mt-4 text-center text-[10px] leading-5 text-zinc-500 sm:text-left">
            {isInternational
              ? "GAMI — Your logistics partner in Japan."
              : "株式会社GAMI｜ビジネスを動かす倉庫。No.1ではなく、ONLY 1へ。"}
          </p>

        </div>

      </div>
    </footer>
  )
}
