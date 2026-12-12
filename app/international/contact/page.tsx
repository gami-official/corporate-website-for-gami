"use client"

import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

const inputClass =
  "w-full min-w-0 rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-base text-zinc-950 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"

const services = [
  "Warehousing & Inventory Storage",
  "E-commerce Fulfillment & Domestic Shipping",
  "One-Time / Bulk Shipping Project",
  "PR Kits & Media Distribution",
  "Inspection, Labeling & Kitting",
  "Japan Market Entry Logistics",
  "Consolidated Imports & Local Inventory in Japan",
  "Import / Export Logistics Coordination",
  "Gift Packing & Set Assembly",
  "Product Photography",
  "Returns & Replacement Shipments",
  "365-Day Fulfillment / Weekend Dispatch",
  "Cosmetics & Beauty Product Inspection",
  "Educational Materials & Printed Inserts",
  "Domestic Charter Transport",
  "Packaging Materials / Cardboard Boxes",
  "Logistics Cost Comparison",
  "Other / Not Sure Yet",
]

const inquirySelections: Record<string, string> = {
  "operations-365": "365-Day Fulfillment / Weekend Dispatch",
  beauty: "Cosmetics & Beauty Product Inspection",
  education: "Educational Materials & Printed Inserts",
  transport: "Domestic Charter Transport",
  cardboard: "Packaging Materials / Cardboard Boxes",
  warehouse: "Warehousing & Inventory Storage",
  gift: "Gift Packing & Set Assembly",
  inspection: "Inspection, Labeling & Kitting",
  photography: "Product Photography",
  bulk: "One-Time / Bulk Shipping Project",
  international: "Consolidated Imports & Local Inventory in Japan",
}

