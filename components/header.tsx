"use client"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"
const bookingUrl = "https://calendar.app.google/BVm74Xj9za6xe46VA"

const japaneseNavLinks = [
  { href: "/", label: "トップ" },
  { href: "/logistics", label: "発送・EC物流" },
  { href: "/naishoku", label: "内職・検品" },
  { href: "/reverse-logistics", label: "返品・回収物流" },
  { href: "/collect-logistics", label: "着払い物流" },
  { href: "/gift", label: "ギフト発送" },
  { href: "/creator", label: "グッズ物流" },
  { href: "/danbo", label: "梱包資材" },
  { href: "/company?inquiry=diagnosis#contact", label: "無料単価診断" },
  { href: "/company", label: "会社概要" },
]
const internationalNavLinks = [
  { href: "/international", label: "HOME" },
  { href: "/international#services", label: "SERVICES" },
  { href: "/international#why-gami", label: "WHY GAMI" },
  { href: "/international/contact?inquiry=diagnosis", label: "FREE COST REVIEW" },
  { href: "/international#faq", label: "FAQ" },
]
export function Header() {
  const pathname = usePathname() || "/"
  const [isOpen, setIsOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)
  const isInternational = pathname.startsWith("/international")
  const navLinks = isInternational
    ? internationalNavLinks
    : japaneseNavLinks
  const contactHref = isInternational
    ? "/international/contact"
    : pathname === "/reverse-logistics" ? "/company?inquiry=reverse-logistics#contact-form"
    : pathname === "/collect-logistics" ? "/company?inquiry=collect-logistics#contact-form"
    : pathname === "/creator" ? "/company?inquiry=creator#contact" : "/company#contact"
  const contactLabel = isInternational
    ? "CONTACT US"
    : "ご相談・お見積り"
  const logoSubtitle = isInternational
    ? "JAPAN FULFILLMENT & 3PL"
    : "LOGISTICS & FULFILLMENT"
  useEffect(() => {
    setIsOpen(false)
  }, [pathname])
  useEffect(() => {
    if (!isOpen) return
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false)
        document.getElementById("mobile-menu-button")?.focus()
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => {
      window.removeEventListener("keydown", handleEscape)
    }
  }, [isOpen])
  function closeMenu() {
    setIsOpen(false)
  }
  function isActive(href: string) {
    if (href.includes("#") || href.includes("?")) return false
    if (href === "/") return pathname === "/"
    if (href === "/international") {
      return pathname === "/international"
    }
    return pathname === href || pathname.startsWith(`${href}/`)
  }
  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 shadow-sm backdrop-blur-xl">
      {/* MAIN HEADER */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3">
        {/* LOGO */}
        <a
          href={isInternational ? "/international" : "/"}
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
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
            alt="株式会社GAMI"
            width={44}
            height={44}
            onError={() => setLogoError(true)}
            className="h-10 w-auto max-w-[44px] shrink-0 object-contain min-[380px]:max-w-[60px] sm:h-12 sm:max-w-[100px]"
          />
          <div className="min-w-0">
            <span className="block text-base font-black leading-tight tracking-[0.12em] text-zinc-950 sm:text-xl">
              GAMI
            </span>
            <span className="mt-1 hidden whitespace-nowrap text-[9px] font-bold tracking-[0.08em] text-zinc-500 sm:block">
              {logoSubtitle}
            </span>
            <span className="mt-1 hidden whitespace-nowrap text-[8px] font-bold tracking-wide text-zinc-500 min-[380px]:block sm:hidden">
              {isInternational
                ? "JAPAN FULFILLMENT"
                : "LOGISTICS"}
            </span>
          </div>
        </a>
        {/* DESKTOP NAVIGATION */}
        <nav
          aria-label={
            isInternational
              ? "Main navigation"
              : "メインナビゲーション"
          }
          className="hidden flex-wrap justify-end items-center gap-x-2 gap-y-1 xl:flex 2xl:gap-x-3"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href)
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-2 text-[13px] font-semibold transition ${
                  active
                    ? "border-amber-500 text-zinc-950"
                    : "border-transparent text-zinc-600 hover:border-amber-300 hover:text-zinc-950"
                }`}
              >
                {link.label}
              </a>
            )
          })}
          <a
            href={isInternational ? "/" : "/international"}
            className="inline-flex min-h-[36px] items-center justify-center whitespace-nowrap rounded-full border border-black/15 px-3 py-2 text-[11px] font-bold tracking-wide text-zinc-700 transition hover:border-amber-500 hover:bg-amber-50"
            aria-label={
              isInternational
                ? "Japanese website"
                : "英語サイト"
            }
          >
            {isInternational ? "日本語" : "EN"}
          </a>
          {!isInternational && (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full border border-zinc-900 bg-zinc-900 px-3 py-2 text-xs font-bold text-white transition hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
            >
              オンライン相談予約
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <a
            href={contactHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-amber-500 px-5 py-3 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
          >
            {contactLabel}
            <ArrowUpRight
              className="h-4 w-4"
              aria-hidden="true"
            />
          </a>
        </nav>
        {/* MOBILE HEADER ACTIONS */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 xl:hidden">
          {!isInternational && (
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              aria-label="無料オンライン相談を予約する（別のタブで開きます）"
              className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap rounded-full bg-zinc-900 px-2.5 py-2 text-[11px] font-bold text-white transition hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:px-4 sm:text-sm"
            >
              <span className="sm:hidden">相談予約</span>
              <span className="hidden sm:inline">オンライン相談予約</span>
            </a>
          )}
          <a
            href={contactHref}
            onClick={closeMenu}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 whitespace-nowrap rounded-full bg-amber-500 px-2.5 py-2 text-[11px] font-bold text-zinc-950 transition hover:bg-amber-400 sm:px-5 sm:text-sm"
          >
            {isInternational ? "CONTACT" : "お見積り"}
            <ArrowUpRight
              className="h-3.5 w-3.5"
              aria-hidden="true"
            />
          </a>
          <button
            id="mobile-menu-button"
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={
              isInternational
                ? isOpen
                  ? "Close menu"
                  : "Open menu"
                : isOpen
                  ? "メニューを閉じる"
                  : "メニューを開く"
            }
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-900 transition hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            {isOpen ? (
              <X
                className="h-5 w-5"
                aria-hidden="true"
              />
            ) : (
              <Menu
                className="h-5 w-5"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      </div>
      {/* MOBILE NAVIGATION */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label={
            isInternational
              ? "Mobile navigation"
              : "モバイルナビゲーション"
          }
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-60px)] sm:max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain border-t border-black/10 bg-[#f7f7f5] px-4 py-5 shadow-xl xl:hidden"
        >
          <div className="mx-auto max-w-6xl">
            {/* MOBILE BRAND MESSAGE */}
            <div className="rounded-2xl bg-zinc-950 p-5 text-white">
              <p className="text-[10px] font-bold tracking-[0.18em] text-amber-400">
                GAMI LOGISTICS
              </p>
              <p className="mt-3 text-lg font-bold leading-relaxed">
                {isInternational
                  ? "Your logistics base in Japan."
                  : "早く返す。早く動く。"}
              </p>
              <p className="mt-2 text-xs leading-6 text-white/70">
                {isInternational
                  ? "Warehousing, inspection, packing and domestic fulfillment."
                  : "発送代行・EC物流・内職・検品。小ロット・スポット歓迎。"}
              </p>
              <div className="mt-5 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-white">
                    100
                    <span className="ml-1 text-[10px] text-amber-400">
                      {isInternational ? "tsubo" : "坪"}
                    </span>
                  </p>
                  <p className="mt-1 text-[10px] text-white/65">
                    {isInternational
                      ? "Osaka warehouse"
                      : "大阪自社倉庫・約"}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-white">
                    1
                    <span className="ml-1 text-[10px] text-amber-400">
                      {isInternational ? "tsubo+" : "坪〜"}
                    </span>
                  </p>
                  <p className="mt-1 text-[10px] text-white/65">
                    {isInternational
                      ? "Fulfillment storage"
                      : "物流に伴う保管"}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-white">
                    365
                    <span className="ml-1 text-[10px] text-amber-400">
                      {isInternational ? "days" : "日"}
                    </span>
                  </p>
                  <p className="mt-1 text-[10px] text-white/65">
                    {isInternational
                      ? "Fulfillment"
                      : "土日祝も発送"}
                  </p>
                </div>
              </div>
            </div>
            {/* MOBILE ONLINE CONSULTATION */}
            {!isInternational && (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-zinc-900 px-5 py-4 text-sm font-bold text-white transition hover:bg-zinc-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
              >
                小寺にオンライン相談を予約する
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
            {/* MOBILE CONTACT */}
            <a
              href={contactHref}
              onClick={closeMenu}
              className="mt-4 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-amber-500 px-5 py-4 text-sm font-bold text-zinc-950 transition hover:bg-amber-400"
            >
              {contactLabel}
              <ArrowUpRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>
            <p className="mt-3 text-center text-[11px] leading-6 text-zinc-500">
              {isInternational
                ? "One-time projects and ongoing fulfillment are welcome."
                : "小ロット・スポット歓迎。単価1項目から無料診断します。"}
            </p>
            {/* MOBILE MENU LINKS */}
            <ul className="mt-5 space-y-2">
              {navLinks.map((link) => {
                const active = isActive(link.href)
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={
                        active ? "page" : undefined
                      }
                      className={`flex min-h-[50px] items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition ${
                        active
                          ? "border-amber-300 bg-amber-50 text-zinc-950"
                          : "border-black/10 bg-white text-zinc-700 hover:border-amber-300"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-amber-700"
                      >
                        →
                      </span>
                    </a>
                  </li>
                )
              })}
            </ul>
            {/* ADDITIONAL LOGISTICS SERVICES */}
            {!isInternational && (
              <div className="mt-5 rounded-2xl border border-black/10 bg-white p-4">
                <p className="text-[10px] font-bold tracking-[0.15em] text-amber-700">
                  OUR SERVICES
                </p>
                <p className="mt-2 text-sm font-bold text-zinc-900">
                  必要な工程だけでもご依頼いただけます。
                </p>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {[
                    {
                      href: "/naishoku",
                      label: "袋詰め・封入",
                    },
                    {
                      href: "/naishoku",
                      label: "シール・タグ貼り",
                    },
                    {
                      href: "/naishoku",
                      label: "セット組み",
                    },
                    {
                      href: "/gift",
                      label: "ギフト発送",
                    },
                    {
                      href: "/company?inquiry=spot#contact",
                      label: "急ぎの案件を相談",
                    },
                    {
                      href: "/#spot",
                      label: "スポット物流",
                    },
                    {
                      href: "/logistics",
                      label: "大量発送",
                    },
                    {
                      href: "/danbo",
                      label: "段ボール見積り",
                    },
                    {
                      href: "/creator",
                      label: "クリエイター物流",
                    },
                    {
                      href: "/#case-studies",
                      label: "導入事例",
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={closeMenu}
                      className="flex min-h-[44px] items-center justify-center rounded-lg border border-black/10 bg-[#fafaf9] px-2 py-2 text-center text-[11px] font-semibold leading-5 text-zinc-700 transition hover:border-amber-400 hover:bg-amber-50"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
            {/* LANGUAGE SWITCH */}
            <a
              href={isInternational ? "/" : "/international"}
              onClick={closeMenu}
              className="mt-5 flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-black/10 bg-white px-4 py-3 text-xs font-bold tracking-wide text-zinc-700 transition hover:border-amber-400"
            >
              {isInternational
                ? "日本語サイト / JAPANESE"
                : "ENGLISH / JAPAN FULFILLMENT"}
              <ArrowUpRight
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>
            {/* WAREHOUSE ACCESS */}
            {!isInternational && (
              <a
                href="/#warehouse"
                onClick={closeMenu}
                className="mt-4 inline-flex min-h-[44px] items-center text-xs font-bold text-amber-800 underline underline-offset-4"
              >
                大阪自社倉庫・アクセスを見る →
              </a>
            )}
            {/* BUSINESS INQUIRIES ONLY */}
            <div className="mt-4 border-t border-black/10 pt-4">
              <p className="text-center text-[10px] leading-6 text-zinc-500">
                {isInternational
                  ? "For logistics and fulfillment inquiries only. Sales solicitations are not accepted."
                  : "物流業務のご相談・お見積り専用です。営業・勧誘を目的としたお問い合わせはご遠慮ください。"}
              </p>
              <p className="mt-3 text-center text-[10px] tracking-wider text-zinc-400">
                GAMI Co., Ltd.
              </p>
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
