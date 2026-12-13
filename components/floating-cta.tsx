"use client"

import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { ArrowRight, Mail, Phone } from "lucide-react"

const publicPages = new Set([
  "/", "/logistics", "/naishoku", "/gift", "/creator", "/danbo", "/warehouse",
  "/company", "/international",
])

export function FloatingCta() {
  const pathname = (usePathname() || "/").replace(/\/$/, "") || "/"
  const [contactVisible, setContactVisible] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [editing, setEditing] = useState(false)
  const isInternational = pathname === "/international"

  useEffect(() => {
    const contact = document.getElementById("contact")
    const footer = document.getElementById("footer-contact-heading")
    setContactVisible(false)
    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== "undefined") {
      const visible = new Map<Element, boolean>()
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visible.set(entry.target, entry.isIntersecting))
        setContactVisible(Array.from(visible.values()).some(Boolean))
      }, { rootMargin: "0px 0px 64px 0px" })
      if (contact) observer.observe(contact)
      const footerSection = footer?.closest("section")
      if (footerSection) observer.observe(footerSection)
    }

    const menu = document.getElementById("mobile-menu-button")
    const syncMenu = () => setMenuOpen(menu?.getAttribute("aria-expanded") === "true")
    syncMenu()
    const menuObserver = menu ? new MutationObserver(syncMenu) : undefined
    if (menu) menuObserver?.observe(menu, { attributes: true, attributeFilter: ["aria-expanded"] })

    const syncFocus = () => {
      const active = document.activeElement
      setEditing(Boolean(active?.matches("input, textarea, select, [contenteditable='true']")))
    }
    const onFocusOut = () => queueMicrotask(syncFocus)
    syncFocus()
    document.addEventListener("focusin", syncFocus)
    document.addEventListener("focusout", onFocusOut)
    return () => {
      observer?.disconnect()
      menuObserver?.disconnect()
      document.removeEventListener("focusin", syncFocus)
      document.removeEventListener("focusout", onFocusOut)
    }
  }, [pathname])

  if (!publicPages.has(pathname) || contactVisible || menuOpen || editing) return null

  const quoteHref = isInternational ? "/international/contact" : pathname === "/creator" ? "/company?inquiry=creator#contact" : "/company#contact"
  const secondaryHref = isInternational ? "mailto:info@gamigami.email" : "tel:0661159935"

  return (
    <aside
      data-gami-mobile-cta="true"
      aria-label={isInternational ? "Contact GAMI" : "GAMIへのご相談・お見積り"}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#101010] px-3 pt-1.5 text-white shadow-[0_-4px_20px_rgba(0,0,0,0.12)] md:hidden"
      style={{ paddingBottom: "calc(6px + env(safe-area-inset-bottom, 0px))" }}
    >
      <style>{`@media (max-width: 767px) { body:has([data-gami-mobile-cta]) { padding-bottom: calc(60px + env(safe-area-inset-bottom, 0px)); } }`}</style>
      <div className="mx-auto max-w-md">
        <div className="grid grid-cols-[1fr_1.65fr] gap-2">
          <a href={secondaryHref} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-white/30 px-2 text-xs font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300">
            {isInternational ? <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />}
            {isInternational ? "Email us" : "電話相談"}
          </a>
          <a href={quoteHref} className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-amber-400 px-2 text-xs font-bold text-black sm:text-sm hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            {isInternational ? "Free Quote" : "無料相談・お見積り"}
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </aside>
  )
}
