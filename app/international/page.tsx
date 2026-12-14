import type { Metadata } from "next"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

export const metadata: Metadata = {
  title: { absolute: "Japan Fulfillment & 3PL | Local Inventory, Kitting & Shipping | GAMI" },
  description:
    "Store inventory in Japan and ship locally with GAMI in Osaka. Small-product fulfillment, inspection, gift packing, kitting, bulk shipping and import/export coordination. One-time and ongoing projects welcome.",
  keywords: [
    "Japan fulfillment", "Japan 3PL", "Japan warehousing", "Japan shipping partner",
    "fulfillment services Japan", "Japan pick and pack", "Japan domestic shipping",
    "Japan logistics partner", "Japan PR kit fulfillment", "Japan bulk mailing",
    "Osaka fulfillment center", "Japan ecommerce fulfillment",
    "Japan local inventory", "Japan gift fulfillment", "Japan kitting services",
    "Japan returns handling", "Japan import logistics", "Japan merchandise fulfillment", "Japan creator fulfillment", "Japan logistics cost review",
  ],
  alternates: {
    canonical: "https://www.gamigami.net/international",
    languages: {
      en: "https://www.gamigami.net/international",
      ja: "https://www.gamigami.net/",
      "x-default": "https://www.gamigami.net/",
    },
  },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website", locale: "en_US",
    url: "https://www.gamigami.net/international",
    siteName: "GAMI",
    title: "Japan Fulfillment & 3PL Services | GAMI",
    description:
      "Import in bulk, store in Osaka and ship locally in Japan. Inspection, kitting, gift packing and small-product fulfillment.",
    images: [{ url: "/ogp.jpg", width: 1200, height: 630, alt: "GAMI Japan Fulfillment & 3PL" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Japan Fulfillment & 3PL Services | GAMI",
    description:
      "Local inventory, inspection, gift packing, kitting and small-product fulfillment in Japan. Based in Osaka.",
    images: ["/ogp.jpg"],
  },
}

const caseStudies = [
  {
    "id": "apparel",
    "industry": "Apparel Business",
    "image": "/images/gami-pixel-case-apparel.webp",
    "alt": "Illustration of caps and apparel being packed",
    "title": "From two days to next-day delivery.",
    "summary": "Moving sorting and dispatch to Osaka, alongside same-day dispatch, shortened delivery times for eligible destinations.",
    "paragraphs": [
      "This customer previously received products from a manufacturer in the Kanto region at a Kyushu base, sorted the products and shipped them to customers. Some destinations required two days for delivery.",
      "GAMI moved sorting and dispatch to Osaka and combined this with same-day dispatch. Destinations that previously required two days could then be served with next-day delivery, helping improve the customer experience."
    ]
  },
  {
    "id": "distribution",
    "industry": "Kyushu-Based Business",
    "image": "/images/gami-pixel-case-distribution.webp",
    "alt": "Conceptual image of regional distribution from Osaka",
    "title": "A business in Kyushu. A logistics base in Osaka.",
    "summary": "A dispatch location closer to key destinations helped resolve delivery lead-time challenges.",
    "paragraphs": [
      "The customer sources products in Kyushu and ships to the Chugoku, Kansai and Kanto regions. Delivery times from the previous arrangement presented a challenge.",
      "GAMI supports logistics operations from Osaka, aligning the dispatch location with the customer’s main delivery areas."
    ]
  },
  {
    "id": "rice",
    "industry": "Food Business Handling Regional Donation Gifts",
    "image": "/images/gami-pixel-case-rice.webp",
    "alt": "Illustration of rice and shipping cartons",
    "title": "Delivering rice gifts sooner, with less uncertainty.",
    "summary": "Processing and dispatch in Osaka helped gifts reach recipients sooner and reduced the need for delivery-status inquiries.",
    "paragraphs": [
      "Rice from the Chugoku region was previously sent to Kyushu for processing before being shipped to recipients.",
      "GAMI arranged processing and dispatch in Osaka to shorten the route to recipients in Kansai and Kanto. Earlier delivery helps reduce uncertainty for recipients and the customer’s workload in answering delivery-status inquiries."
    ]
  },
  {
    "id": "beauty",
    "industry": "Beauty Products Business",
    "image": "/images/gami-pixel-case-beauty.webp",
    "alt": "Illustration of beauty products being carefully packed",
    "title": "More than 365-day availability.",
    "summary": "Responsive communication and practical suggestions support greater operational flexibility.",
    "paragraphs": [
      "Outsourcing dispatch on a 365-day basis gave the customer more flexibility in running its business.",
      "GAMI responds promptly, coordinates with the operational team and suggests practical improvements. Close communication between the customer and the people handling the products supports attention to detail."
    ]
  },
  {
    "id": "inspection",
    "industry": "Cosmetics Manufacturer",
    "image": "/images/gami-pixel-case-inspection.webp",
    "alt": "Illustration of cosmetic container inspection",
    "title": "An urgent inspection. A deadline met.",
    "summary": "Urgent container inspection was completed in time; inspection work now continues in Osaka and Kyushu.",
    "paragraphs": [
      "A cosmetics manufacturer in Kyushu requested urgent container inspection. GAMI responded quickly and worked to the customer’s required inspection standard and deadline.",
      "Inspection work continues in Osaka and Kyushu. GAMI can also arrange domestic transportation with attention to cost, and discuss set assembly in Osaka in coordination with the licensed partner company at the same Osaka warehouse."
    ]
  }
]

const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.gamigami.net/#organization",
  name: "GAMI Co., Ltd.",
  url: "https://www.gamigami.net",
  description:
    "Osaka-based fulfillment and 3PL services in Japan, including warehousing, inspection, labeling, packing and nationwide shipping.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1-8-18 Dainichicho",
    addressLocality: "Moriguchi",
    addressRegion: "Osaka",
    addressCountry: "JP",
  },
}


const logisticsServiceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.gamigami.net/international#japan-fulfillment-service",
  name: "Japan Fulfillment & Third-Party Logistics (3PL)",
  serviceType: "Warehousing, pick and pack, kitting, domestic shipping and project fulfillment in Japan",
  description:
    "Osaka-based logistics services for international companies shipping products within Japan, including one-time PR kit and bulk mailing projects.",
  provider: { "@id": "https://www.gamigami.net/#organization" },
  areaServed: { "@type": "Country", name: "Japan" },
  availableChannel: {
    "@type": "ServiceChannel",
    serviceUrl: "https://www.gamigami.net/international/contact",
  },
  url: "https://www.gamigami.net/international",
}

const services = [
  { id: "ec-fulfillment", title: "Ecommerce Fulfillment", image: "gami-pixel-ec-shipping.webp", body: "Picking, packing, shipping and order management for small products across Japan." },
  { id: "storage", title: "Inventory & Warehousing", image: "gami-pixel-team.webp", body: "Storage from approximately 3.3 m² as part of active fulfillment and logistics operations. Local returns and replacement shipping can be arranged." },
  { id: "inspection", title: "Inspection & Labeling", image: "gami-pixel-inspection.webp", body: "Appearance and quantity checks, sorting, labeling, tagging and repacking. Work-only projects welcome." },
  { id: "gift", title: "Gift Packing & Kitting", image: "gami-pixel-gift-v2.webp", body: "Gift sets, PR kits, promotional inserts, subscription boxes and recipient-specific packing." },
  { id: "bulk", title: "Bulk & One-Time Shipping", image: "gami-pixel-bulk-shipping.webp", body: "Product launches, trading cards, collectibles and campaign mailings. Large volumes are reviewed against capacity and deadlines." },
]
const faq = [
  { q: "Can I request a free review of just one unit price?", a: "Yes. Share the current price, scope and approximate volume. We can review individual inspection, kitting, packing or shipping charges without requiring a new contract." },
  { q: "Can my manufacturer deliver merchandise directly to GAMI?", a: "Yes, subject to agreed inbound arrangements and applicable import requirements. One-time projects do not require long-term storage." },
  { q: "Can you arrange custom packaging and protect my home address?", a: "Custom cartons and project-specific shipping or returns address arrangements can be discussed as options. Availability, seller disclosure obligations and carrier rules apply." },
  { q: "Can you support a project larger than your Osaka warehouse?", a: "We review larger projects with our nationwide partner network, subject to capacity, requirements and deadlines." },
  { q: "Can I rent storage space without fulfillment?", a: "Our focus is active logistics rather than storage alone. We can discuss referring you to a suitable storage provider." },
  { q: "Can we start with a small trial shipment?", a: "Yes. Small batches, trial launches and one-time projects are welcome. Tell us your estimated volume, even if it is not final." },
  { q: "How quickly can work begin?", a: "Same-day work may be possible once goods are received, requirements are agreed and capacity is available. Please tell us your deadline." },
  { q: "Can we switch from our current fulfillment provider?", a: "Yes. We can discuss inventory transfer, operating requirements and a phased transition." },
  { q: "Can another logistics company outsource work to GAMI?", a: "Yes. We welcome project-based inspection, kitting and fulfillment inquiries from logistics partners." },
  { q: "Is a quotation free?", a: "Yes. A quotation does not commit you to placing an order. Existing quotes are welcome for a like-for-like comparison." },
  { q: "Can GAMI handle customs clearance or act as importer of record?", a: "Import and export arrangements can be discussed with logistics partners. Importer responsibilities, customs clearance, duties, taxes and product compliance must be agreed before shipment. GAMI does not automatically assume these roles." },
  { q: "Can we outsource only inspection or kitting?", a: "Yes. One-time manual work is welcome without a storage or shipping commitment." },
  { q: "Can you record serial numbers or use our order system?", a: "Outbound serial-number recording, tracking, CSV exchange and customer-system workflows can be discussed. Compatibility, traceability scope and integration costs are reviewed individually." },
  { q: "Can you ship on weekends and holidays?", a: "365-day dispatch arrangements are available. Dispatch days, cutoffs, staffing and fees are agreed in advance; carrier schedules apply. This does not mean 24-hour operations or guaranteed daily delivery." },
  { q: "Can you handle local returns?", a: "Receiving, checking and replacement shipping can be arranged. Disposal, regulated products and overseas returns require separate review." },
  { q: "Can we request a quote before our launch is finalized?", a: "Yes. Share whatever details you have. Current logistics quotes are optional but can help us compare costs and service conditions." },
]
const container = "mx-auto max-w-6xl px-4 sm:px-6"
const section = "scroll-mt-24 py-10 sm:py-16"
const label = "text-xs font-bold uppercase tracking-widest text-amber-700"
const heading = "mt-3 text-[clamp(1.4rem,5.5vw,2rem)] font-bold leading-[1.3] [text-wrap:balance] sm:text-4xl"
const button = "inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400"
const contact = "/international/contact"
const serviceQuote = (id: string) => {
  const keys: Record<string, string> = { "ec-fulfillment": "logistics", storage: "warehouse", inspection: "inspection", gift: "gift", bulk: "bulk" }
  return keys[id] ? `${contact}?inquiry=${keys[id]}` : contact
}

