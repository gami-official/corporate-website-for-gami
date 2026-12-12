
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { FileText, ArrowRight, Check } from "lucide-react"

interface EstimateCtaProps {
  variant?: "default" | "compact" | "inline"
  title?: string
  description?: string
  className?: string
}

const primaryButton =
  "inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 touch-manipulation"

export function EstimateCta({
  variant = "default",
  title,
  description,
  className = "",
}: EstimateCtaProps) {
  const pathname = usePathname()

  const isEnglish =
    pathname === "/international" ||
    pathname?.startsWith("/international/") === true

  const contactHref = isEnglish
    ? "/international/contact"
    : "/company#contact"

  const copy = isEnglish
    ? {
        label: "LOGISTICS INQUIRY / REQUEST A QUOTE",
        title: "Your Logistics Partner in Japan.",
        description:
          "From small-lot storage and one-time projects to large-scale fulfillment. Tell us what you need in Japan, even if your plans are not finalized.",
        button: "Request a Logistics Quote",
        note:
          "Comparative quotes and early-stage inquiries are welcome.",
        points: [
          "Small-lot & one-time projects",
          "Inspection & kitting only",
          "Gift packing & bulk shipping",
          "Japan warehousing & fulfillment",
        ],
      }
    : {
        label: "LOGISTICS INQUIRY / REQUEST A QUOTE",
        title: "「これ頼める？」まずはご相談を。",
        description:
          "内職・検品・流通加工・ギフト梱包・セット組み・商品写真撮影・倉庫保管・発送代行・国際物流。必要な作業を、必要な分だけ。詳細が決まっていなくても、お気軽にご相談ください。",
        button: "無料お見積り・物流のご相談",
        note:
          "現在の物流会社との相見積もりも歓迎します。",
        points: [
          "小ロット・スポット案件歓迎",
          "内職・検品・作業だけでも歓迎",
          "ギフト・小型商品の大量発送",
          "国内外の企業様の物流相談",
        ],
      }

  /* COMPACT VARIANT */
  if (variant === "compact") {
    return (
      <div
        lang={isEnglish ? "en" : "ja"}
        className={`flex flex-col items-center justify-center gap-3 sm:flex-row ${className}`}
      >
        <Link
          href={contactHref}
          className={`${primaryButton} w-full sm:w-auto`}
        >
          <FileText
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />

          {copy.button}

          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />
        </Link>

        <p className="text-center text-xs font-medium leading-6 text-zinc-600">
          {copy.note}
        </p>
      </div>
    )
  }

  /* INLINE VARIANT */
  if (variant === "inline") {
    return (
      <div
        lang={isEnglish ? "en" : "ja"}
        className={`flex flex-wrap items-center gap-3 ${className}`}
      >
        <Link
          href={contactHref}
          className={primaryButton}
        >
          <FileText
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />

          {isEnglish ? "Request a Quote" : "無料お見積り"}

          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />
        </Link>
      </div>
    )
  }

  /* DEFAULT VARIANT */
  return (
    <section
      lang={isEnglish ? "en" : "ja"}
      aria-label={
        isEnglish
          ? "Request a logistics quote"
          : "物流のお見積り・ご相談"
      }
      className={`relative isolate overflow-hidden bg-zinc-950 px-4 py-14 text-white sm:px-6 sm:py-20 ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent"
      />

      <div className="relative mx-auto max-w-4xl text-center">

        <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
          {copy.label}
        </p>

        <h2 className="mt-4 break-words text-[clamp(1.6rem,5vw,2.8rem)] font-bold leading-[1.45] tracking-tight">
          {title || copy.title}
        </h2>

        <p className="mx-auto mt-5 max-w-3xl break-words text-sm leading-8 text-zinc-300 sm:text-base">
          {description || copy.description}
        </p>

        {/* PROJECT TYPES */}
        <div className="mx-auto mt-7 grid max-w-2xl gap-3 sm:grid-cols-2">

          {copy.points.map((point) => (
            <div
              key={point}
              className="flex min-w-0 items-center gap-3 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left"
            >

              <Check
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-amber-400"
              />

              <span className="min-w-0 break-words text-xs font-semibold leading-6 text-zinc-100 sm:text-sm">
                {point}
              </span>

            </div>
          ))}

        </div>

        {/* GAMI METRICS */}
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 divide-x divide-white/15 border-y border-white/10 py-6">

          {(isEnglish
            ? [
                {
                  value: "330",
                  unit: "m²",
                  text: "Approx. Osaka Warehouse",
                },
                {
                  value: "3.3",
                  unit: "m²+",
                  text: "Small-lot Storage",
                },
                {
                  value: "365",
                  unit: "days",
                  text: "Dispatch Arrangements",
                },
              ]
            : [
                {
                  value: "100",
                  unit: "坪",
                  text: "大阪自社倉庫・約",
                },
                {
                  value: "1",
                  unit: "坪〜",
                  text: "小ロット保管",
                },
                {
                  value: "365",
                  unit: "日",
                  text: "土日祝も発送対応",
                },
              ]
          ).map((item) => (
            <div
              key={item.text}
              className="min-w-0 px-1 text-center sm:px-4"
            >

              <p className="whitespace-nowrap text-[clamp(1.5rem,5vw,3rem)] font-bold leading-none tracking-tight">

                {item.value}

                <span className="ml-1 text-[10px] font-bold text-amber-400 sm:text-lg">
                  {item.unit}
                </span>

              </p>

              <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-xs">
                {item.text}
              </p>

            </div>
          ))}

        </div>

        {/* CONTACT BUTTON */}
        <div className="mt-8">

          <Link
            href={contactHref}
            className={`${primaryButton} w-full sm:w-auto sm:px-10`}
          >

            <FileText
              aria-hidden="true"
              className="h-5 w-5 shrink-0"
            />

            {copy.button}

            <ArrowRight
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            />

          </Link>

          <p className="mt-4 text-xs font-semibold leading-6 text-amber-200 sm:text-sm">
            {copy.note}
          </p>

          <p className="mt-3 text-xs leading-6 text-zinc-400">
            {isEnglish
              ? "For logistics inquiries only. Unsolicited sales and promotional messages are not accepted."
              : "物流業務のご相談・お見積り専用です。営業・勧誘目的のお問い合わせはご遠慮ください。"}
          </p>

        </div>

      </div>
    </section>
  )
}