export default function InternationalContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState("")
  const sending = useRef(false)
  const [selectedServices, setSelectedServices] = useState<string[]>([])

  useEffect(() => {
    const key = new URLSearchParams(window.location.search).get("inquiry") || ""
    const service = inquirySelections[key]
    if (services.includes(service)) setSelectedServices([service])
  }, [])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return

    const form = event.currentTarget
    const formData = new FormData(form)
    if (["company", "name", "email", "country"].some(key => !String(formData.get(key) || "").trim())) {
      setError("Please enter your company, name, email and country or region.")
      return
    }
    if (formData.getAll("services").length === 0) {
      setError("Please select at least one service, or Other / Not Sure Yet.")
      return
    }
    if (formData.get("logistics_only") !== "yes") {
      setError("Please confirm that this is a logistics inquiry.")
      return
    }
    sending.current = true
    setIsSubmitting(true)
    setError("")
    let accepted = false

    try {
      const response = await fetch("https://formspree.io/f/mzdkjgwj", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      })

      if (response.ok) {
        accepted = true
        try {
          sessionStorage.setItem("gami_international_contact_success", "1")
        } catch {
          // Continue to the thank-you page even if storage is unavailable.
        }
        window.location.assign("/international/thank-you")
        return
      }

      setError("We could not send your inquiry. Please check your details and try again.")
    } catch {
      setError("We could not send your inquiry. Please try again in a moment.")
    } finally {
      if (!accepted) {
        sending.current = false
        setIsSubmitting(false)
      }
    }
  }

  return (
    <div lang="en" className="min-h-screen overflow-x-hidden bg-zinc-50 text-zinc-950">
      <Header />
      <main>
        <section className="bg-zinc-950 text-white">
          <div className="mx-auto max-w-4xl px-5 py-14 text-center sm:px-6 sm:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              Contact GAMI
            </p>
            <h1 className="mt-4 text-[clamp(2rem,8vw,3.5rem)] font-bold leading-[1.12] tracking-[-0.04em]">
              Let’s Discuss Your
              <br /> Japan Logistics Project.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">
              Store in Japan. Ship locally. From consolidated imports and local inventory
              to gift kits, one-time bulk shipping and ongoing ecommerce fulfillment,
              our Osaka-based team will review your project.
            </p>
          </div>
        </section>

        <section aria-label="GAMI logistics capabilities" className="bg-zinc-950 text-white border-t border-white/10">
          <div className="mx-auto grid max-w-4xl grid-cols-3 divide-x divide-white/15 px-4 py-7 text-center sm:py-10">
            {[["330", "m²", "Approx. Osaka warehouse"], ["3.3", "m²", "Small-lot storage from approx."], ["365", "days", "Dispatch arrangements"]].map(([value, unit, label]) => (
              <div key={value} className="px-2">
                <p className="text-2xl font-bold sm:text-4xl">{value}<span className="ml-1 text-xs text-amber-400 sm:text-base">{unit}</span></p>
                <p className="mt-2 text-[10px] leading-5 text-zinc-300 sm:text-xs">{label}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-20">
          <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:rounded-[2rem] sm:p-10">
            <div className="mb-8">
              <h2 className="text-xl font-bold sm:text-2xl">Tell Us About Your Project</h2>
              <p className="mt-2 text-sm leading-7 text-zinc-600">
                Fields marked * are required. Estimates are fine if your plans
                are still taking shape.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="hidden" name="inquiry_source" value="International Website" />

              <div>
                <label htmlFor="company" className="mb-2 block text-sm font-bold">Company / Business Name *</label>
                <input id="company" name="company" type="text" required maxLength={200} autoComplete="organization" className={inputClass} placeholder="Your company name" />
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold">Your Name *</label>
                  <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className={inputClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold">Business Email *</label>
                  <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={inputClass} placeholder="name@company.com" />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="country" className="mb-2 block text-sm font-bold">Country / Region *</label>
                  <input id="country" name="country" type="text" required maxLength={100} autoComplete="country-name" className={inputClass} placeholder="e.g. United States" />
                </div>
                <div>
                  <label htmlFor="website" className="mb-2 block text-sm font-bold">Company Website</label>
                  <input id="website" name="website" type="url" inputMode="url" className={inputClass} placeholder="https://" />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-bold">Phone Number (optional)</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={40} className={inputClass} placeholder="Include country code" />
              </div>

              <fieldset>
                <legend className="mb-3 block text-sm font-bold">What Do You Need Help With? *</legend>
                <p className="mb-3 text-xs text-zinc-500">Select all that apply. At least one is required.</p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((service) => (
                    <label key={service} className="flex min-h-12 cursor-pointer items-start gap-3 rounded-xl border border-zinc-200 p-3.5 text-sm leading-6 transition hover:border-amber-400">
                      <input type="checkbox" name="services" value={service} checked={selectedServices.includes(service)} onChange={(event) => setSelectedServices(previous => event.target.checked ? [...previous, service] : previous.filter(item => item !== service))} className="mt-1 h-4 w-4 shrink-0 accent-amber-600" />
                      <span>{service}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="project_type" className="mb-2 block text-sm font-bold">Project Type</label>
                  <select id="project_type" name="project_type" defaultValue="" className={inputClass}>
                    <option value="">Select project type</option>
                    <option value="One-time project">One-time project</option>
                    <option value="Ongoing fulfillment">Ongoing fulfillment</option>
                    <option value="Short-term / seasonal">Short-term / seasonal</option>
                    <option value="Both / undecided">Both / undecided</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="product_category" className="mb-2 block text-sm font-bold">Product Category</label>
                  <select id="product_category" name="product_category" defaultValue="" className={inputClass}>
                    <option value="">Select a category</option>
                    <option>Fashion &amp; Apparel</option>
                    <option>Beauty &amp; Cosmetics</option>
                    <option>Consumer Goods</option>
                    <option>Food Products</option>
                    <option>E-commerce</option>
                    <option>Promotional / PR Materials</option>
                    <option>Trading Cards / Collectibles</option>
                    <option>Anime / Character Merchandise</option>
                    <option>Gifts / Subscription Boxes</option>
                    <option>Educational / Printed Materials</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5">
                <h3 className="font-bold">Your Products &amp; Japan Logistics Plan</h3>
                <p className="mt-2 text-xs leading-6 text-zinc-600">All fields below are optional. Estimates are welcome.</p>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {[
                    ["product_details", "Product / SKU details", "e.g. trading cards, 5 SKUs"],
                    ["product_size", "Product size and weight", "e.g. 10 × 15 cm, 100 g"],
                    ["shipping_origin", "Current shipping origin", "e.g. Taiwan / USA / Japan"],
                    ["inventory_volume", "Initial inventory / storage volume", "e.g. 500 units / 2 pallets"],
                    ["current_shipping_cost", "Current logistics cost / target budget", "Currency and cost per order, if known"],
                    ["import_arrangement", "Import / customs arrangements", "e.g. DDP arranged / need advice"],
                  ].map(([name, label, placeholder]) => (
                    <div key={name} className="min-w-0">
                      <label htmlFor={name} className="mb-2 block text-sm font-bold">{label}</label>
                      <input id={name} name={name} type="text" maxLength={300} className={inputClass} placeholder={placeholder} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="monthly_orders" className="mb-2 block text-sm font-bold">Expected Monthly Orders</label>
                  <select id="monthly_orders" name="monthly_orders" defaultValue="" className={inputClass}>
                    <option value="">Select estimated volume</option>
                    <option value="Under 100">Under 100 orders</option>
                    <option value="100-500">100 – 500 orders</option>
                    <option value="500-1000">500 – 1,000 orders</option>
                    <option value="1000-5000">1,000 – 5,000 orders</option>
                    <option value="5000+">5,000+ orders</option>
                    <option value="One-time project">One-time project (not monthly)</option>
                    <option value="Not sure yet">Not sure yet</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="total_shipments" className="mb-2 block text-sm font-bold">One-Time Project Quantity</label>
                  <input id="total_shipments" name="total_shipments" type="text" className={inputClass} placeholder="e.g. 500 / 25,000 parcels" />
                </div>
              </div>

              <div>
                <label htmlFor="timeline" className="mb-2 block text-sm font-bold">Preferred Start Date / Timeline</label>
                <input id="timeline" name="timeline" type="text" className={inputClass} placeholder="e.g. January 2027 / Flexible" />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-bold">How Can We Help? (optional)</label>
                <textarea id="message" name="message" maxLength={5000} className={`${inputClass} min-h-40 resize-y`} placeholder="Tell us about your products, where they will be shipped from, expected quantities, delivery destinations in Japan, and any special handling requirements." />
              </div>

              <p className="text-xs leading-6 text-zinc-500">
                Importer responsibilities, customs clearance, shipping schedules and pricing
                are agreed separately. Licensed partners may be involved where required.
                Any savings or delivery improvements depend on your inventory and shipping conditions.
              </p>

              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                <p className="text-sm font-semibold leading-6">This form is for logistics service inquiries and quotations only. Unsolicited sales and promotional messages are not accepted.</p>
                <label className="mt-3 flex items-start gap-3 text-sm leading-6">
                  <input type="checkbox" name="logistics_only" value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-amber-600" />
                  <span>I confirm that this is a genuine logistics inquiry, not a sales solicitation. *</span>
                </label>
              </div>

              {error && <p role="alert" aria-live="polite" className="rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700">{error}</p>}

              <button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className="min-h-14 w-full rounded-full bg-amber-500 px-7 py-4 text-base font-bold text-zinc-950 shadow-sm transition hover:bg-amber-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Sending your inquiry..." : "Send Your Inquiry"}
              </button>
            </form>

            <p className="mt-5 text-center text-xs leading-6 text-zinc-500">
              Your information will be used to respond to your inquiry and prepare a logistics proposal.
            </p>
          </div>

          <div className="mt-8 text-center">
            <Link href="/international" className="text-sm font-bold text-zinc-600 transition hover:text-amber-600">
              ← Back to Japan Fulfillment
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