export default function InternationalPage() {
  return (
    <div lang="en" className="min-h-screen bg-[#f7f7f5] text-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationStructuredData).replace(/</g, "\\u003c") }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(logisticsServiceStructuredData).replace(/</g, "\\u003c") }} />
      <Header />
      <main>
        {/* HERO — keep the original background video */}
        <section className="relative isolate overflow-hidden bg-zinc-950 text-white">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/hero-logistics.png"
            className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover"
            aria-hidden="true"
          >
            <source src="/video/hero-logistics.mp4" type="video/mp4" />
          </video>
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/70 to-black/50" />
          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:py-32">
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-300 sm:text-sm">JAPAN FULFILLMENT &amp; 3PL</p>
            <h1 className="mt-5 text-[clamp(1.8rem,7vw,3.8rem)] font-bold leading-[1.4] tracking-tight">
              <span className="block text-amber-400">Store in Japan.<br />Ship Locally.</span>
              <span className="mt-3 block text-[0.65em]">Quick replies. Prompt action.</span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/85 sm:text-base">A warehouse that moves your business. Small trials, one-time projects and ongoing fulfillment welcome.</p>
            <a href={contact} className={`${button} mt-6`}>Request a Free Quote →</a>
          </div>
        </section>

        <MetricsBar language="en" />
        <section id="speed" className={`${section} bg-zinc-950 text-white`}>
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">SPEED &amp; FLEXIBILITY</p>
            <h2 className={heading}>Quick replies.<br /><span className="text-amber-400">Prompt action.</span></h2>
            <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>More about our response times</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-6 grid gap-4 sm:grid-cols-3">
              {[["Responsive communication", "Discuss your project directly with our team."], ["Prompt quotations", "We review your requirements and prepare a proposal."], ["Same-day start possible", "Urgent work may begin on the day goods arrive, subject to agreed requirements and available capacity."]].map(([title, body]) => <article key={title} className="rounded-xl border border-white/20 p-5"><h3 className="font-bold text-amber-300">{title}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{body}</p></article>)}
            </div></div>
            </details>
            <p className="mt-5 text-sm leading-7 text-zinc-300">Small trials · One-time projects · Work-only orders · Provider transitions · Logistics partners welcome</p>
            <a href={contact} className={`${button} mt-5`}>Discuss Your Deadline →</a>
          </div>
        </section>
        <section id="local-fulfillment" className={`${section} bg-white`}>
          <div className={container}>
            <p className={label}>LOCAL INVENTORY</p>
            <h2 className={heading}>A shorter route to your customers.</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-600">Instead of sending every order from overseas, consolidate inventory in Japan. Local stock may reduce repeated international freight, shorten delivery times and simplify returns.</p>
            <Image src="/images/gami-pixel-international.webp" alt="Pixel-art illustration of overseas inventory and local fulfillment in Japan" width={1280} height={720} sizes="(max-width: 768px) 100vw, 900px" className="mt-6 h-auto w-full rounded-xl object-contain" />
            <details className="group mt-4 rounded-xl border border-zinc-200 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">
                <span>Compare international and local fulfillment</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-6 grid gap-3 sm:grid-cols-2">
              <article className="rounded-xl border border-zinc-200 p-5"><h3 className="font-bold">Direct international shipping</h3><p className="mt-3 text-sm leading-7 text-zinc-600">Overseas warehouse → international parcel and applicable customs processing for each order → customer in Japan.</p></article>
              <article className="rounded-xl border border-amber-300 bg-amber-50 p-5"><h3 className="font-bold">GAMI local fulfillment</h3><p className="mt-3 text-sm leading-7 text-zinc-700">Consolidated inbound shipment → Osaka inventory → domestic shipping to customers.</p></article>
            </div>
            </div>
            </details>
            <p className="mt-4 text-xs leading-6 text-zinc-500">Savings and delivery times depend on total import, storage, handling and shipping costs. Customs and importer responsibilities must be agreed separately.</p>
          </div>
        </section>
        <section id="services" className={section}>
          <div className={container}>
            <p className={label}>OUR SERVICES</p><h2 className={heading}>Your logistics in Japan.</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(item => <article key={item.title} id={item.id} className="scroll-mt-24 overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {<figure><Image src={`/images/${item.image}`} alt={`${item.title} illustration`} width={1280} height={720} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[16/9] w-full object-contain bg-zinc-100" /></figure>}
                <div className="p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{item.body}</p><a href={serviceQuote(item.id)} className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-amber-800 hover:underline">Request a Quote →</a></div>
              </article>)}
            </div>
            <p id="beauty-logistics" className="mt-5 scroll-mt-24 text-xs leading-6 text-zinc-600">For regulated cosmetics work, we coordinate with A-produce Co., Ltd., a licensed partner operating within the same Osaka warehouse. Scope and availability must be confirmed before acceptance.</p>
          </div>
        </section>
        <section id="international-projects" className={`${section} bg-white`}>
          <div className={container}>
            <p className={label}>PROJECT FULFILLMENT</p><h2 className={heading}>Small products.<br />Large projects welcome.</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-600">One-time campaigns, PR kits, product launches and ongoing ecommerce operations. No long-term storage commitment is required for work-only projects.</p>
            <div id="shipping-size" className="mt-5 flex scroll-mt-24 flex-wrap gap-2">{["Nekopos", "Yu-Packet", "60 size", "80 size", "100 size"].map(item => <span key={item} className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold">{item}</span>)}</div>
            <p className="mt-3 text-xs leading-6 text-zinc-500">60–100 size refers to the total of three packed dimensions in centimeters. Carrier limits, weight, contents and destination conditions apply.</p>
            <p className="mt-5 text-sm leading-7 text-zinc-600">Apparel, accessories, cosmetics, small consumer goods, trading cards, collectibles and promotional merchandise.</p>
          </div>
        </section>
        <section id="why-gami" className={`${section} bg-zinc-950 text-white`}>
          <div className={container}>
            <p className="text-xs font-bold tracking-widest text-amber-400">WHY GAMI</p><h2 className={heading}><span className="block">Agility over size.</span><span className="block">Results over equipment.</span></h2>
            <details className="group mt-4 rounded-xl border border-white/20 px-3 sm:px-4">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-3 text-sm font-bold text-amber-300 [&::-webkit-details-marker]:hidden">
                <span>More about our approach</span><span aria-hidden="true" className="shrink-0 text-xl leading-none group-open:hidden">＋</span><span aria-hidden="true" className="hidden shrink-0 text-xl leading-none group-open:inline">−</span>
              </summary>
              <div className="pb-4"><div className="mt-6 grid gap-5 sm:grid-cols-3">
              {[["Responsive team", "Our president and senior managing director work directly with customers and operations to support timely decisions."], ["Flexible operations", "We match people, equipment and partner capacity to your products, rather than forcing your products into a fixed process."], ["365-day dispatch", "Weekend and holiday shipping arrangements under agreed operating conditions."]].map(([title,body]) => <article key={title}><h3 className="font-bold text-amber-300">{title}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{body}</p></article>)}
            </div></div>
            </details>
          </div>
        </section>
        <section id="creator-fulfillment" className={`${section} bg-white`}>
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>CREATOR &amp; FAN BUSINESS</p><h2 className={heading}>You create. We deliver the experience.</h2><p className="mt-4 text-sm leading-7 text-zinc-600">Artists, authors, idols, VTubers, influencers and emerging brands: send your products to GAMI, including direct deliveries from your manufacturer. We can handle inspection, kitting, packing and domestic dispatch without requiring a long-term storage contract.</p><p className="mt-3 text-sm leading-7 text-zinc-600">We can arrange custom-printed cartons, gift wrapping and message inserts, and propose packaging with the unboxing experience in mind. Lead times depend on specifications and quantities.</p><p className="mt-3 text-sm leading-7 text-zinc-600">Project-specific operations and use of our warehouse as a shipping or returns address are optional services, subject to agreement, carrier rules and mandatory seller disclosures. Complete anonymity is not guaranteed.</p><a href={`${contact}?inquiry=creator`} className={`${button} mt-5`}>Discuss Your Merchandise Project →</a></div>
            <Image src="/images/gami-pixel-creator-v3.webp" alt="Pixel-art illustration of creator merchandise fulfillment" width={1280} height={720} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[16/9] w-full rounded-xl object-contain bg-zinc-100" />
          </div>
        </section>
        <section id="dedicated-operation" className={`${section} bg-zinc-950 text-white`}>
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <Image src="/images/gami-pixel-dedicated-operation.webp" alt="Pixel-art illustration of a dedicated logistics support team" width={1280} height={720} sizes="(max-width: 1024px) 100vw, 50vw" className="h-auto w-full rounded-xl object-contain" />
            <div><p className="text-xs font-bold tracking-widest text-amber-400">OPTIONAL DEDICATED SUPPORT</p><h2 className={heading}><span className="block">Your own logistics team.</span><span className="block text-amber-400">Without renting a warehouse.</span></h2><p className="mt-4 text-sm leading-7 text-zinc-300">Use GAMI OSAKA BASE as your brand’s logistics base in Japan. A dedicated point of contact and tailored operational workflows are available as paid options. Scope, staffing, availability and fees are agreed individually.</p><a href="/international/contact?inquiry=dedicated" className={`${button} mt-5`}>Discuss Dedicated Support →</a></div>
          </div>
        </section>
        <section id="cost-review" className={`${section} bg-zinc-950 text-white`}>
          <div className={container}><p className="text-xs font-bold tracking-widest text-amber-400">FREE LOGISTICS COST REVIEW</p><h2 className={heading}>One unit price is enough to start.</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300">Share an authorized quote, invoice or current unit price and the associated work requirements. We will promptly review comparable costs for inspection, kitting, packing, shipping or other logistics activities. No commitment to switch providers is required.</p><div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">{[["¥1", "Difference per item"], ["100,000", "Items per month"], ["¥1,200,000", "Annual cost difference"]].map(([value, label]) => <div key={label} className="rounded-xl border border-white/20 p-3"><p className="break-words text-xl font-bold text-amber-400 sm:text-3xl">{value}</p><p className="mt-2 text-xs text-zinc-300">{label}</p></div>)}</div><p className="mt-3 text-xs leading-6 text-zinc-400">Illustrative calculation: ¥1 × 100,000 items × 12 months. Not a guarantee of savings. Share only information you are authorized to disclose.</p><Image src="/images/gami-pixel-cost-diagnosis.webp" alt="Pixel-art illustration of logistics cost review" width={1280} height={720} sizes="(max-width: 768px) 100vw, 768px" className="mt-6 h-auto w-full max-w-3xl rounded-xl object-contain" /><p className="mt-5 text-xl font-bold">We are not afraid to be compared.</p><a href={`${contact}?inquiry=diagnosis`} className={`${button} mt-5`}>Request a Free Cost Review →</a></div>
        </section>
        <section id="case-studies" className={section}>
          <div className={container}>
            <p className={label}>CUSTOMER STORIES</p><h2 className={heading}>Practical results.</h2>
            <p className="mt-3 text-xs text-zinc-500">Swipe or scroll to explore five customer stories.</p>
            <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" role="region" aria-label="Customer stories" tabIndex={0}>
              {caseStudies.map(item => <article id={`case-${item.id}`} key={item.id} className="w-[85%] shrink-0 snap-start overflow-hidden rounded-xl border border-zinc-200 bg-white sm:w-[48%] lg:w-[32%]">
                <figure><Image src={item.image} alt={item.alt} width={1280} height={720} sizes="(max-width: 640px) 85vw, (max-width: 1024px) 48vw, 32vw" className="aspect-[16/9] w-full object-contain bg-zinc-100" /></figure>
                <div className="p-5"><p className="text-xs font-bold text-amber-700">{item.industry}</p><h3 className="mt-2 text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{item.summary}</p><details className="mt-3"><summary className="cursor-pointer text-sm font-bold text-amber-800">Read the story</summary>{item.paragraphs.map(p => <p key={p} className="mt-3 text-sm leading-7 text-zinc-600">{p}</p>)}</details></div>
              </article>)}
            </div>
            <p className="mt-2 text-xs text-zinc-500">Anonymized cases with illustrative artwork. Results and delivery times depend on individual conditions.</p>
          </div>
        </section>
        {/* OUR TEAM */}
        <section
          id="team" aria-labelledby="our-team-title"
          className="bg-white scroll-mt-24 py-10 sm:py-14"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-12">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Our Team
              </p>

              <h2
                id="our-team-title"
                className="mt-4 text-[2rem] font-bold tracking-[-0.04em] sm:text-5xl"
              >
                The People Behind GAMI
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-zinc-600 sm:text-base">
                Your logistics partner, with real people you can trust.
              </p>
            </div>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <article className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-sm">
                <div className="flex h-40 items-center justify-center bg-white p-5 sm:h-52">
                  <Image
                    src="/images/seo-team-kazuhiro.webp"
                    alt="Pixel-art portrait of Kazuhiro Fuchigami"
                    width={1024}
                    height={1024}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="border-t border-zinc-100 p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                    President &amp; CEO
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Kazuhiro Fuchigami
                  </h3>

                  <p className="mt-5 font-semibold text-zinc-900">
                    Wherever our customers need us, we take action.
                  </p>

                  <p className="mt-3 text-sm leading-8 text-zinc-600">
                    When an in-person meeting is needed, I travel across Japan to meet customers directly. I also visit customers overseas. Whether your project is small or large, I take responsibility for understanding your challenges and making timely decisions. Quick replies, prompt action, and commitment through completion are central to our approach. Where useful and appropriate, I can also introduce logistics customers to business contacts from my domestic and international network. Introductions depend on mutual interests and do not guarantee new business.
                  </p>
                </div>
              </article>

              <article className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-sm">
                <div className="flex h-40 items-center justify-center bg-white p-5 sm:h-52">
                  <Image
                    src="/images/seo-team-mayu.webp"
                    alt="Pixel-art portrait of Mayu Kotera"
                    width={1024}
                    height={1536}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="border-t border-zinc-100 p-6 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                    Senior Managing Director
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    Mayu Kotera
                  </h3>

                  <p className="mt-5 font-semibold text-zinc-900">
                    No question is too small. Start with me.
                  </p>

                  <p className="mt-3 text-sm leading-8 text-zinc-600">
                    As your first point of contact at GAMI, I listen carefully and prioritize prompt replies. Customers often share everyday business concerns with me, beyond logistics alone. You are welcome to talk to me even if you are unsure where to start. Even if your quantities, budget, or schedule are undecided, please feel free to reach out. I work closely with our president and operations team to help you find the right approach.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="warehouse" className={`${section} bg-white`}>
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>GAMI OSAKA BASE</p><h2 className={heading}>Your local base in Osaka.</h2><p className="mt-4 text-sm leading-7 text-zinc-600">Our own approximately 330 m² warehouse in Moriguchi, Osaka, is supported by nearby and nationwide partner facilities. Larger projects are assessed against available capacity, product requirements and deadlines.</p><address className="mt-4 text-sm not-italic leading-7">1-8-18 Dainichicho, Moriguchi<br />Osaka 570-0003, Japan</address><p className="mt-4 text-sm font-bold">Fukuoka Branch</p><address className="mt-1 text-sm not-italic leading-7">3-6-5 Nanotsu, Chuo-ku, Fukuoka<br />Fukuoka 810-0071, Japan</address><p className="mt-4 text-xs leading-6 text-zinc-500">GAMI holds Type I Freight Forwarding Business registration. Import and export coordination is available through appropriate partners.</p></div>
            <figure><Image src="/images/seo-warehouse-moriguchi.webp" alt="GAMI Osaka warehouse exterior" width={1536} height={1024} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[16/9] w-full rounded-xl object-contain bg-zinc-100" /></figure>
          </div>
        </section>
        <section className={`${section} bg-zinc-950 text-white`}>
          <div className={container}><p className="text-xs font-bold tracking-widest text-amber-400">NOT NUMBER ONE. BUT ONLY ONE.</p><h2 className={heading}>A warehouse that moves your business.</h2><p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-300">Our purpose is not to fill warehouse space. We combine storage with active logistics, helping products move and businesses grow. If you only need passive storage, we can discuss referring you to a more suitable facility.</p><div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[["One yen", "Your costs matter."], ["One minute", "Your time matters."], ["One project", "Every assignment matters."], ["One customer", "We grow together."]].map(([title,body]) => <div key={title} className="rounded-xl border border-white/20 p-4"><h3 className="font-bold text-amber-300">{title}</h3><p className="mt-2 text-sm text-zinc-300">{body}</p></div>)}</div><p className="mt-6 text-xl font-bold text-amber-400">Not No. 1. Your ONLY 1.</p></div>
        </section>
        <section id="process" className={`${section} bg-white`}>
          <div className={container}>
            <p className={label}>GETTING STARTED</p><h2 className={heading}>Four simple steps.</h2>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[["Send an inquiry", "Estimates and preliminary plans are welcome."], ["Review requirements", "We confirm products, scope and timing."], ["Receive a quote", "Compare costs and service conditions."], ["Start operations", "Begin once terms, goods and capacity are ready."]].map(([title, body], index) => <li key={title} className="rounded-xl border border-zinc-200 p-4"><p className="font-bold text-amber-700">0{index + 1}</p><h3 className="mt-2 font-bold">{title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{body}</p></li>)}</ol>
          </div>
        </section>
        <section id="faq" className={`${section} bg-white text-zinc-950`}>
          <div className={container}><p className={label}>FAQ</p><h2 className={heading}>Frequently asked questions.</h2><div className="mt-5 space-y-2">{faq.map(item => <details key={item.q} className="rounded-xl border border-zinc-200 bg-white p-4"><summary className="cursor-pointer text-sm font-bold leading-7 text-zinc-950">{item.q}</summary><p className="mt-3 text-sm leading-7 text-zinc-600">{item.a}</p></details>)}</div><a href={contact} className={`${button} mt-6`}>Ask Us / Request a Free Quote →</a></div>
        </section>
        <section className={`${section} bg-zinc-950 text-center text-white`}>
          <div className={container}><p className="text-xs font-bold tracking-widest text-amber-400">COST &amp; SPEED</p><h2 className={heading}>Let&apos;s discuss your Japan project.</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-300">Looking to improve costs or delivery speed? Share your requirements and any existing quote, if available. We can prepare a comparable proposal based on your logistics needs.</p><a href={contact} className={`${button} mt-6`}>Request a Logistics Quote →</a></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
