import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MetricsBar } from "@/components/metrics-bar"

export const metadata: Metadata = {
  title: { absolute: "Japan Fulfillment & 3PL | Local Inventory, Kitting & Shipping | GAMI" },
  description:
    "Store inventory in Japan and ship locally with GAMI in Osaka. Small-product fulfillment, inspection, gift packing, kitting, product photography, bulk shipping and import/export coordination. One-time and ongoing projects welcome.",
  keywords: [
    "Japan fulfillment", "Japan 3PL", "Japan warehousing", "Japan shipping partner",
    "fulfillment services Japan", "Japan pick and pack", "Japan domestic shipping",
    "Japan logistics partner", "Japan PR kit fulfillment", "Japan bulk mailing",
    "Osaka fulfillment center", "Japan ecommerce fulfillment",
    "Japan local inventory", "Japan gift fulfillment", "Japan kitting services",
    "Japan returns handling", "Japan product photography", "Japan import logistics",
  ],
  alternates: {
    canonical: "https://www.gamigami.net/international",
    languages: {
      en: "https://www.gamigami.net/international",
      ja: "https://www.gamigami.net/",
      "x-default": "https://www.gamigami.net/international",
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

const services = [
  {
    number: "01",
    image: "seo-warehouse-interior-nesting.webp",
    title: "Warehousing",
    body:
      "Flexible inventory storage at our own warehouse in Osaka, supporting international brands entering or expanding in Japan.",
  },
  {
    number: "02",
    image: "seo-section-365-fulfillment.webp",
    title: "Fulfillment",
    body:
      "Order handling, picking, packing and shipping for day-to-day ecommerce and business fulfillment operations.",
  },
  {
    number: "03",
    image: "seo-case-inspection.webp",
    title: "Inspection & Labeling",
    body:
      "Product inspection, labeling, repacking, inserts, kitting and detailed value-added logistics services.",
  },
  {
    number: "04",
    image: "seo-section-japan-fulfillment.webp",
    title: "Nationwide Shipping",
    body:
      "Domestic shipping throughout Japan, coordinated from our Osaka base and supported by our logistics network.",
  },
  {
    number: "05",
    image: "seo-section-education-kitting.webp",
    title: "Educational Materials",
    body: "Collating course materials, assembling kits, adding inserts and shipping to learners or distributing brochures in specified quantities to schools and learning centers.",
  },
  {
    number: "06",
    image: "seo-section-cardboard-supply.webp",
    title: "Packaging Materials",
    body: "Competitive cardboard box pricing through a nearby packaging partner. Box-only orders are welcome for delivery in Osaka and neighboring prefectures. Share your specifications, current unit price and order quantity for a comparable quote.",
  },  {
    number: "07",
    image: "seo-case-inspection.webp",
    title: "Cosmetics & Beauty Products",
    body: "Container and product inspection, kitting, gift sets, packing and domestic shipping. A partner company operating within the same Osaka warehouse holds the relevant cosmetics manufacturing license. We review regulated work with that company before confirming availability.",
  },

  { number: "08", image: "seo-section-education-kitting.webp", title: "Gift Packing & Kitting", body: "Gift boxes, PR kits, promotional sets, inserts and recipient-specific packing. Assembly-only projects and shipping-inclusive projects are both welcome." },
  { number: "09", image: null, title: "Product Photography", body: "Product photography for ecommerce and product listings can be arranged alongside inspection, storage and shipping. Scope, number of images and delivery format are agreed individually." },
  { number: "10", image: null, title: "Import & Export Coordination", body: "We discuss consolidated inbound shipments, export arrangements and domestic inventory planning with appropriate logistics partners. Customs, importer responsibilities and regulated goods are confirmed separately." },
  { number: "11", image: null, title: "Returns & Replacement Fulfillment", body: "Local returns receiving, inspection and replacement shipping from Japan-based inventory can be arranged under an agreed scope. Special products and disposal or overseas returns require separate review." },
]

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

const strengths = [
  {
    title: "Flexible Start",
    body:
      "We welcome inquiries from growing brands with smaller inventory volumes, as well as companies planning larger logistics projects.",
  },
  {
    title: "One-Stop Operations",
    body:
      "Warehousing, inspection, labeling, packing and domestic shipping can be coordinated through one logistics partner.",
  },
  {
    title: "365-Day Fulfillment",
    body:
      "Keep dispatch moving through weekends, public holidays and the New Year period. We agree on operating days, cutoffs, staffing and fees for your project in advance.",
  },
  {
    title: "Hands-On Support",
    body:
      "Our strengths include detailed manual work such as inspection, inserts, labeling, kitting and customized packing.",
  },
]

const projectCapabilities = [
  {
    title: "Storage & Pick/Pack",
    body:
      "Inventory storage, order picking, packing, shipment preparation and domestic delivery coordination.",
  },
  {
    title: "Inspection & Kitting",
    body:
      "Product inspection, labeling, inserts, set assembly, repacking and quality checks.",
  },
  {
    title: "Bulk Mailing Projects",
    body:
      "Large-volume packing, promotional inserts, campaign dispatch and shipping coordination.",
  },
]

const industries = [
  "E-commerce",
  "Fashion & Apparel",
  "Beauty & Cosmetics",
  "Small Consumer Goods",
  "Imported Products",
  "Trading Cards & Collectibles",
  "Gifts & Promotional Merchandise",
  "Logistics Companies & Printing Businesses",
  "Startups",
  "International Brands",
  "Schools & Learning Centers",
  "Online Courses & Seminars",
]

const steps = [
  {
    step: "01",
    title: "Tell Us About Your Business",
    body:
      "Share your product details, expected inventory, order volume and plans for the Japanese market.",
  },
  {
    step: "02",
    title: "Build Your Japan Logistics Plan",
    body:
      "We review warehousing, fulfillment, inspection, packing, shipping and any special requirements.",
  },
  {
    step: "03",
    title: "Receive Your Products in Japan",
    body:
      "Your products are delivered to the agreed receiving location, with our Osaka warehouse serving as the main logistics base.",
  },
  {
    step: "04",
    title: "Start Shipping Across Japan",
    body:
      "We coordinate fulfillment and domestic shipping according to the agreed operating plan.",
  },
]

const faq = [
  { q: "Why store inventory in Japan instead of shipping each order from overseas?", a: "Consolidated imports and local inventory may reduce repeated international freight, shorten delivery times and make local returns easier. We compare total costs including inbound freight, import charges, storage, processing and domestic shipping based on your project." },
  { q: "Can GAMI act as the importer of record or handle customs clearance?", a: "Import and export arrangements can be discussed with appropriate logistics partners. The importer of record, customs broker, Incoterms, duties, taxes and product compliance responsibilities must be agreed individually before shipment. GAMI does not automatically assume these responsibilities." },
  { q: "Can we outsource only inspection, gift packing or kitting?", a: "Yes. One-time manual work, inspection, labeling, gift packing and assembly-only projects are welcome, without an ongoing storage or fulfillment commitment." },
  { q: "Can you handle large quantities of small products?", a: "Yes, we welcome high-volume inquiries for small products, including campaigns and bulk mailings. Capacity, quality requirements and deadlines are reviewed before acceptance." },
  { q: "Can you handle local returns and replacements?", a: "We can discuss receiving returns, checking items and sending replacement products from local stock. Handling of defective or regulated products, disposal and overseas return shipments requires a separate review." },
  { q: "Can you record serial numbers and work with our order system?", a: "We can discuss outbound serial-number recording, shipment tracking, CSV exchange or agreed customer-system workflows. Compatibility, full inbound-to-outbound traceability and any integration costs must be reviewed separately." },
  { q: "Do you offer product photography?", a: "Yes. Product photography can be requested alongside logistics services. Please share the intended use, number of shots and delivery requirements for a quotation." },
  {
    q: "Can you inspect and assemble cosmetics and beauty product sets?",
    a: "Yes. We can discuss container inspection, appearance and quantity checks, kitting, gift sets, packing and domestic shipping. A partner company operating within the same Osaka warehouse holds the relevant cosmetics manufacturing license. We confirm whether regulated work can be handled under that company’s license before accepting the project.",
  },
  {
    q: "Can you arrange transport for our logistics project?",
    a: "Yes. Through our carrier network and Type I Freight Forwarding Business registration, we can discuss domestic transport supporting your logistics project. Availability and pricing depend on the route, dates, cargo and handling conditions.",
  },
  {
    q: "Do we need to share our current logistics costs?",
    a: "No. Current fees, unit prices and target budgets are optional. Sharing them, including whether tax, tolls and handling are included, helps us prepare a comparable quote. You can still request a quote without providing pricing.",
  },
  {
    q: "Can you prepare and ship course materials?",
    a: "Yes. We can discuss storage, collation, course-specific kits, inserts, packing and domestic shipping to learners or learning centers. Printed materials can be delivered directly from your printing company to the agreed receiving location.",
  },
  {
    q: "Can we request a quotation for cardboard boxes only?",
    a: "Yes. Box-only orders are available for Osaka and neighboring prefectures, subject to delivery location and quantity. We offer competitive pricing through a nearby cardboard supplier. Share total dimensions (length + width + height), strength, color, quantity, timing and delivery location. Your current unit price and a product URL are helpful if available, but optional.",
  },
  {
    q: "Can international companies contact GAMI directly?",
    a:
      "Yes. International brands and companies are welcome to contact us directly about logistics and fulfillment operations in Japan.",
  },
  {
    q: "Can you support a small launch in Japan?",
    a:
      "Yes. We can discuss flexible logistics arrangements for brands starting with smaller inventory or order volumes.",
  },
  {
    q: "Where is your main warehouse located?",
    a:
      "Our main warehouse, GAMI OSAKA BASE, is located at 1-8-18 Dainichicho, Moriguchi, Osaka, Japan. It is our own facility with approximately 100 tsubo of warehouse space.",
  },
  {
    q: "Do you have logistics partners outside Osaka?",
    a:
      "Yes. Our Osaka-based operations are supported by partner companies in Fukuoka and Kobe. The operational arrangement depends on each project's requirements.",
  },
  {
    q: "Can you ship throughout Japan?",
    a:
      "Yes. We support domestic shipping to destinations throughout Japan, subject to the agreed shipping method and service conditions.",
  },
  {
    q: "Can you handle labeling, inspection and repacking?",
    a:
      "Yes. We provide detailed value-added services including inspection, labeling, packing, inserts, kitting and repacking.",
  },
  {
    q: "Can you provide fulfillment 365 days a year, including New Year holidays?",
    a:
      "Yes. We offer 365-day fulfillment arrangements, including weekends, public holidays and the New Year period. Dispatch days, order cutoffs, staffing, same-day dispatch conditions and fees are agreed for each project. This does not mean 24-hour operations or guaranteed delivery every day; carrier schedules and destination conditions also apply.",
  },
  {
    q: "Can we contact you before our Japan launch is finalized?",
    a:
      "Absolutely. We welcome early inquiries so we can discuss your logistics requirements before your Japan market entry.",
  },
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

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
}

function SectionImage({ src, alt, dark = false }: { src: string; alt: string; dark?: boolean }) {
  return <figure className="mt-7 overflow-hidden rounded-2xl"><img decoding="async" src={`/images/${src}`} alt={alt} width={1536} height={1024} loading="lazy" className="aspect-[16/9] w-full object-cover" /><figcaption className={`pt-2 text-[11px] leading-6 ${dark ? "text-white/60" : "text-zinc-500"}`}>Service illustration.</figcaption></figure>
}

export default function InternationalPage() {
  return (
    <div
      lang="en"
      className="min-h-screen overflow-x-hidden bg-white text-zinc-950"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData),
        }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(logisticsServiceStructuredData),
        }}
      />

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
                Consolidate inventory in our Osaka warehouse instead of shipping every order from overseas. Inspection, kitting, gift packing and domestic fulfillment for small products — from one-time projects to ongoing ecommerce operations.
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-xs font-semibold leading-6 text-amber-200 sm:text-sm">
                365-day dispatch arrangements available, including weekends and holidays.
                Terms and carrier schedules are agreed in advance.
              </p>
              <div className="mx-auto mt-8 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-none sm:flex-row sm:justify-center">
                <Link
                  href="/international/contact"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 shadow-lg transition hover:bg-amber-400 sm:px-8"
                >
                  Request a Japan Logistics Quote
                </Link>
                <a
                  href="#international-projects"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/40 bg-black/20 px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-white/10 sm:px-8"
                >
                  See What We Can Handle
                </a>
              </div>
              <p className="mt-5 text-xs leading-6 text-white/65">
                English inquiries welcome · Small products · One-time and ongoing projects
              </p>
            </div>
          </div>
        </section>

        <MetricsBar language="en" />

        {/* LOCAL INVENTORY MODEL */}
        <section id="local-fulfillment" aria-labelledby="local-fulfillment-title" className="scroll-mt-24 bg-zinc-950 py-14 text-white sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400">Your Local Logistics Base in Japan</p>
            <h2 id="local-fulfillment-title" className="mt-4 text-[clamp(1.9rem,6vw,3.5rem)] font-bold leading-tight">Import in bulk.<br /><span className="text-amber-400">Store in Japan. Ship locally.</span></h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-300 sm:text-base">Why send every order to Japan from an overseas warehouse? Consolidate shipments into Japan, hold inventory at GAMI OSAKA BASE and dispatch domestic orders as they arrive. Local stock can help reduce repeated international shipping costs, shorten delivery times and simplify returns and replacements.</p>
            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-7">
                <p className="text-xs font-bold tracking-widest text-zinc-400">DIRECT CROSS-BORDER SHIPPING</p>
                <h3 className="mt-3 text-xl font-bold">An international parcel for every order</h3>
                <ol className="mt-5 space-y-2">
                  {["Overseas warehouse", "International shipping for each order", "Individual customs processing where applicable", "Customer in Japan"].map((step, i) => <li key={step} className="rounded-xl border border-white/10 bg-black/30 p-4 text-sm leading-6"><span className="mr-2 text-zinc-400">0{i + 1}</span>{step}</li>)}
                </ol>
                <p className="mt-4 text-sm leading-7 text-zinc-400">Repeated international freight, potential customs delays and more complex overseas returns.</p>
              </article>
              <article className="rounded-2xl border border-amber-500/60 bg-amber-500/10 p-5 sm:p-7">
                <p className="text-xs font-bold tracking-widest text-amber-400">GAMI JAPAN FULFILLMENT</p>
                <h3 className="mt-3 text-xl font-bold">Consolidated inbound. Local delivery.</h3>
                <ol className="mt-5 space-y-2">
                  {["Consolidated shipment and agreed import clearance", "GAMI OSAKA BASE — storage and inventory", "Inspection, labeling, kitting, packing and photography", "Domestic shipping to customers in Japan"].map((step, i) => <li key={step} className="rounded-xl border border-amber-500/25 bg-black/30 p-4 text-sm leading-6"><span className="mr-2 font-bold text-amber-400">0{i + 1}</span>{step}</li>)}
                </ol>
                <p className="mt-4 text-sm leading-7 text-amber-200">One local logistics partner for inventory, fulfillment and agreed return handling.</p>
              </article>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[ ["Cost efficiency", "Compare consolidated freight, customs, storage, handling and domestic delivery costs."], ["Faster local dispatch", "Ship available inventory without waiting for overseas transit on every order."], ["Local returns", "Arrange receiving and replacement shipments under agreed conditions."], ["Inventory visibility", "Discuss inventory reports, shipment tracking and outbound serial-number recording where required."] ].map(([title, body]) => <article key={title} className="rounded-xl border border-white/15 p-5"><h3 className="font-bold text-amber-300">{title}</h3><p className="mt-2 text-sm leading-7 text-zinc-300">{body}</p></article>)}
            </div>
            <p className="mt-5 text-xs leading-6 text-zinc-400">Actual savings and delivery times depend on product characteristics, order volume, import costs, inventory turnover, carrier terms and other conditions. Customs clearance, importer of record, duties, taxes and regulated product requirements must be agreed before shipment. GAMI coordinates with appropriate partners where necessary.</p>
            <Link href="/international/contact" className="mt-7 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400 sm:w-auto">Request a Japan Fulfillment Cost Comparison →</Link>
          </div>
        </section>

        {/* PAGE NAVIGATION */}
        <nav aria-label="Page navigation" className="border-b border-zinc-200 bg-white"><div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-4 sm:px-6 lg:px-12">{[["#local-fulfillment", "Local inventory"], ["#international-projects", "Project fulfillment"], ["#services", "Services"], ["#gift-kitting", "Gift packing"], ["#shipping-size", "Shipping sizes"], ["#operations-365", "365 days"], ["#case-studies", "Case studies"], ["#why-gami", "Why GAMI"], ["#faq", "FAQ"]].map(([href, title]) => <a key={href} href={href} className="inline-flex min-h-[44px] items-center rounded-full border border-zinc-200 px-3 py-2 text-xs font-bold text-zinc-700 hover:border-amber-400 hover:bg-amber-50">{title}</a>)}</div></nav>


        {/* INTERNATIONAL PROJECT SUPPORT — AD LANDING SECTION */}
        <section id="international-projects" className="bg-white py-16 text-zinc-950 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                One-Time Projects &amp; Ongoing Fulfillment
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Your Project in Japan.
                <span className="mt-2 block text-amber-700">Our Local Logistics Team.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-zinc-600">
                You do not need a long-term warehouse contract to talk to us.
                From a single promotional campaign to thousands of individual
                shipments, GAMI helps overseas businesses coordinate practical
                logistics work in Japan.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  number: "01",
                  title: "One-Time Logistics Projects",
                  body: "A product launch, a special shipment or a short-term campaign? Discuss a project-based solution without committing to ongoing fulfillment."
                },
                {
                  number: "02",
                  title: "Bulk Mailing & Distribution",
                  body: "Plan high-volume individual shipments to recipients throughout Japan, including campaign materials, merchandise and customer deliveries."
                },
                {
                  number: "03",
                  title: "PR Kits & Media Shipping",
                  body: "Receive goods, assemble promotional kits, prepare recipient-specific packages and coordinate domestic deliveries to media or creators."
                },
                {
                  number: "04",
                  title: "Inspection, Kitting & Repacking",
                  body: "Sorting, product checks, inserts, labeling, custom packing and repacking for projects that need careful hands-on work."
                },
                {
                  number: "05",
                  title: "Warehousing & Fulfillment",
                  body: "Storage, picking, packing and nationwide dispatch for international businesses needing ongoing logistics operations in Japan."
                },
                {
                  number: "06",
                  title: "Japan Market Entry Logistics",
                  body: "Discuss how to receive inventory, prepare products and establish a local shipping workflow before or after entering Japan."
                }
              ].map((item) => (
                <article key={item.number} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-7">
                  <span className="text-sm font-bold text-amber-700">{item.number}</span>
                  <h3 className="mt-4 text-xl font-bold leading-snug">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-zinc-600">{item.body}</p>
                </article>
              ))}
            </div>

            <div className="mt-12 rounded-3xl bg-zinc-950 px-6 py-12 text-center text-white sm:px-12 sm:py-16">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                Flexible Japan Logistics Support
              </p>
              <h2 className="mx-auto mt-5 max-w-3xl text-2xl font-bold leading-tight sm:text-4xl">
                Not Every Project Fits a Standard Fulfillment Model.
              </h2>
              <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-white/75">
                Tell us what you need to accomplish in Japan. Our team will
                review the volume, timeline, handling requirements and delivery
                destinations, then discuss a practical approach.
              </p>
              <Link
                href="/international/contact"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-amber-500 px-8 py-4 text-sm font-bold text-zinc-950 transition hover:bg-amber-400"
              >
                Discuss Your Japan Project
              </Link>
              <p className="mt-5 text-xs leading-6 text-white/60">
                English logistics inquiries welcome. Scope, feasibility, schedules and pricing
                are confirmed individually. Import and customs arrangements
                must be agreed separately.
              </p>
            </div>
          </div>
        </section>



        {/* SERVICES */}
        <section
          id="services"
          className="scroll-mt-24 bg-zinc-100 py-16 sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Services
              </p>

              <h2 className="mt-4 text-[2rem] font-bold leading-[1.2] tracking-[-0.04em] sm:text-5xl">
                Everything you need
                <br className="sm:hidden" /> to fulfill in Japan.
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-zinc-600 sm:text-base">
                One logistics partner for your Japanese operations.
              </p>
            </div>

            <p className="mt-5 text-center text-xs text-zinc-500">Images illustrate our services.</p>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <article
                  key={service.number}
                  className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm sm:p-7"
                >
                  {service.image ? (
                    <figure className="mb-5"><img decoding="async" src={`/images/${service.image}`} alt={`${service.title} illustration`} width={480} height={320} loading="lazy" className="aspect-[3/2] w-full rounded-2xl object-cover" /><figcaption className="mt-2 text-[11px] text-zinc-500">Service illustration.</figcaption></figure>
                  ) : (
                    <div className="mb-5 flex aspect-[3/2] items-center justify-center rounded-2xl bg-zinc-950 p-5 text-center text-lg font-bold text-amber-300">{service.title}</div>
                  )}
                  <p className="text-sm font-bold text-amber-600">
                    {service.number}
                  </p>

                  <h3 className="mt-5 text-xl font-bold tracking-[-0.02em]">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-zinc-600">
                    {service.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* GIFT KITTING AND PHOTOGRAPHY */}
        <section id="gift-kitting" className="scroll-mt-24 bg-white py-14 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Gift Fulfillment &amp; Value-Added Services</p>
            <h2 className="mt-4 text-[clamp(1.8rem,5vw,3rem)] font-bold leading-tight">More than pick and pack.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">Outsource the manual work your products need before reaching customers. Inspection-only, assembly-only and other one-time tasks are welcome without a long-term storage or shipping commitment.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[["Gift boxes & seasonal gifts", "Product assortments, gift packaging and message-card inserts."], ["PR kits & creator mailings", "Promotional kits, branded inserts and recipient-specific packages."], ["Collectibles & merchandise", "Trading cards, character goods, limited editions and campaign sets."], ["Labeling & inspection", "Appearance checks, sorting, labeling, tagging, bagging and repacking."], ["Subscription boxes", "Recurring set assembly and scheduled domestic fulfillment."], ["Product photography", "Product images for ecommerce listings, coordinated with other logistics work as requested."]].map(([title, body]) => <article key={title} className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5"><h3 className="font-bold text-zinc-950">{title}</h3><p className="mt-3 text-sm leading-7 text-zinc-600">{body}</p></article>)}
            </div>
            <p className="mt-5 text-xs leading-6 text-zinc-500">Packaging specifications, photography scope and regulated processing are reviewed before quotation.</p>
            <Link href="/international/contact" className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400 sm:w-auto">Discuss Your Gift or Kitting Project →</Link>
          </div>
        </section>
        <section id="shipping-size" className="scroll-mt-24 bg-amber-50 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Small-Product Specialists</p>
            <h2 className="mt-4 text-[clamp(1.8rem,5vw,3rem)] font-bold leading-tight">Small products. Large-volume projects welcome.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-700">We focus on compact products and parcels up to the Japanese 100-size category, including high-volume campaigns and ongoing ecommerce fulfillment. Thousands or tens of thousands of units can be discussed based on capacity, timing and handling requirements.</p>
            <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{["Nekopos", "Yu-Packet", "60 size", "80 size", "100 size"].map(item => <div key={item} className="rounded-xl border border-amber-200 bg-white p-4 text-center text-sm font-bold">{item}</div>)}</div>
            <p className="mt-4 text-xs leading-6 text-zinc-600">Parcel categories refer to packed dimensions; carrier-specific limits, weight, contents and service availability must be confirmed. Oversized and heavy goods are not our main focus.</p>
          </div>
        </section>

        {/* 365-DAY FULFILLMENT */}
        <section id="operations-365" aria-labelledby="operations-365-title" className="scroll-mt-24 bg-amber-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">365-Day Fulfillment</p>
            <h2 id="operations-365-title" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Your business keeps moving.<br />Your fulfillment should, too.</h2>
            <SectionImage src="seo-section-365-fulfillment.webp" alt="Order preparation and dispatch throughout the year" />
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">Weekend orders and holiday demand should be part of your fulfillment plan. GAMI offers 365-day operating arrangements, including weekends, public holidays and the New Year period, with the dispatch schedule and working conditions agreed in advance.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-3">{[
              ["Reduce waits for the next business day", "Coordinate dispatch days around your ecommerce, course materials or beauty product business."],
              ["Plan beyond the holiday calendar", "Agree on order cutoffs, expected volumes and staffing before weekends, peak periods and New Year holidays."],
              ["A small team, close to your operations", "Direct communication, careful kitting and packing, and practical suggestions support more than dispatch alone."],
            ].map(([title,body])=><article key={title} className="rounded-2xl border border-amber-200 bg-white p-6"><h3 className="font-bold leading-7">{title}</h3><p className="mt-3 text-sm leading-8 text-zinc-600">{body}</p></article>)}</div>
            <Link href="/international/contact?inquiry=operations-365" className="mt-7 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">Discuss 365-Day Fulfillment →</Link>
            <p className="mt-4 max-w-3xl text-xs leading-6 text-zinc-600">Operating days, cutoffs, same-day dispatch conditions, staffing and fees are agreed for each project. 365-day arrangements do not mean 24-hour operations or guaranteed delivery every day. Carrier schedules and destination conditions also apply.</p>
          </div>
        </section>

        {/* OSAKA LEAD TIME ADVANTAGE */}
        <section id="osaka-leadtime" aria-labelledby="leadtime-title" className="scroll-mt-24 bg-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-12">
            <div><p className="text-xs font-bold uppercase tracking-widest text-amber-700">The Osaka Advantage</p><h2 id="leadtime-title" className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">A shorter path<br />to your customers.</h2><p className="mt-5 text-sm leading-8 text-zinc-600">Osaka is well positioned for next-day delivery to many destinations from Kyushu to Kanto. Combined with same-day dispatch under an agreed operating plan, this can reduce the time between an order and its arrival.</p><p className="mt-3 text-sm leading-8 text-zinc-600">Earlier arrival can help customers feel reassured and improve their purchasing experience. Choose a dispatch base around your delivery destinations, even if your business or suppliers are based elsewhere.</p><ol className="mt-6 space-y-3">{[["Receive shipping instructions","Agree on volumes, packing requirements and order cutoffs."],["Dispatch from Osaka","Coordinate inspection, kitting, packing and same-day dispatch under the agreed conditions."],["Next-day routes from Kyushu to Kanto","Arrange delivery to eligible destinations using the selected carrier and service."]].map(([title,body],i)=><li key={title} className="rounded-xl border border-amber-200 bg-amber-50 p-4"><h3 className="text-sm font-bold">0{i+1} · {title}</h3><p className="mt-2 text-xs leading-6 text-zinc-600">{body}</p></li>)}</ol><Link href="/international/contact" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">Discuss Delivery Times &amp; Dispatch →</Link></div>
            <figure className="min-w-0"><Image src="/images/osaka-leadtime-map-en-v2.png" alt="Illustrative routes from Osaka to Kyushu, Chugoku, Shikoku, Chubu and Kanto" width={2400} height={2000} sizes="(max-width: 1024px) 100vw, 50vw" className="h-auto w-full rounded-2xl border border-amber-200" /><figcaption className="mt-3 text-xs leading-6 text-zinc-600">Illustrative routes, not guaranteed delivery coverage. Transit times vary by carrier, destination, cutoff, service and island restrictions. Road conditions, weather and peak demand may cause delays.</figcaption></figure>
          </div>
        </section>

        {/* INTRO */}
        <section className="py-16 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                  Your Gateway to Japan
                </p>

                <h2 className="mt-4 text-[2rem] font-bold leading-[1.18] tracking-[-0.04em] sm:text-5xl">
                  Sell in Japan.
                  <br />
                  We handle the logistics.
                </h2>
              </div>

              <div>
                <SectionImage src="seo-section-japan-fulfillment.webp" alt="Receiving inventory and preparing domestic fulfillment in Japan" />
                <p className="text-[15px] leading-8 text-zinc-600 sm:text-base sm:leading-9">
                  Expanding into Japan should not require
                  building your own logistics operation
                  from day one. GAMI supports international
                  brands through its Osaka-based warehouse
                  and fulfillment operations.
                </p>

                <p className="mt-5 text-[15px] leading-8 text-zinc-600 sm:text-base sm:leading-9">
                  Send your inventory to Japan and let
                  our team coordinate storage, inspection,
                  labeling, packing and domestic shipping
                  while you focus on sales, marketing
                  and growing your brand.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* WHY GAMI */}
        <section
          id="why-gami"
          className="scroll-mt-24 bg-zinc-950 py-16 text-white sm:py-28"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                  Why GAMI
                </p>

                <h2 className="mt-4 text-[2rem] font-bold leading-[1.2] tracking-[-0.04em] sm:text-5xl">
                  A flexible partner
                  <br />
                  on the ground in Japan.
                </h2>

                <SectionImage src="seo-section-logistics-team.webp" alt="Hands-on coordination between a customer and logistics team" dark />
                <p className="mt-6 max-w-lg text-sm leading-8 text-white/65 sm:text-base">
                  Our Osaka warehouse serves as the
                  operational foundation for flexible
                  fulfillment, supported by trusted
                  logistics partners when needed.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {strengths.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6"
                  >
                    <h3 className="text-xl font-bold text-amber-300">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-white/65">
                      {item.body}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATIONAL MATERIALS */}
        <section id="educational-logistics" aria-labelledby="educational-title" className="scroll-mt-24 bg-zinc-950 py-16 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-12">
            <div><p className="text-xs font-bold uppercase tracking-widest text-amber-300">Educational Materials</p><h2 id="educational-title" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">Focus on your classes.<br />We prepare and ship the materials.</h2><p className="mt-5 text-sm leading-8 text-white/75">From course workbooks to brochures, we can coordinate storage, collation, folded inserts, kitting and packing. Ship to individual learners or distribute specified quantities to schools and learning centers.</p><Link href="/international/contact?inquiry=education" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">Discuss Educational Materials →</Link></div>
            <div><SectionImage src="seo-section-education-kitting.webp" alt="Collating course workbooks and preparing learning kits" dark /></div>
          </div>
        </section>

        {/* COSMETICS & CHARTER TRANSPORT */}
        <section aria-labelledby="specialist-services-title" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Specialist Services</p>
            <h2 id="specialist-services-title" className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Detailed product handling.<br />Supporting logistics services.</h2>
            <div className="mt-9 grid gap-6 lg:grid-cols-2">
              <article id="beauty-logistics" className="scroll-mt-24 rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8">
