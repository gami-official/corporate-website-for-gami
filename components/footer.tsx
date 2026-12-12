
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const serviceLinks = [
  { href: "/naishoku", label: "内職・流通加工" },
  { href: "/naishoku", label: "商品検品・仕分け" },
  { href: "/naishoku", label: "セット組み・封入" },
  { href: "/logistics", label: "ギフト梱包・発送" },
  { href: "/logistics", label: "発送代行・EC物流" },
  { href: "/#services", label: "スポット・大量案件" },
  { href: "/warehouse", label: "保管・在庫管理" },
  { href: "/international", label: "輸出入・国際物流" },
  { href: "/company#contact", label: "商品写真撮影" },
  { href: "/company?inquiry=education#contact", label: "教材・印刷物の発送" },
  { href: "/company?inquiry=cardboard#contact", label: "ダンボール・梱包資材" },
  { href: "/company?inquiry=beauty#contact", label: "化粧品・美容商材" },
]

const menuLinks = [
  { href: "/", label: "トップページ" },
  { href: "/#services", label: "物流サービス" },
  { href: "/#case-studies", label: "導入事例" },
  { href: "/#warehouse", label: "大阪自社倉庫" },
  { href: "/company", label: "会社概要" },
  { href: "/company#contact", label: "お問い合わせ" },
  { href: "/international", label: "ENGLISH" },
]

