
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Suspense } from "react"
import { CheckCircle2 } from "lucide-react"
import { ConversionTracker } from "./conversion-tracker"

export const metadata: Metadata = {
  title: {
    absolute: "Thank You | GAMI Japan Fulfillment",
  },
  description:
    "Thank you for contacting GAMI. Our team will review your Japan logistics inquiry and get back to you.",
  robots: {
    index: false,
    follow: false,
  },
}

export default function InternationalThankYouPage() {
  return (
    <div
      lang="en"
      className="min-h-screen bg-[#f7f7f5] text-zinc-950"
    >

      {/* EXISTING CONVERSION TRACKING — DO NOT REMOVE */}
      <Suspense fallback={null}>
        <ConversionTracker />
      </Suspense>

      <Header />

      <main>

        {/* THANK YOU */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-amber-500/10 blur-3xl"
          />

          <div className="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-6 sm:py-24 lg:py-28">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-amber-400/40 bg-amber-400/10">

              <CheckCircle2
                aria-hidden="true"
                className="h-11 w-11 text-amber-400"
              />

            </div>

            <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              THANK YOU FOR CONTACTING GAMI
            </p>

            <h1 className="mt-5 text-[clamp(2rem,7vw,3.5rem)] font-bold leading-[1.2] tracking-tight">
              Your Inquiry Has
              <br />
              <span className="text-amber-400">
                Been Received.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-zinc-300 sm:text-base">
              Thank you for contacting GAMI Co., Ltd.
              Our team will review your logistics requirements
              and get back to you using the email address
              you provided.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-zinc-300">
              Whether you are planning a small launch,
              a one-time shipping campaign or ongoing
              fulfillment in Japan, we look forward
              to discussing your project.
            </p>

            <div className="mt-8">

              <Link
                href="/international"
                className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-amber-500 px-7 py-4 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 sm:w-auto"
              >
                Back to Japan Fulfillment →
              </Link>

            </div>

            <p className="mt-6 text-xs leading-6 text-zinc-400">
              Submission does not constitute acceptance
              of a project or confirmation of pricing,
              availability or delivery schedules.
            </p>

          </div>

        </section>

        {/* NEXT STEPS */}
        <section className="bg-white py-12 sm:py-20">

          <div className="mx-auto max-w-5xl px-4 sm:px-6">

            <div className="text-center">

              <p className="text-xs font-bold tracking-[0.18em] text-amber-700">
                WHAT HAPPENS NEXT
              </p>

              <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-4xl">
                Your Next Steps
              </h2>

            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">

              {[
                {
                  number: "01",
                  title: "Review Your Inquiry",
                  text: "Our team reviews your products, estimated quantities, timeline and requested logistics services.",
                },
                {
                  number: "02",
                  title: "Discuss Your Requirements",
                  text: "We contact you to clarify any additional details needed for your Japan logistics project.",
                },
                {
                  number: "03",
                  title: "Prepare Your Logistics Plan",
                  text: "Based on your requirements, we discuss a suitable operating plan, service scope and quotation.",
                },
              ].map((item) => (

                <article
                  key={item.number}
                  className="rounded-2xl border border-black/10 bg-[#fafaf9] p-6"
                >

                  <p className="text-xs font-bold tracking-widest text-amber-700">
                    STEP {item.number}
                  </p>

                  <h3 className="mt-4 text-lg font-bold leading-7">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.text}
                  </p>

                </article>

              ))}

            </div>

          </div>

        </section>

        {/* GAMI JAPAN LOGISTICS */}
        <section className="border-t border-black/10 bg-[#f7f7f5] py-12 sm:py-20">

          <div className="mx-auto max-w-5xl px-4 sm:px-6">

            <div className="rounded-3xl bg-zinc-950 px-6 py-10 text-center text-white sm:px-10 sm:py-14">

              <p className="text-xs font-bold tracking-[0.18em] text-amber-400">
                GAMI OSAKA BASE
              </p>

              <h2 className="mt-4 text-2xl font-bold leading-tight sm:text-4xl">
                Store in Japan.
                <br />
                <span className="text-amber-400">
                  Ship Locally.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-300">
                Your logistics partner in Japan.
                Warehousing, inspection, kitting,
                gift fulfillment, product photography,
                ecommerce fulfillment and nationwide
                domestic shipping.
              </p>

              <div className="mt-8 grid grid-cols-3 divide-x divide-white/15">

                {[
                  {
                    value: "330",
                    unit: "m²",
                    text: "Approx. Osaka Warehouse",
                  },
                  {
                    value: "3.3",
                    unit: "m²",
                    text: "Small-lot Storage From",
                  },
                  {
                    value: "365",
                    unit: "days",
                    text: "Dispatch Arrangements",
                  },
                ].map((item) => (

                  <div
                    key={item.text}
                    className="min-w-0 px-1 text-center sm:px-4"
                  >

                    <p className="whitespace-nowrap text-[clamp(1.5rem,5vw,3rem)] font-bold leading-none">

                      {item.value}

                      <span className="ml-1 text-[10px] text-amber-400 sm:text-base">
                        {item.unit}
                      </span>

                    </p>

                    <p className="mt-3 text-[10px] leading-5 text-zinc-400 sm:text-xs">
                      {item.text}
                    </p>

                  </div>

                ))}

              </div>

              <div className="mt-8 border-t border-white/10 pt-7">

                <p className="text-sm font-bold">
                  GAMI Co., Ltd.
                </p>

                <address className="mt-3 text-xs not-italic leading-6 text-zinc-400 sm:text-sm">
                  1-8-18 Dainichicho, Moriguchi,
                  <br />
                  Osaka 570-0003, Japan
                </address>

              </div>

            </div>

          </div>

        </section>

      </main>

      <Footer />

    </div>
  )
}