<SectionImage src="seo-case-inspection.webp" alt="Cosmetic container inspection and kitting" />
                <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Cosmetics &amp; Beauty</p>
                <h3 className="mt-4 text-2xl font-bold leading-tight">Inspection, kitting and dispatch for beauty products.</h3>
                <p className="mt-4 text-sm leading-8 text-zinc-600">GAMI works alongside A-produce Co., Ltd., a partner company operating within the same Osaka warehouse that holds a cosmetics manufacturing license. We discuss container and product inspection, quantity and SKU checks, set assembly, gift kits, packing and domestic shipping according to the required scope.</p>
                <p className="mt-3 text-sm leading-8 text-zinc-600">Share the products, quantity, inspection criteria and deadline. We coordinate the requested work with our operations team and confirm the appropriate operating company and applicable license scope before accepting regulated work.</p>
                <Link href="/international/contact?inquiry=beauty" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">Discuss Cosmetics &amp; Beauty Work →</Link>
              </article>
              <article id="charter-transport" className="scroll-mt-24 rounded-3xl bg-zinc-950 p-6 text-white sm:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-amber-300">Supporting Domestic Transport</p>
                <h3 className="mt-4 text-2xl font-bold leading-tight">Transport to support your fulfillment project.</h3>
                <p className="mt-4 text-sm leading-8 text-white/75">Our Type I Freight Forwarding Business registration and carrier network support inventory collection, warehouse deliveries and other transport associated with fulfillment projects.</p>
                <p className="mt-3 text-sm leading-8 text-white/75">Tell us the pickup and delivery locations, dates, cargo dimensions and weight, preferred vehicle and loading conditions. Current freight rates and target budgets are welcome but optional.</p>
                <p className="mt-3 text-xs leading-6 text-white/60">Availability and rates are confirmed after reviewing the route, schedule, vehicle equipment and handling requirements.</p>
                <Link href="/international/contact?inquiry=transport" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">Request a Transport Quote →</Link>
              </article>
            </div>
          </div>
        </section>

        <section id="packaging-materials" aria-labelledby="packaging-title" className="scroll-mt-24 bg-amber-50 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
