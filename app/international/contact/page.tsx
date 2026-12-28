"use client"

import { useEffect, useRef, useState } from "react"
import type { FormEvent } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"

const inputClass =
  "w-full min-w-0 rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-base text-zinc-950 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"

const serviceGroups = [
  { title: 'Inspection & Value-Added Services', services: [
    'Inspection, Labeling & Kitting',
    'Cosmetics & Beauty Product Inspection',
  ] },
  { title: 'One-Time Projects & Fulfillment', services: [
    'One-Time / Bulk Shipping Project',
    'E-commerce Fulfillment & Domestic Shipping',
    'Inventory Storage with Fulfillment',
    'Gift Packing & Set Assembly',
    'PR Kits & Media Distribution',
    'Creator & Merchandise Fulfillment',
    'Returns & Replacement Shipments',
    '365-Day Fulfillment / Weekend Dispatch',
  ] },
  { title: 'Packaging, Transport & Additional Services', services: [
    'Packaging Materials / Cardboard Boxes',
    'Domestic Charter Transport',
    'Product Photography',
  ] },
  { title: 'Cost Review & Dedicated Support', services: [
    'Free Logistics Cost / Unit Price Review',
    'Logistics Cost Comparison',
    'Switching Logistics Providers',
    'Dedicated Logistics Contact & Tailored Operations (Paid Option)',
  ] },
  { title: 'Japan Market Entry & International Coordination', services: [
    'Japan Market Entry Logistics',
    'Consolidated Imports & Local Inventory in Japan',
    'Import / Export Logistics Coordination',
  ] },
  { title: 'Other / Initial Consultation', services: [
    'Other / Not Sure Yet',
  ] },
]

const services = serviceGroups.flatMap(group => group.services)

