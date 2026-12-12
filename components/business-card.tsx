
"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Check } from "lucide-react"
import { ScrollAnimate } from "@/components/scroll-animate"

interface BusinessCardProps {
  title: string
  subtitle: string
  description: string
  descriptionItems?: string[]
  href: string
  imageSrc: string
  accentColor?: "logistics" | "spa" | "antiques"
}

export function BusinessCard({
  title,
  subtitle,
  description,
  descriptionItems,
  href,
  imageSrc,
  accentColor = "logistics",
}: BusinessCardProps) {
  // 旧事業カードは表示しない
  if (accentColor !== "logistics") {
    return null
  }

  const items =
    descriptionItems && descriptionItems.length > 0
      ? descriptionItems
      : [description]

  return (
    <ScrollAnimate className="h-full">

      <Link
        href={href}
        className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-600"
      >

        <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:border-amber-400 hover:shadow-lg">

          {/* SERVICE IMAGE */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-100">

            <Image
              src={imageSrc || "/images/warehouse-working.jpg"}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
              unoptimized={imageSrc?.startsWith("/images/")}
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent"
            />

          </div>

          {/* SERVICE CONTENT */}
          <div className="flex flex-1 flex-col p-5 sm:p-6">

            <p className="text-[10px] font-bold uppercase leading-5 tracking-[0.18em] text-amber-700">
              {subtitle}
            </p>

            <h3 className="mt-3 break-words text-lg font-bold leading-7 tracking-tight text-zinc-950 sm:text-xl">
              {title}
            </h3>

            <ul className="mt-4 flex flex-1 flex-col gap-2.5">

              {items.map((item, index) => (
                <li
                  key={index}
                  className="flex min-w-0 items-start gap-2.5 text-sm leading-7 text-zinc-600"
                >

                  <Check
                    aria-hidden="true"
                    className="mt-1.5 h-4 w-4 shrink-0 text-amber-700"
                  />

                  <span className="min-w-0 break-words">
                    {item}
                  </span>

                </li>
              ))}

            </ul>

            {/* DETAIL LINK */}
            <div className="mt-6 border-t border-black/10 pt-4">

              <span className="flex min-h-[32px] items-center justify-between gap-3 text-sm font-bold text-amber-800">

                詳しく見る

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-950 text-amber-400 transition-colors group-hover:bg-amber-500 group-hover:text-zinc-950">

                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4"
                  />

                </span>

              </span>

            </div>

          </div>

        </article>

      </Link>

    </ScrollAnimate>
  )
}