<SectionImage src="seo-section-cardboard-supply.webp" alt="Plain corrugated cartons in different sizes and specifications" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">Packaging Supplies</p>
            <h2 id="packaging-title" className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">Packaging materials for your logistics needs.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">We coordinate packaging materials with a nearby cardboard supplier. Share the total of three dimensions, strength, color and lot size. A current unit price and product or supplier URL can help us compare specifications, if available.</p>
            <p className="mt-4 font-bold text-amber-900">Delivery area: Osaka and neighboring prefectures.</p>
            <p className="mt-2 text-xs leading-6 text-zinc-600">Delivery availability and pricing depend on location, specifications and order quantity.</p>
            <Link href="/international/contact?inquiry=cardboard" className="mt-6 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-400">Request a Cardboard Box Quote →</Link>
          </div>
        </section>

        {/* PROJECT CAPABILITIES */}
        <section
          aria-labelledby="capabilities-title"
          className="bg-zinc-100 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Flexible Project Support
            </p>

            <h2
              id="capabilities-title"
              className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl"
            >
              From everyday orders to
              <br />
              campaign-scale fulfillment.
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              We discuss shipment volume, packaging requirements,
              timelines and handling needs before proposing
              a practical Japan logistics setup.
              Service scope and schedules are confirmed
              for each project.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projectCapabilities.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl border border-zinc-200 bg-white p-6"
                >
                  <h3 className="text-lg font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-amber-200 bg-white p-6">
              <h3 className="text-lg font-bold">
                What to include in your inquiry
              </h3>

              <p className="mt-2 text-sm leading-7 text-zinc-600">
                Product type, estimated quantity,
                storage needs, packing or inspection
                requirements, shipping destinations
                and target dates. Estimates are possible
                even if some details are not finalized.
              </p>

              <Link
                href="/international/contact"
                className="mt-5 inline-flex min-h-11 items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-400"
              >
                Discuss Your Project
              </Link>
            </div>
          </div>
        </section>

        {/* CUSTOMER CASE STUDIES */}
        <section id="case-studies" aria-labelledby="cases-heading" className="scroll-mt-24 bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Customer Stories</p>
            <h2 id="cases-heading" className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">Practical changes.<br />Better logistics.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600">Anonymized examples of how GAMI helps customers rethink dispatch locations, manual operations and daily communication.</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p id="case-slide-help" className="text-xs leading-6 text-zinc-500">Swipe or scroll horizontally to explore →</p>
              <nav aria-label="Select a customer story" className="flex gap-2">
                {caseStudies.map((item,index)=><a key={item.id} href={`#case-${item.id}`} aria-label={`Story ${index+1}: ${item.industry}`} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-xs font-bold hover:bg-amber-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600">0{index+1}</a>)}
              </nav>
            </div>
            <div role="region" aria-label="Five customer stories" aria-describedby="case-slide-help" tabIndex={0} className="mt-5 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto overscroll-x-contain rounded-2xl pb-6 motion-safe:scroll-smooth focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600">
              {caseStudies.map((item,index)=>(
                <article id={`case-${item.id}`} key={item.id} className="w-[88%] min-w-0 shrink-0 snap-start scroll-mt-28 overflow-hidden rounded-3xl border border-zinc-200 bg-white sm:w-[65%] lg:w-[48%]">
                  <figure><Image src={item.image} alt={item.alt} width={1536} height={1024} sizes="(max-width: 640px) 88vw, (max-width: 1024px) 65vw, 48vw" className="aspect-[3/2] w-full object-cover" /><figcaption className="px-6 pt-2 text-[11px] text-zinc-500">Illustrative image</figcaption></figure>
                  <div className="p-6 sm:p-8">
                    <p className="text-xs font-bold tracking-widest text-amber-700">CASE 0{index+1}</p>
                    <p className="mt-2 text-xs font-semibold leading-6 text-zinc-500">{item.industry}</p>
                    <h3 className="mt-3 text-xl font-bold leading-8">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-zinc-600">{item.summary}</p>
                    <details className="group mt-5 border-t border-zinc-200 pt-3"><summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-amber-800 [&::-webkit-details-marker]:hidden">Read the story<span aria-hidden="true" className="text-xl group-open:rotate-45">+</span></summary><div className="mt-3 space-y-4">{item.paragraphs.map(p=><p key={p} className="text-sm leading-8 text-zinc-600">{p}</p>)}</div></details>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-3 text-xs leading-6 text-zinc-500">Customer and brand names are withheld. Delivery times and operating arrangements relate to each case; availability depends on destination, carrier and agreed conditions.</p>
          </div>
        </section>

        {/* OUR TEAM */}
        <section
          aria-labelledby="our-team-title"
          className="bg-white py-16 sm:py-28"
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

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              <article className="overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-white shadow-sm">
                <div className="flex h-80 items-center justify-center bg-white p-5 sm:h-96">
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
                <div className="flex h-80 items-center justify-center bg-white p-5 sm:h-96">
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
                    Executive Managing Director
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

        {/* INDUSTRIES */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                Built for Growing Brands
              </p>

              <h2 className="mt-4 text-[2rem] font-bold leading-[1.2] tracking-[-0.04em] sm:text-5xl">
                Who we support.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {industries.map((item) => (
                <div
                  key={item}
                  className="flex min-h-20 min-w-0 items-center justify-center rounded-2xl border border-zinc-200 bg-white px-2 py-4 text-center shadow-sm sm:min-h-24 sm:rounded-3xl sm:px-3 sm:py-5"
                >
                  <p className="break-words text-xs font-bold leading-5 sm:text-base sm:leading-6">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FLOW */}
        <section className="bg-zinc-100 py-16 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                How It Works
              </p>

              <h2 className="mt-4 text-[2rem] font-bold leading-[1.2] tracking-[-0.04em] sm:text-5xl">
                From overseas
                <br className="sm:hidden" /> to customers in Japan.
              </h2>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((item) => (
                <article
                  key={item.step}
                  className="rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <p className="text-sm font-bold text-amber-600">
                    STEP {item.step}
                  </p>

                  <h3 className="mt-4 text-lg font-bold leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OSAKA WAREHOUSE */}
        <section className="py-16 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <div className="overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
              <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
                    Osaka, Japan
                  </p>

                  <h2 className="mt-4 text-[2rem] font-bold leading-[1.2] tracking-[-0.04em] sm:text-5xl">
                    Your logistics base
                    <br />
                    in Japan.
                  </h2>

                  <p className="mt-6 text-sm leading-8 text-white/70 sm:text-base">
                    An Osaka-based logistics partner
                    with its own warehouse and a flexible
                    network for projects across Japan.
                  </p>
                </div>

                <div>
                  <Image
                    src="/images/seo-warehouse-interior-nesting.webp"
                    alt="Edited illustration of warehouse operations with blue nesting racks and a brown mezzanine"
                    width={1024}
                    height={1024}
                    className="mb-3 aspect-[4/3] w-full rounded-2xl object-cover shadow-lg"
                  />

                  <p className="mb-5 text-xs leading-6 text-white/60">Edited image illustrating the intended warehouse layout.</p>

                  <p className="text-sm leading-8 text-white/70 sm:text-base">
                    Our main warehouse is located in
                    Moriguchi, Osaka. From receiving
                    and storage to value-added processing
                    and domestic shipping, GAMI provides
                    an operational base for brands
                    building their business in Japan.
                  </p>

                  <p className="mt-5 text-sm font-bold leading-7 text-white">
                    1-8-18 Dainichicho, Moriguchi,
                    <br className="sm:hidden" /> Osaka, Japan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OPERATIONS GALLERY */}
        <section aria-labelledby="gallery-heading" className="bg-zinc-100 py-16 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">Operations Gallery</p>
            <h2 id="gallery-heading" className="mt-4 text-3xl font-bold sm:text-5xl">A closer look at operations.</h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["seo-warehouse-interior-nesting.webp", "Warehouse Layout (Illustration)"],
                ["seo-warehouse-operations-clean.webp", "Packing Workspace (Illustrative Image)"],
                ["seo-warehouse-dispatch-clean.webp", "Dispatch Preparation (Illustrative Image)"],
                ["seo-warehouse-processing-clean.webp", "Carton Assembly (Illustrative Image)"],
              ].map(([filename,caption])=>(
                <figure key={filename} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white">
                  <Image src={`/images/${filename}`} alt={caption} width={900} height={675} sizes="(max-width: 1024px) 50vw, 25vw" className="aspect-[4/3] w-full object-cover" />
                  <figcaption className="px-4 py-4 text-xs font-semibold leading-6 sm:text-sm">{caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* JAPAN OPERATIONS NETWORK */}
        <section
          aria-labelledby="network-title"
          className="bg-amber-50 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
              Japan Operations Network
            </p>

            <h2
              id="network-title"
              className="mt-4 text-[2rem] font-bold leading-tight tracking-tight sm:text-5xl"
            >
              Osaka at the center.
              <br />
              Connected across Japan.
            </h2>

            <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
              GAMI operates from its own warehouse in Osaka,
              supported by independent logistics partners
              in Fukuoka and Kobe. We coordinate the most
              suitable operating structure according to
              each project&apos;s scale and requirements.
            </p>

            {/* MAIN OSAKA FACILITY */}
            <article className="mt-9 overflow-hidden rounded-3xl border border-amber-300 bg-white shadow-sm">
              <div className="grid lg:grid-cols-2">
                <div className="relative min-h-64 sm:min-h-80">
                  <Image
                    src="/images/seo-warehouse-moriguchi.webp"
                    alt="GAMI OSAKA BASE warehouse exterior in Moriguchi, Osaka"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-9">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-amber-700">
                    Main Operations · GAMI-Owned Warehouse
                  </p>

                  <h3 className="mt-3 text-3xl font-bold tracking-tight">
                    GAMI OSAKA BASE
                  </h3>

                  <p className="mt-3 text-sm font-semibold text-zinc-800">
                    Moriguchi, Osaka, Japan
                  </p>

                  <p className="mt-4 text-sm leading-8 text-zinc-600">
                    Our main logistics facility provides
                    approximately 100 tsubo of warehouse
                    space for inventory storage, inspection,
                    packing, value-added processing and
                    domestic shipping operations.
                  </p>

                  <p className="mt-4 text-sm font-semibold text-zinc-800">
                    1-8-18 Dainichicho, Moriguchi, Osaka
                  </p>

                  <div id="access" className="mt-5 scroll-mt-24"><h4 className="text-sm font-bold">Location &amp; Access</h4><iframe title="GAMI OSAKA BASE location" src="https://www.google.com/maps?q=1-8-18+Dainichicho+Moriguchi+Osaka+Japan&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-3 h-[240px] w-full rounded-xl border-0" /><a href="https://www.google.com/maps/search/?api=1&query=1-8-18+Dainichicho+Moriguchi+Osaka+Japan" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-amber-800 underline underline-offset-4">Open Google Maps ↗</a></div>
                  <Link
                    href="/#warehouse"
                    className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-amber-500 px-6 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-400"
                  >
                    Explore Our Osaka Warehouse
                  </Link>
                </div>
              </div>
            </article>

            {/* PARTNER NETWORK */}
            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-700">
                Partner Companies
              </p>

              <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                Trusted Logistics Partners
              </h3>

              <p className="mt-3 max-w-3xl text-sm leading-8 text-zinc-600">
                We collaborate with independent partner
                companies according to each project&apos;s
                operational needs. These facilities
                are part of our cooperation network,
                not GAMI-owned warehouses.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {/* FUKUOKA */}
                <article className="overflow-hidden rounded-3xl border border-amber-100 bg-white">
                  <div className="relative h-52 sm:h-60">
                    <Image
                      src="/images/partner-maxexpress.png"
                      alt="MAX EXPRESS logistics partner in Fukuoka"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700">
                      Fukuoka · Logistics Partner
                    </p>

                    <h4 className="mt-3 text-xl font-bold">
                      MAX EXPRESS Co., Ltd.
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-zinc-600">
                      Our logistics partner in Fukuoka,
                      supporting flexible project coordination
                      according to operational requirements.
                    </p>

                    <a
                      href="https://www.maxexpress.co.jp/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-amber-800 underline underline-offset-4"
                    >
                      Visit Official Website ↗
                    </a>
                  </div>
                </article>

                {/* KOBE */}
                <article className="overflow-hidden rounded-3xl border border-amber-100 bg-white">
                  <div className="relative h-52 sm:h-60">
                    <Image
                      src="/images/partner-sgrow.png"
                      alt="S-GROW logistics partner in Kobe"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-700">
                      Kobe · Logistics Partner
                    </p>

                    <h4 className="mt-3 text-xl font-bold">
                      S-GROW Co., Ltd.
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-zinc-600">
                      Our logistics partner in Kobe,
                      supporting projects through
                      coordinated logistics operations
                      and distribution arrangements.
                    </p>

                    <a
                      href="https://www.s-grow.co.jp/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-amber-800 underline underline-offset-4"
                    >
                      Visit Official Website ↗
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-24 bg-zinc-100 py-16 sm:py-28"
        >
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-600">
                FAQ
              </p>

              <h2 className="mt-4 text-[2rem] font-bold tracking-[-0.04em] sm:text-5xl">
                Questions from international brands.
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {faq.map((item) => (
                <article
                  key={item.q}
                  className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <h3 className="text-base font-bold leading-7 sm:text-lg">
                    {item.q}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-zinc-600">
                    {item.a}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="relative overflow-hidden bg-zinc-950 text-white">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-500/20 blur-3xl" />

          <div className="relative mx-auto max-w-5xl px-5 py-20 text-center sm:px-6 sm:py-28">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">
              Let&apos;s Work Together
            </p>

            <h2 className="mx-auto mt-5 max-w-4xl text-[2.2rem] font-bold leading-[1.1] tracking-[-0.045em] sm:text-6xl">
              Ready to launch
              <br />
              in Japan?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-[15px] leading-8 text-white/70 sm:text-base">
              Tell us about your products and plans
              for Japan. We&apos;ll discuss a logistics
              setup that fits your business,
              starting from our Osaka operations.
            </p>

            <div className="mx-auto max-w-3xl"><SectionImage src="seo-section-logistics-consultation.webp" alt="A practical conversation about packing and logistics requirements" dark /></div>
            <div className="mx-auto mt-9 max-w-sm">
              <Link
                href="/international/contact"
                className="block rounded-full bg-amber-500 px-8 py-4 text-center text-sm font-bold text-zinc-950 shadow-lg transition hover:bg-amber-400"
              >
                Contact GAMI
              </Link>
            </div>

            <p className="mt-6 text-xs leading-6 text-white/40">
              For logistics inquiries only. Sales solicitations are not accepted. · GAMI Co., Ltd. · Osaka, Japan
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