const internationalServiceLinks = [
  { href: "/international#services", label: "Japan Fulfillment" },
  { href: "/international#services", label: "Warehousing & Inventory" },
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
  "group flex min-h-[44px] min-w-0 items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 text-xs font-medium leading-5 text-zinc-300 transition hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 sm:text-sm"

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

  return (
    <footer className="border-t border-white/10 bg-[#0c0c0c] text-white">

      <div className="mx-auto max-w-6xl px-4 pb-7 pt-10 sm:px-6 sm:pt-16">

        {/* CONTACT CTA */}
        <section
          aria-labelledby="footer-contact-heading"
          className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-zinc-950 p-5 sm:p-9"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className="relative grid gap-7 lg:grid-cols-[1.2fr_1fr] lg:items-center">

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
                    小さな商品に、
                    <br />
                    <span className="text-amber-400">
                      強い物流。
                    </span>
                  </>
                )}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-8 text-zinc-300">
                {isInternational
                  ? "Store your products in Japan and fulfill orders locally. GAMI supports warehousing, inspection, kitting, packing and domestic shipping for businesses entering the Japanese market."
                  : "内職・検品・流通加工・ギフト発送・セット組み・商品写真撮影・保管・発送代行。必要な工程だけでも、まとめてのご依頼でも、お気軽にご相談ください。"}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                {(isInternational
                  ? [
                      "One-time projects",
                      "Ongoing fulfillment",
                      "Small-lot storage",
                      "Bulk operations",
                    ]
                  : [
                      "スポット案件歓迎",
                      "継続案件歓迎",
                      "作業だけでもOK",
                      "大量案件も相談可能",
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

              <Link
                href={contactHref}
                className={`${primaryButton} mt-5`}
              >
                {isInternational
                  ? "CONTACT US"
                  : "物流のご相談・お見積りはこちら"}
                <span aria-hidden="true">↗</span>
              </Link>

              {!isInternational && (
                <Link
                  href="/international"
                  className={`${secondaryButton} mt-3`}
                >
                  海外企業・輸出入物流のご相談
                  <span aria-hidden="true">↗</span>
                </Link>
              )}

              <p className="mt-4 text-center text-[11px] leading-6 text-amber-300">
                {isInternational
                  ? "Existing logistics cost comparisons are welcome."
                  : "現在の物流会社との相見積もりも歓迎します。"}
              </p>

              <p className="mt-4 border-t border-white/10 pt-4 text-[10px] leading-6 text-zinc-400">
                {isInternational
                  ? "This contact channel is for logistics service inquiries only. Sales solicitations are not accepted."
                  : "物流業務のご相談・お見積り専用です。営業・勧誘を目的としたお問い合わせはご遠慮ください。"}
              </p>

            </div>
          </div>
        </section>

        {/* GAMI METRICS */}
        <section
          aria-label={
            isInternational
              ? "GAMI warehouse and fulfillment capabilities"
              : "GAMIの物流拠点と発送体制"
          }
          className="mt-8 rounded-2xl border border-white/10 bg-black px-2 py-7 sm:mt-10 sm:px-6 sm:py-10"
        >
          <div className="grid grid-cols-3 divide-x divide-white/15">

            <div className="px-1 text-center sm:px-5">
              <p className="whitespace-nowrap text-[clamp(1.8rem,6vw,3.5rem)] font-bold leading-none tracking-tight">
                100
                <span className="ml-1 text-[10px] font-bold text-amber-400 sm:text-base">
                  {isInternational ? "tsubo" : "坪"}
                </span>
              </p>

              <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-sm">
                {isInternational
                  ? "Osaka warehouse · approx."
                  : "大阪自社倉庫・約"}
              </p>
            </div>

            <div className="px-1 text-center sm:px-5">
              <p className="whitespace-nowrap text-[clamp(1.8rem,6vw,3.5rem)] font-bold leading-none tracking-tight">
                1
                <span className="ml-1 text-[10px] font-bold text-amber-400 sm:text-base">
                  {isInternational ? "tsubo+" : "坪〜"}
                </span>
              </p>

              <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-sm">
                {isInternational
                  ? "Small-lot storage"
                  : "小ロット保管"}
              </p>
            </div>

            <div className="px-1 text-center sm:px-5">
              <p className="whitespace-nowrap text-[clamp(1.8rem,6vw,3.5rem)] font-bold leading-none tracking-tight">
                365
                <span className="ml-1 text-[10px] font-bold text-amber-400 sm:text-base">
                  {isInternational ? "days" : "日"}
                </span>
              </p>

              <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-sm">
                {isInternational
                  ? "Fulfillment"
                  : "土日祝も発送対応"}
              </p>
            </div>

          </div>

          <p className="mt-5 text-center text-[10px] leading-5 text-zinc-500">
            {isInternational
              ? "Storage and fulfillment conditions are agreed upon in advance."
              : "保管・発送・作業条件は、ご依頼内容に応じて事前にご相談ください。"}
          </p>
        </section>

        {/* FOOTER MAIN CONTENT */}
        <div className="mt-10 grid gap-9 border-t border-white/10 pt-9 lg:grid-cols-[0.95fr_1.4fr_0.8fr] lg:gap-8">

          {/* COMPANY INFORMATION */}
          <section className="min-w-0">

            <Link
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
                className="h-12 w-12 shrink-0 rounded-full border border-white/15 bg-white object-cover"
              />

              <div className="min-w-0">
                <span className="block text-2xl font-black tracking-[0.18em] text-white">
                  GAMI
                </span>

                <span className="mt-1 block text-[9px] font-semibold tracking-wider text-zinc-400">
                  LOGISTICS &amp; FULFILLMENT
                </span>
              </div>
            </Link>

            <h3 className="mt-5 text-sm font-bold">
              {isInternational
                ? "GAMI Co., Ltd."
                : "株式会社GAMI"}
            </h3>

            <p className="mt-3 text-sm leading-7 text-zinc-400">
              {isInternational
                ? "A logistics partner specializing in small products, offering flexible warehousing, inspection, value-added services and fulfillment in Japan."
                : "大阪府守口市の自社倉庫を拠点とする、小型商品に特化した物流会社です。内職・検品・流通加工・商品撮影から、保管・発送まで柔軟に対応します。"}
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

            </address>

            <Link
              href="/#warehouse"
              className="mt-3 inline-flex min-h-[44px] items-center text-xs font-semibold text-amber-400 underline underline-offset-4 transition hover:text-amber-300"
            >
              {isInternational
                ? "Osaka warehouse & access"
                : "大阪自社倉庫・アクセス"}
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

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

            <ul className="mt-4 grid grid-cols-2 gap-2">

              {currentServiceLinks.map((link) => (
                <li
                  key={link.label}
                  className="min-w-0"
                >
                  <Link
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
                  </Link>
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

            <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">

              {currentMenuLinks.map((link) => (
                <li
                  key={link.href}
                  className="min-w-0"
                >
                  <Link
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
                  </Link>
                </li>
              ))}

            </ul>
          </nav>

        </div>

        {/* INTERNATIONAL LOGISTICS */}
        <section
          aria-labelledby="footer-international-heading"
          className="mt-9 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-7"
        >
          <div className="grid gap-5 md:grid-cols-[1.4fr_0.6fr] md:items-center">

            <div>
              <p className="text-[10px] font-bold tracking-[0.18em] text-amber-400">
                INTERNATIONAL LOGISTICS
              </p>

              <h3
                id="footer-international-heading"
                className="mt-3 text-lg font-bold leading-8 sm:text-xl"
              >
                {isInternational
                  ? "Import in bulk. Store in Japan. Ship locally."
                  : "海外から毎回発送するより、日本に物流拠点を。"}
              </h3>

              <p className="mt-3 text-xs leading-7 text-zinc-400 sm:text-sm">
                {isInternational
                  ? "GAMI can support your Japanese distribution operations, including local storage, inspection, packing, order fulfillment and agreed return handling."
                  : "海外から商品をまとめて輸入し、大阪の自社倉庫で保管。日本国内から発送することで、物流コストや配送時間の改善を目指します。海外企業の日本進出や、輸入販売事業者様の物流をサポートします。"}
              </p>

              <p className="mt-2 text-[10px] leading-5 text-zinc-500">
                {isInternational
                  ? "Import, export and special product handling are subject to applicable requirements and individual arrangements."
                  : "輸出入・通関・特殊商品の取り扱いは、関係法令や商品条件を確認し、協力会社と連携してご案内します。"}
              </p>
            </div>

            <Link
              href={
                isInternational
                  ? "/international/contact"
                  : "/international"
              }
              className={secondaryButton}
            >
              {isInternational
                ? "Discuss your project"
                : "国際物流サービスを見る"}
              <span aria-hidden="true">→</span>
            </Link>

          </div>
        </section>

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
              : "株式会社GAMI｜大阪の内職・検品・流通加工・小型商品発送代行・倉庫保管"}
          </p>

        </div>

      </div>
    </footer>
  )
}
