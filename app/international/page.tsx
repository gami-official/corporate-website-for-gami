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
    "Japan returns handling", "Japan import logistics",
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
    "image": "/images/seo-case-apparel.webp",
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
    "image": "/images/seo-case-distribution.webp",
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
    "image": "/images/seo-case-rice.webp",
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
    "image": "/images/seo-case-beauty.webp",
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
    "image": "/images/seo-case-inspection.webp",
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
  { id: "ec-fulfillment", title: "Ecommerce Fulfillment", image: "gami-ec-shipping.webp", body: "Picking, packing, shipping and order management for small products across Japan." },
  { id: "storage", title: "Inventory & Warehousing", image: "seo-warehouse-interior-nesting.webp", body: "Flexible storage in our Osaka warehouse, from approximately 3.3 m². Local returns and replacement shipping can be arranged." },
  { id: "inspection", title: "Inspection & Labeling", image: "seo-case-inspection.webp", body: "Appearance and quantity checks, sorting, labeling, tagging and repacking. Work-only projects welcome." },
  { id: "gift", title: "Gift Packing & Kitting", image: "gami-gift-packing.webp", body: "Gift sets, PR kits, promotional inserts, subscription boxes and recipient-specific packing." },
  { id: "bulk", title: "Bulk & One-Time Shipping", image: "gami-bulk-shipping.webp", body: "Product launches, trading cards, collectibles and campaign mailings. Large volumes are reviewed against capacity and deadlines." },
]
const faq = [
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
const heading = "mt-3 text-2xl font-bold leading-tight sm:text-4xl"
const button = "inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400"
const contact = "/international/contact"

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
          <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/65 to-black/80 sm:bg-gradient-to-r sm:from-black/85 sm:via-black/70 sm:to-black/50" />

          <div className="relative mx-auto flex min-h-[min(760px,calc(100svh-76px))] max-w-7xl items-center px-4 py-14 sm:min-h-[650px] sm:px-6 sm:py-24 lg:px-12">
            <div className="mx-auto w-full max-w-5xl text-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber-300 sm:text-sm sm:tracking-[0.22em]">
                Japan Fulfillment &amp; 3PL | Osaka, Japan
              </p>
              <h1 className="mx-auto mt-5 max-w-5xl text-[clamp(2.05rem,9vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.045em] sm:mt-7 sm:text-6xl lg:text-7xl">
                Store in Japan.
                <span className="mt-1 block text-amber-400">Ship Locally.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-sm leading-7 text-white/85 sm:mt-7 sm:text-lg sm:leading-9">
                Keep your inventory in Osaka and ship orders across Japan. A responsive local team for ecommerce, gift kits and bulk shipping.
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-xs font-semibold leading-6 text-amber-200 sm:text-sm">
                Quick replies. Prompt action.
              </p>
              <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:justify-center">
                <a
                  href="/international/contact"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 shadow-lg transition hover:bg-amber-400 sm:px-8"
                >
                  Request a Japan Logistics Quote
                </a>
                <a
                  href="#services"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 bg-black/20 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10 sm:px-8"
                >
                  Explore Our Services
                </a>
              </div>
              <p className="mt-5 text-xs leading-6 text-white/65">
                English inquiries welcome · One-time and ongoing projects
              </p>
            </div>
          </div>
        </section>

        <MetricsBar language="en" />
        <section id="local-fulfillment" className={`${section} bg-white`}>
          <div className={container}>
            <p className={label}>LOCAL INVENTORY</p>
            <h2 className={heading}>A shorter route to your customers.</h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-zinc-600">Instead of sending every order from overseas, consolidate inventory in Japan. Local stock may reduce repeated international freight, shorten delivery times and simplify returns.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <article className="rounded-xl border border-zinc-200 p-5"><h3 className="font-bold">Direct international shipping</h3><p className="mt-3 text-sm leading-7 text-zinc-600">Overseas warehouse → international parcel and applicable customs processing for each order → customer in Japan.</p></article>
              <article className="rounded-xl border border-amber-300 bg-amber-50 p-5"><h3 className="font-bold">GAMI local fulfillment</h3><p className="mt-3 text-sm leading-7 text-zinc-700">Consolidated inbound shipment → Osaka inventory → domestic shipping to customers.</p></article>
            </div>
            <p className="mt-4 text-xs leading-6 text-zinc-500">Savings and delivery times depend on total import, storage, handling and shipping costs. Customs and importer responsibilities must be agreed separately.</p>
          </div>
        </section>
        <section id="services" className={section}>
          <div className={container}>
            <p className={label}>OUR SERVICES</p><h2 className={heading}>Your logistics in Japan.</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map(item => <article key={item.title} id={item.id} className="scroll-mt-24 overflow-hidden rounded-xl border border-zinc-200 bg-white">
                {<figure><Image src={`/images/${item.image}`} alt={`${item.title} illustration`} width={1536} height={1024} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[16/9] w-full object-cover" /><figcaption className="px-4 pt-2 text-[10px] text-zinc-500">{item.image.startsWith("gami-") ? "AI-generated service illustration" : "Service illustration"}</figcaption></figure>}
                <div className="p-5"><h3 className="text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{item.body}</p></div>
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
            <p className="text-xs font-bold tracking-widest text-amber-400">WHY GAMI</p><h2 className={heading}>Quick replies.<br /><span className="text-amber-400">Prompt action.</span></h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {[["Responsive team", "Direct communication with the people handling your products."], ["Flexible operations", "From small inventory to high-volume projects, we plan around your needs."], ["365-day dispatch", "Weekend and holiday shipping arrangements under agreed operating conditions."]].map(([title,body]) => <article key={title}><h3 className="font-bold text-amber-300">{title}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{body}</p></article>)}
            </div>
          </div>
        </section>
        <section id="case-studies" className={section}>
          <div className={container}>
            <p className={label}>CUSTOMER STORIES</p><h2 className={heading}>Practical results.</h2>
            <p className="mt-3 text-xs text-zinc-500">Swipe or scroll to explore five customer stories.</p>
            <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" role="region" aria-label="Customer stories" tabIndex={0}>
              {caseStudies.map(item => <article id={`case-${item.id}`} key={item.id} className="w-[85%] shrink-0 snap-start overflow-hidden rounded-xl border border-zinc-200 bg-white sm:w-[48%] lg:w-[32%]">
                <figure><Image src={item.image} alt={item.alt} width={1536} height={1024} sizes="(max-width: 640px) 85vw, (max-width: 1024px) 48vw, 32vw" className="aspect-[16/9] w-full object-cover" /><figcaption className="px-4 pt-2 text-[10px] text-zinc-500">Illustrative image</figcaption></figure>
                <div className="p-5"><p className="text-xs font-bold text-amber-700">{item.industry}</p><h3 className="mt-2 text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-zinc-600">{item.summary}</p><details className="mt-3"><summary className="cursor-pointer text-sm font-bold text-amber-800">Read the story</summary>{item.paragraphs.map(p => <p key={p} className="mt-3 text-sm leading-7 text-zinc-600">{p}</p>)}</details></div>
              </article>)}
            </div>
            <p className="mt-2 text-xs text-zinc-500">Anonymized cases. Results and delivery times depend on individual conditions.</p>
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
                    Every shipment matters, no matter the size.
                  </p>

                  <p className="mt-3 text-sm leading-8 text-zinc-600">
                    We approach every project with care and
                    responsibility, from small shipments to
                    large-scale fulfillment operations.
                    Our goal is to be a logistics partner
                    you can always count on.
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
                    Great service starts with great communication.
                  </p>

                  <p className="mt-3 text-sm leading-8 text-zinc-600">
                    We believe in clear communication,
                    attention to detail, and flexible solutions.
                    Even if your plans are still taking shape,
                    we&apos;re here to help you find
                    the right approach.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section id="warehouse" className={`${section} bg-white`}>
          <div className={`${container} grid gap-6 lg:grid-cols-2 lg:items-center`}>
            <div><p className={label}>GAMI OSAKA BASE</p><h2 className={heading}>Your local base in Osaka.</h2><p className="mt-4 text-sm leading-7 text-zinc-600">Our own warehouse in Moriguchi, Osaka, supported by independent partners in Fukuoka and Kobe as needed.</p><address className="mt-4 text-sm not-italic leading-7">1-8-18 Dainichicho, Moriguchi<br />Osaka 570-0003, Japan</address><p className="mt-4 text-xs leading-6 text-zinc-500">GAMI holds Type I Freight Forwarding Business registration. Import and export coordination is available through appropriate partners.</p></div>
            <figure><Image src="/images/seo-warehouse-moriguchi.webp" alt="GAMI Osaka warehouse exterior" width={1536} height={1024} sizes="(max-width: 1024px) 100vw, 50vw" className="aspect-[4/3] w-full rounded-xl object-cover" /><figcaption className="mt-2 text-xs text-zinc-500">GAMI OSAKA BASE exterior</figcaption></figure>
          </div>
        </section>
        <section id="faq" className={section}>
          <div className={container}><p className={label}>FAQ</p><h2 className={heading}>Frequently asked questions.</h2><div className="mt-5 space-y-2">{faq.map(item => <details key={item.q} className="rounded-xl border border-zinc-200 bg-white p-4"><summary className="cursor-pointer text-sm font-bold leading-7">{item.q}</summary><p className="mt-3 text-sm leading-7 text-zinc-600">{item.a}</p></details>)}</div></div>
        </section>
        <section className={`${section} bg-zinc-950 text-center text-white`}>
          <div className={container}><p className="text-xs font-bold tracking-widest text-amber-400">COST &amp; SPEED</p><h2 className={heading}>Let&apos;s discuss your Japan project.</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-300">Looking to improve costs or delivery speed? Share your requirements and any existing quote, if available. We can prepare a comparable proposal based on your logistics needs.</p><a href={contact} className={`${button} mt-6`}>Request a Logistics Quote →</a></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