const inquirySelections: Record<string, string> = {
  "operations-365": "365-Day Fulfillment / Weekend Dispatch",
  beauty: "Cosmetics & Beauty Product Inspection",
  transport: "Domestic Charter Transport",
  cardboard: "Packaging Materials / Cardboard Boxes",
  warehouse: "Inventory Storage with Fulfillment",
  gift: "Gift Packing & Set Assembly",
  inspection: "Inspection, Labeling & Kitting",
  photography: "Product Photography",
  bulk: "One-Time / Bulk Shipping Project",
  logistics: "E-commerce Fulfillment & Domestic Shipping",
  naishoku: "Inspection, Labeling & Kitting",
  spot: "One-Time / Bulk Shipping Project",
  cost: "Logistics Cost Comparison",
  compare: "Logistics Cost Comparison",
  diagnosis: "Free Logistics Cost / Unit Price Review",
  creator: "Creator & Merchandise Fulfillment",
  dedicated: "Dedicated Logistics Contact & Tailored Operations (Paid Option)",
  urgent: "One-Time / Bulk Shipping Project",
  small: "Other / Not Sure Yet",
  switch: "Switching Logistics Providers",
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
    if (service && services.includes(service)) setSelectedServices([service])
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


  function renderService(service: string) {
    return (
      <label key={service} className="flex min-h-11 cursor-pointer items-start gap-2 rounded-lg border border-zinc-200 px-3 py-2.5 text-sm leading-6 hover:border-amber-400">
        <input type="checkbox" name="services" value={service}
          checked={selectedServices.includes(service)}
          onChange={event => setSelectedServices(previous => event.target.checked ? [...previous, service] : previous.filter(item => item !== service))}
          className="mt-1 h-4 w-4 shrink-0 accent-amber-600" />
        <span className="min-w-0 break-words">{service === "Product Photography" ? "Product Photography (add-on service)" : service}</span>
      </label>
    )
  }

  return (
    <div lang="en" className="min-h-screen bg-zinc-50 text-zinc-950">
      <Header />
      <main>
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video autoPlay loop muted playsInline preload="metadata" poster="/images/hero-logistics.png" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover" aria-hidden="true"><source src="/video/hero-logistics.mp4" type="video/mp4" /></video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-xs font-bold tracking-widest text-amber-400">CONTACT GAMI</p>
            <h1 className="mt-3 text-[clamp(1.65rem,5vw,3rem)] font-black leading-tight tracking-tight">
              <span className="block">Your Japan Logistics</span>
              <span className="block text-amber-400">Starts Here.</span>
            </h1>
            <p className="mt-4 text-sm leading-7 text-zinc-300">Quick replies. Prompt action. Small orders and one-time projects are welcome.</p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
          <form onSubmit={handleSubmit} aria-busy={isSubmitting} className="rounded-2xl border border-zinc-200 bg-white p-4 sm:p-8">
            <input type="hidden" name="inquiry_source" value="International Website" />
            <h2 className="text-xl font-bold">Request a Free Quote</h2>
            <p className="mt-2 text-xs leading-6 text-zinc-600">* Required. Quantities, budget and timing can be undecided. Comparison quotes are welcome.</p>
            <fieldset disabled={isSubmitting} className="mt-5 min-w-0 space-y-5">
              <legend className="sr-only">Logistics inquiry</legend>
              <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                {[
                  {name: "company", label: "Company / Business Name *", type: "text", auto: "organization", max: 200},
                  {name: "name", label: "Your Name *", type: "text", auto: "name", max: 100},
                  {name: "email", label: "Business Email *", type: "email", auto: "email", max: 254},
                  {name: "country", label: "Country / Region *", type: "text", auto: "country-name", max: 100},
                ].map(field => (
                  <div key={field.name} className="min-w-0">
                    <label htmlFor={field.name} className="mb-2 block text-sm font-bold">{field.label}</label>
                    <input id={field.name} name={field.name} type={field.type} autoComplete={field.auto} maxLength={field.max} required className={inputClass} />
                  </div>
                ))}
              </div>

              <fieldset className="min-w-0">
                <legend className="mb-2 text-sm font-bold">Services Needed *</legend>
                <p className="mb-3 text-xs leading-5 text-zinc-500">Select one or more.</p>
                <div className="space-y-4">
                  {serviceGroups.map(group => (
                    <fieldset key={group.title} className="min-w-0 rounded-xl border border-zinc-200 p-3">
                      <legend className="px-1 text-sm font-bold text-amber-800">{group.title}</legend>
                      <div className="grid gap-2 sm:grid-cols-2">{group.services.map(renderService)}</div>
                    </fieldset>
                  ))}
                </div>
              </fieldset>

              <label className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-sm leading-6">
                <input type="checkbox" name="urgency" value="Earliest available start requested" className="mt-1 h-4 w-4 shrink-0 accent-amber-600" />
                <span>Urgent project / earliest available start (optional)</span>
              </label>
              <details className="rounded-xl border border-zinc-200 p-4">
                <summary className="cursor-pointer text-sm font-bold">Project details (optional)</summary>
                <div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="project_type" className="mb-2 block text-sm font-bold">Project Type</label>
                    <select id="project_type" name="project_type" defaultValue="" className={inputClass}>
                      <option value="">Not selected</option>
                      {['One-time project','Ongoing fulfillment','Short-term / seasonal','Both / undecided'].map(value => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="product_category" className="mb-2 block text-sm font-bold">Product Category</label>
                    <select id="product_category" name="product_category" defaultValue="" className={inputClass}>
                      <option value="">Not selected</option>
                      {['Fashion & Apparel','Beauty & Cosmetics','Consumer Goods','Food Products','E-commerce','Promotional / PR Materials','Trading Cards / Collectibles','Anime / Character Merchandise','Gifts / Subscription Boxes','Other'].map(value => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="monthly_orders" className="mb-2 block text-sm font-bold">Expected Monthly Orders</label>
                    <select id="monthly_orders" name="monthly_orders" defaultValue="" className={inputClass}>
                      <option value="">Not selected</option>
                      {['Under 100','100-500','500-1000','1000-5000','5000+','One-time project','Not sure yet'].map(value => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </div>
                  {[
                    ['total_shipments','One-Time Project Quantity','e.g. 25,000 parcels'],
                    ['timeline','Preferred Start Date / Timeline','e.g. Flexible'],
                    ['product_details','Product / SKU details','e.g. trading cards'],
                    ['product_size','Product size and weight','e.g. 10 × 15 cm, 100 g'],
                    ['shipping_origin','Current shipping origin','e.g. Taiwan'],
                    ['inventory_volume','Initial inventory / storage volume','e.g. 500 units'],
                    ['import_arrangement','Import / customs arrangements','e.g. DDP arranged'],
                  ].map(([name,label,placeholder]) => (
                    <div key={name} className="min-w-0">
                      <label htmlFor={name} className="mb-2 block text-sm font-bold">{label}</label>
                      <input id={name} name={name} maxLength={300} className={inputClass} placeholder={placeholder} />
                    </div>
                  ))}
                </div>
              </details>

              <details open={selectedServices.some(service => ["Free Logistics Cost / Unit Price Review", "Logistics Cost Comparison"].includes(service)) ? true : undefined} className="rounded-xl border border-zinc-200 p-4">
                <summary className="cursor-pointer text-sm font-bold">Current costs or target budget (optional)</summary>
                <p className="mt-3 text-xs leading-6 text-zinc-600">Even one unit price is enough to start a free review. Include the work scope and approximate volume if known. After submitting, you may email authorized quotes or invoices to info@gamigami.email, with confidential or personal information removed as appropriate. No obligation to switch providers.</p>
                <label htmlFor="current_shipping_cost" className="sr-only">Current logistics cost / target budget</label>
                <input id="current_shipping_cost" name="current_shipping_cost" maxLength={300} className={`${inputClass} mt-3`} placeholder="Currency, fees and included services" />
              </details>

              <details className="rounded-xl border border-zinc-200 p-4">
                <summary className="cursor-pointer text-sm font-bold">Additional contact information (optional)</summary>
                <div className="mt-4 grid min-w-0 gap-4 sm:grid-cols-2">
                  <div className="min-w-0">
                    <label htmlFor="website" className="mb-2 block text-sm font-bold">Company Website</label>
                    <input id="website" name="website" type="text" inputMode="url" maxLength={1500} autoComplete="url" className={inputClass} placeholder="https://" />
                  </div>
                  <div className="min-w-0">
                    <label htmlFor="phone" className="mb-2 block text-sm font-bold">Phone Number</label>
                    <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={inputClass} placeholder="Include country code" />
                  </div>
                </div>
              </details>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-bold">How Can We Help? (optional)</label>
                <textarea id="message" name="message" maxLength={5000} rows={4} className={`${inputClass} resize-y`} placeholder="Products, quantities, deadlines, desired dedicated support or other requirements." />
              </div>
              <label className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm leading-6">
                <input type="checkbox" name="logistics_only" value="yes" required className="mt-1 h-4 w-4 shrink-0 accent-amber-600" />
                <span>I confirm this is a logistics inquiry, not a sales solicitation. *</span>
              </label>
              {error && <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}
              <button type="submit" disabled={isSubmitting} className="min-h-14 w-full rounded-full bg-amber-500 px-5 py-3 font-bold text-zinc-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Sending your inquiry..." : "Send Your Inquiry"}
              </button>
            </fieldset>
            <p className="mt-4 text-xs leading-6 text-zinc-600">Your information is used to respond to your inquiry. Customs, importer responsibilities, availability and pricing are agreed separately.</p>
          </form>
          <Link href="/international" className="mt-6 inline-flex min-h-11 items-center text-sm font-bold text-amber-800 hover:underline">← Back to Japan Fulfillment</Link>
        </section>
      </main>
      <Footer />
    </div>
  )
}
