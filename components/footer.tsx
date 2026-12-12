
"use client"

import { usePathname } from "next/navigation"
import { useState } from "react"

const japaneseLinks = [
  { href: "/", label: "トップページ" },
  { href: "/logistics", label: "発送代行・EC物流" },
  { href: "/naishoku", label: "内職・検品・流通加工" },
  { href: "/danbo", label: "段ボール・梱包資材" },
  { href: "/#case-studies", label: "導入事例" },
  { href: "/company", label: "会社概要・許認可" },
  { href: "/international", label: "ENGLISH" },
]

const internationalLinks = [
  { href: "/international", label: "HOME" },
  { href: "/international#services", label: "SERVICES" },
  { href: "/international#why-gami", label: "WHY GAMI" },
  { href: "/international#faq", label: "FAQ" },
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

export function Footer() {
  const pathname = usePathname() || "/"
  const [logoError, setLogoError] = useState(false)

  const isInternational =
    pathname === "/international" ||
    pathname.startsWith("/international/")

  const links = isInternational
    ? internationalLinks
    : japaneseLinks

  const contactHref = isInternational
    ? "/international/contact"
    : "/company#contact"

  const hideContact =
    pathname === "/company" ||
    pathname === "/international/contact" ||
    pathname === "/international/thank-you"

  return (
    <footer
      lang={isInternational ? "en" : "ja"}
      className="relative border-t border-white/10 bg-[#0c0c0c] text-white"
    >
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-14">

        <div className="grid gap-8 md:grid-cols-[1fr_1fr_0.9fr]">

          {/* COMPANY */}
          <section className="min-w-0">

            <a
              href={isInternational ? "/international" : "/"}
              aria-label={
                isInternational
                  ? "GAMI Home"
                  : "株式会社GAMI トップページ"
              }
              className="inline-flex cursor-pointer items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              {!logoError && (
                <img
                  src="/images/logo.png"
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  onError={() => setLogoError(true)}
                  className="h-12 w-12 shrink-0 rounded-full bg-white object-cover"
                />
              )}

              <div>
                <p className="text-2xl font-black tracking-[0.18em]">
                  GAMI
                </p>

                <p className="mt-1 text-xs font-bold tracking-wide text-amber-400">
                  {isInternational
                    ? "UPWARD. FORWARD."
                    : "〜上へ。前へ。〜"}
                </p>
              </div>
            </a>

            <p className="mt-5 text-sm font-bold">
              {isInternational
                ? "GAMI Co., Ltd."
                : "株式会社GAMI"}
            </p>

            <address className="mt-3 text-xs not-italic leading-7 text-zinc-400 sm:text-sm">

              {isInternational ? (
                <>
                  1-8-18 Dainichi-cho,
                  <br />
                  Moriguchi, Osaka
                  <br />
                  570-0003, Japan
                </>
              ) : (
                <>
                  〒570-0003
                  <br />
                  大阪府守口市大日町1-8-18
                </>
              )}

            </address>

          </section>

          {/* SITE MENU */}
          <nav
            aria-label={
              isInternational
                ? "Footer navigation"
                : "フッターナビゲーション"
            }
            className="min-w-0"
          >
            <h2 className="text-xs font-bold tracking-[0.18em] text-amber-400">
              SITE MENU
            </h2>

            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1 md:grid-cols-1">

              {links.map((link) => (
                <li
                  key={link.href}
                  className="min-w-0"
                >
                  <a
                    href={link.href}
                    aria-current={
                      !link.href.includes("#") &&
                      pathname === link.href
                        ? "page"
                        : undefined
                    }
                    className="group flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-md px-2 py-2 text-xs leading-6 text-zinc-300 transition hover:bg-white/5 hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400 sm:text-sm"
                  >
                    <span className="min-w-0">
                      {link.label}
                    </span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-amber-400/70 transition group-hover:translate-x-0.5 group-hover:text-amber-400"
                    >
                      →
                    </span>
                  </a>

                </li>
              ))}

            </ul>
          </nav>

          {/* CONTACT */}
          <section className="min-w-0">

            <h2 className="text-xs font-bold tracking-[0.18em] text-amber-400">
              CONTACT
            </h2>

            <p className="mt-4 text-sm font-bold leading-7">

              {isInternational ? (
                <>
                  Your logistics partner
                  <br />
                  in Japan.
                </>
              ) : (
                <>
                  全国どこからでも
                  <br />
                  ご相談いただけます。
                </>
              )}

            </p>

            {!hideContact && (
              <a
                href={contactHref}
                className="mt-4 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-amber-500 px-4 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
              >
                {isInternational
                  ? "CONTACT US"
                  : "ご相談・お見積り"}

                <span aria-hidden="true">
                  →
                </span>
              </a>
            )}

            <p className="mt-4 text-xs leading-6 text-zinc-400">
              {isInternational
                ? "For logistics inquiries only. No unsolicited sales messages."
                : "物流業務のご相談専用です。営業・勧誘はご遠慮ください。"}
            </p>

          </section>

        </div>

        {/* RECRUITMENT */}
        {!isInternational && (
          <section
            id="recruit"
            className="mt-8 flex scroll-mt-24 flex-wrap items-center gap-4 border-t border-white/10 pt-5"
          >
            <h2 className="text-xs font-semibold text-zinc-400">
              採用情報
            </h2>

            {recruitmentLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-xs text-zinc-400 transition hover:text-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-400"
              >
                {link.label}

                <span aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}

          </section>
        )}

        {/* COPYRIGHT */}
        <div className="mt-6 flex flex-col gap-2 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[11px] text-zinc-500">
            © GAMI Co., Ltd. ALL RIGHTS RESERVED.
          </p>

          <p className="text-[10px] font-semibold tracking-widest text-amber-400/80">
            OSAKA / JAPAN
          </p>

        </div>

      </div>
    </footer>
  )
}
