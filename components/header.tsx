
"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X, ArrowUpRight } from "lucide-react"

const japaneseNavLinks = [
  { href: "/", label: "トップ" },
  { href: "/logistics", label: "発送代行・EC物流" },
  { href: "/naishoku", label: "内職・検品" },
  { href: "/#case-studies", label: "導入事例" },
  { href: "/company", label: "会社概要" },
]

const internationalNavLinks = [
  { href: "/international", label: "HOME" },
  { href: "/international#services", label: "SERVICES" },
  { href: "/international#why-gami", label: "WHY GAMI" },
  { href: "/international#faq", label: "FAQ" },
]

export function Header() {
  const pathname = usePathname() || "/"
  const [isOpen, setIsOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)

  const isInternational =
    pathname === "/international" ||
    pathname.startsWith("/international/")

  const navLinks = isInternational
    ? internationalNavLinks
    : japaneseNavLinks

  const contactHref = isInternational
    ? "/international/contact"
    : "/company#contact"

  const languageHref = isInternational
    ? "/"
    : "/international"

  const contactLabel = isInternational
    ? "CONTACT US"
    : "ご相談・お見積り"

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
    if (href.includes("#")) return false

    if (href === "/" || href === "/international") {
      return pathname === href
    }

    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 shadow-sm backdrop-blur-xl">

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-6">

        {/* LOGO */}
        <a
          href={isInternational ? "/international" : "/"}
          onClick={closeMenu}
          className="flex min-w-0 items-center gap-2 sm:gap-3"
          aria-label={
            isInternational
              ? "GAMI Home"
              : "株式会社GAMI トップページ"
          }
        >
          {!logoError && (
            <img
              src="/images/logo.png"
              alt=""
              width={44}
              height={44}
              onError={() => setLogoError(true)}
              className="h-10 w-10 shrink-0 rounded-full border border-black/10 object-cover sm:h-11 sm:w-11"
            />
          )}

          <div className="min-w-0">
            <span className="block text-lg font-black leading-tight tracking-[0.18em] text-zinc-950 sm:text-xl">
              GAMI
            </span>

            <span className="mt-1 block whitespace-nowrap text-[9px] font-bold tracking-wide text-zinc-600 sm:text-[11px]">
              {isInternational
                ? "JAPAN FULFILLMENT"
                : "〜上へ。前へ。〜"}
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
          className="hidden items-center gap-5 xl:flex"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href)

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-2 text-[13px] font-bold transition ${
                  active
                    ? "border-amber-500 text-zinc-950"
                    : "border-transparent text-zinc-600 hover:border-amber-400 hover:text-zinc-950"
                }`}
              >
                {link.label}
              </a>
            )
          })}

          <a
            href={languageHref}
            className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap rounded-full border border-black/15 px-4 py-2 text-[11px] font-bold text-zinc-700 transition hover:border-amber-500 hover:bg-amber-50"
          >
            {isInternational ? "日本語" : "ENGLISH"}
          </a>

          <a
            href={contactHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-amber-500 px-5 py-3 text-xs font-bold text-zinc-950 transition hover:bg-amber-400"
          >
            {contactLabel}

            <ArrowUpRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />
          </a>
        </nav>

        {/* MOBILE HEADER */}
        <div className="flex shrink-0 items-center gap-2 xl:hidden">

          <a
            href={contactHref}
            onClick={closeMenu}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 whitespace-nowrap rounded-full bg-amber-500 px-3 py-2 text-[11px] font-bold text-zinc-950 transition hover:bg-amber-400 sm:px-5 sm:text-sm"
          >
            {isInternational ? "CONTACT" : "お見積り"}

            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0"
            />
          </a>

          <button
            id="mobile-menu-button"
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls={isOpen ? "mobile-navigation" : undefined}
            aria-label={
              isInternational
                ? isOpen
                  ? "Close menu"
                  : "Open menu"
                : isOpen
                  ? "メニューを閉じる"
                  : "メニューを開く"
            }
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white text-zinc-950 transition hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            {isOpen ? (
              <X
                aria-hidden="true"
                className="h-5 w-5"
              />
            ) : (
              <Menu
                aria-hidden="true"
                className="h-5 w-5"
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
          className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-76px)] overflow-y-auto overscroll-contain border-t border-black/10 bg-white px-4 py-4 shadow-xl xl:hidden"
        >
          <div className="mx-auto max-w-2xl">

            <ul className="divide-y divide-black/10">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={
                      isActive(link.href)
                        ? "page"
                        : undefined
                    }
                    className={`flex min-h-[52px] items-center justify-between gap-3 px-3 py-4 text-sm font-bold transition hover:bg-amber-50 ${
                      isActive(link.href)
                        ? "text-amber-800"
                        : "text-zinc-900"
                    }`}
                  >
                    <span>{link.label}</span>

                    <span
                      aria-hidden="true"
                      className="shrink-0 text-amber-700"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={languageHref}
              onClick={closeMenu}
              className="mt-4 flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-black/15 px-5 py-3 text-xs font-bold tracking-wide text-zinc-700 hover:border-amber-500"
            >
              {isInternational ? "日本語サイト" : "ENGLISH"}

              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4"
              />
            </a>

          </div>
        </nav>
      )}

    </header>
  )
}
