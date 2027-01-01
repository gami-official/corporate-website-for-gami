"use client"

import { useEffect, useId, useRef, useState } from "react"
import type { FormEvent } from "react"

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

type Language = "ja" | "en"
type ContactFormProps = { language?: Language }

const inquiryTypes = [
  { value: "シール貼り・セット組み・内職作業の相談", ja: "内職・流通加工・セット組み", en: "Labeling, kitting and assembly" },
  { value: "検品・品質チェックの相談", ja: "商品検品・仕分け", en: "Inspection and quality checks" },
  { value: "化粧品・美容商材の検品・セット組み", ja: "化粧品・美容商材", en: "Cosmetics and beauty product inspection / kitting" },
  { value: "大量スポット検品・流通加工の相談", ja: "大量スポット検品・流通加工", en: "High-volume inspection and value-added projects" },
  { value: "返品・回収物流の相談", ja: "返品・回収物流（リバースロジスティクス）", en: "Returns and reverse logistics" },
  { value: "着払い運賃削減の相談", ja: "着払い物流・運賃削減（大阪倉庫宛て）", en: "Collect shipping cost review (Osaka warehouse)" },
  { value: "スポット出荷・急ぎ案件の相談", ja: "一回きりの発送・単発作業・急ぎ案件", en: "One-time or urgent shipments" },
  { value: "小ロットの物流相談", ja: "小ロット・少量案件", en: "Small-volume projects" },
  { value: "物流・発送代行の相談", ja: "発送代行・EC物流", en: "Logistics and fulfillment" },
  { value: "倉庫保管・流通加工の相談", ja: "倉庫保管・在庫管理（保管のみも相談可）", en: "Warehousing and value-added services" },
  { value: "ギフト梱包・発送の相談", ja: "ギフト梱包・発送", en: "Gift packing and fulfillment" },
  { value: "クリエイター・グッズ発送の相談", ja: "クリエイター・推し活グッズ・期間限定物流", en: "Creator merchandise and project-based fulfillment" },
  { value: "大量発送・封入・梱包の相談", ja: "大量発送・封入", en: "High-volume mailing, inserting and packing" },
  { value: "365日対応・土日祝・年末年始の出荷相談", ja: "365日発送", en: "365-day fulfillment / weekend and New Year dispatch" },
  { value: "ダンボール単体のお見積り", ja: "段ボールのお見積り", en: "Cardboard boxes only — request a quote" },
  { value: "全国チャーター・輸送費のお見積り", ja: "輸送・チャーター便", en: "Nationwide charter transport / freight quote" },
  { value: "商品写真撮影の相談", ja: "商品写真撮影（付帯業務）", en: "Product photography (add-on service)" },
  { value: "無料物流コスト・単価診断", ja: "無料物流コスト・単価診断（1項目から）", en: "Free logistics cost and unit-price review" },
  { value: "物流費・作業費の比較見積り", ja: "コスト・スピード・比較見積り", en: "Logistics cost comparison" },
  { value: "物流会社の切り替え相談", ja: "物流会社の切り替え", en: "Switching logistics providers" },
  { value: "物流会社からの作業外注の相談", ja: "物流会社からの作業外注", en: "Outsourcing for logistics providers" },
  { value: "専属窓口・専用物流オペレーションの相談", ja: "専属窓口・専用物流オペレーション（有料オプション）", en: "Dedicated logistics contact and tailored operations (paid option)" },
  { value: "国際物流・輸出入・日本国内物流拠点の相談", ja: "日本国内物流・海外企業からのご相談", en: "Japan domestic fulfillment and inventory storage" },
  { value: "その他作業の相談", ja: "その他作業の相談", en: "Other work inquiries" },
  { value: "依頼内容がまだ決まっていない", ja: "まだ何も決まっていない・まずは相談したい", en: "Requirements not yet finalized" },
  { value: "その他の物流相談", ja: "その他の物流相談", en: "Other logistics inquiries" },
]

const inquiryGroups = [
  { ja: "内職・検品・流通加工", en: "Inspection and value-added services", items: inquiryTypes.slice(0, 4) },
  { ja: "返品・回収・着払い物流", en: "Reverse and collect shipping logistics", items: inquiryTypes.slice(4, 6) },
  { ja: "単発・小ロット案件", en: "One-time and small-volume projects", items: inquiryTypes.slice(6, 8) },
  { ja: "発送・保管・物流サービス", en: "Fulfillment and warehousing", items: inquiryTypes.slice(8, 14) },
  { ja: "梱包資材・輸送・付帯業務", en: "Packaging, transport and add-on services", items: inquiryTypes.slice(14, 17) },
  { ja: "コスト削減・法人物流", en: "Cost review and business logistics", items: inquiryTypes.slice(17, 23) },
  { ja: "その他・まずは相談", en: "Other and initial inquiries", items: inquiryTypes.slice(23, 26) },
]

const cardboardFields = [
  { name: "box_size", ja: "3辺合計サイズ（cm）", en: "Total of three sides (cm)", placeholderJa: "例：60cm／80cm／100cm", placeholderEn: "e.g. 60 cm / 80 cm / 100 cm" },
  { name: "box_dimensions", ja: "縦・横・高さ（分かれば）", en: "Dimensions, if known", placeholderJa: "例：外寸 300×200×100mm", placeholderEn: "e.g. external 300 × 200 × 100 mm" },
  { name: "box_strength", ja: "硬さ・厚さ・材質", en: "Strength, thickness and material", placeholderJa: "例：硬め／Aフルート／不明", placeholderEn: "e.g. strong / A flute / unknown" },
  { name: "box_color", ja: "色・印刷の有無", en: "Color and printing", placeholderJa: "例：茶色・印刷なし／白色", placeholderEn: "e.g. brown, unprinted / white" },
  { name: "box_price", ja: "現在の購入単価（円／枚）", en: "Current unit price (JPY per box)", placeholderJa: "例：1枚45円（税込・送料込み）", placeholderEn: "e.g. JPY 45, including tax and delivery" },
  { name: "box_lot", ja: "ロット数・1回の購入枚数", en: "Lot size / quantity per order", placeholderJa: "例：1回500枚、月2回購入", placeholderEn: "e.g. 500 boxes per order, twice a month" },
  { name: "box_url", ja: "現在の商品・購入先URL", en: "Current product or supplier URL", placeholderJa: "https://example.com/product", placeholderEn: "https://example.com/product" },
  { name: "box_destination", ja: "納品先（府県・市区町村）", en: "Delivery location", placeholderJa: "例：大阪府守口市", placeholderEn: "e.g. Moriguchi, Osaka" },
  { name: "box_date", ja: "希望納期", en: "Required delivery date", placeholderJa: "例：来月上旬／未定", placeholderEn: "e.g. early next month / undecided" }
]

const transportFields = [
  {
    "name": "transport_from",
    "ja": "集荷先",
    "en": "Pickup location",
    "placeholderJa": "例：大阪府守口市／事業所・倉庫",
    "placeholderEn": "City, address or facility"
  },
  {
    "name": "transport_to",
    "ja": "納品先",
    "en": "Delivery location",
    "placeholderJa": "例：東京都江東区／倉庫",
    "placeholderEn": "City, address or facility"
  },
  {
    "name": "transport_pickup",
    "ja": "集荷希望日・時間",
    "en": "Pickup date and time",
    "placeholderJa": "例：11月10日 午前／未定",
    "placeholderEn": "Date, time window or undecided"
  },
  {
    "name": "transport_delivery",
    "ja": "納品希望日・時間",
    "en": "Delivery date and time",
    "placeholderJa": "例：翌日10時必着／時間指定なし",
    "placeholderEn": "Deadline or time window"
  },
  {
    "name": "transport_goods",
    "ja": "荷物・数量・寸法・総重量",
    "en": "Cargo, quantity, dimensions and total weight",
    "placeholderJa": "例：雑貨10パレット、1,100×1,100mm、計3t",
    "placeholderEn": "Goods, packages, dimensions, total weight"
  },
  {
    "name": "transport_vehicle",
    "ja": "希望車格・設備",
    "en": "Vehicle size and equipment",
    "placeholderJa": "例：軽貨物／2t／4t／大型、ウイング・ゲート車／未定",
    "placeholderEn": "Light van / 2t / 4t / large, wing body / tail lift / undecided"
  },
  {
    "name": "transport_handling",
    "ja": "積み降ろし・現地条件",
    "en": "Loading, unloading and site conditions",
    "placeholderJa": "例：両側フォークリフト／手積み／高さ制限",
    "placeholderEn": "Forklift / manual handling / access restrictions"
  },
  {
    "name": "transport_frequency",
    "ja": "頻度・台数",
    "en": "Frequency and vehicle count",
    "placeholderJa": "例：単発1台／毎週月曜1台",
    "placeholderEn": "One-off or regular schedule, vehicle count"
  }
]

const beautyFields = [
  {
    "name": "beauty_product",
    "ja": "商品・容器の種類",
    "en": "Products or containers",
    "placeholderJa": "例：化粧水容器／美容液／ヘアケア商材",
    "placeholderEn": "Bottles / serums / hair care products"
  },
  {
    "name": "beauty_work",
    "ja": "希望作業",
    "en": "Requested services",
    "placeholderJa": "例：外観検品、3点セット組み、梱包・発送",
    "placeholderEn": "Inspection, three-item kits, packing and shipping"
  },
  {
    "name": "beauty_quantity",
    "ja": "数量・品種数・頻度",
    "en": "Quantity, SKUs and frequency",
    "placeholderJa": "例：3品種・計5,000個、単発",
    "placeholderEn": "3 SKUs, 5,000 units, one-off"
  },
  {
    "name": "beauty_quality",
    "ja": "検品基準・作業手順",
    "en": "Inspection criteria and work instructions",
    "placeholderJa": "例：傷・汚れ確認、見本あり／相談したい",
    "placeholderEn": "Defect criteria, reference samples or advice needed"
  },
  {
    "name": "beauty_date",
    "ja": "入荷予定・希望納期",
    "en": "Arrival date and deadline",
    "placeholderJa": "例：11月15日入荷、11月末完了希望",
    "placeholderEn": "Expected arrival and completion dates"
  },
  {
    "name": "beauty_materials",
    "ja": "資材・保管・発送の条件",
    "en": "Materials, storage and shipping",
    "placeholderJa": "例：箱は支給、作業後に一括納品",
    "placeholderEn": "Supplied packaging, storage needs, delivery method"
  }
]

const generalFields = [
  { name: "product", ja: "商品・商材", en: "Product type", placeholderJa: "例：雑貨・カード", placeholderEn: "e.g. merchandise or cards" },
  { name: "dimensions", ja: "商品サイズ・重量", en: "Product dimensions and weight", placeholderJa: "例：10×15cm、100g", placeholderEn: "e.g. 10 × 15 cm, 100 g" },
  { name: "quantity", ja: "作業数量・発送件数", en: "Quantity / shipment volume", placeholderJa: "例：月500件／一括5万個", placeholderEn: "e.g. 500 orders/month or 50,000 units" },
  { name: "schedule", ja: "希望納期・開始時期", en: "Target deadline or start date", placeholderJa: "例：来月／未定", placeholderEn: "e.g. next month / undecided" },
]

const priceFields = [
  {
    "name": "current_price",
    "ja": "現在の料金・単価（分かれば）",
    "en": "Current fee or unit price, if available",
    "placeholderJa": "例：60サイズ500円／検品1個30円／月20万円",
    "placeholderEn": "e.g. JPY 50,000/trip, 30/item or 200,000/month"
  },
  {
    "name": "target_budget",
    "ja": "希望予算・目安（あれば）",
    "en": "Target budget, if any",
    "placeholderJa": "例：1便45,000円程度／未定",
    "placeholderEn": "e.g. around JPY 45,000/trip or undecided"
  },
  {
    "name": "price_scope",
    "ja": "料金に含まれる内容",
    "en": "What the price includes",
    "placeholderJa": "例：税別・高速代別／送料込み／作業費のみ",
    "placeholderEn": "Tax, tolls, delivery, handling and other inclusions"
  }
]

const inputClass =
  "w-full min-w-0 rounded-xl border border-black/15 bg-white px-4 py-3 text-base text-black outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20"

const copy = {
  ja: {
    legend: "物流業務のご相談フォーム",
    name: "お名前（必須）",
    namePlaceholder: "山田 太郎",
    company: "会社名・屋号・活動名（必須）",
    companyPlaceholder: "株式会社〇〇／屋号／活動名／個人の方は「個人」",
    email: "メールアドレス（必須）",
    phone: "電話番号（任意）",
    type: "相談の種類（必須）",
    choose: "選択してください",
    message: "その他のご相談内容（任意）",
    messagePlaceholder:
      "例：商品の検品・梱包・発送を相談したいです。\n商品：雑貨\n数量：月50件／一括10万件など\n作業：検品・セット組み・封入\n希望時期：未定\n\n分かる範囲の記入で大丈夫です。",
    missing:
      "会社名・屋号、お名前、メールアドレス、相談の種類をご入力のうえ、確認欄にチェックしてください。",
    failed:
      "送信できませんでした。再度お試しいただくか、会社概要記載の連絡先へご連絡ください。",
    sending: "送信中…",
    submit: "無料相談・お見積りを依頼する",
    privacy:
      "入力いただいた情報は、ご相談への対応・連絡に使用します。",
    success: "ご相談を受け付けました。",
    successDescription:
      "内容を確認し、担当より速やかにご連絡します。",
  },
  en: {
    legend: "Logistics inquiry form",
    name: "Your name (required)",
    namePlaceholder: "Your full name",
    company: "Company or business name (required)",
    companyPlaceholder: "Company, business name or Individual",
    email: "Email address (required)",
    phone: "Phone number (optional)",
    type: "Inquiry type (required)",
    choose: "Please select",
    message: "Additional project details (optional)",
    messagePlaceholder:
      "For example:\nProducts: Trading cards or merchandise\nVolume: 50 orders/month or 100,000 mailings\nServices: Inspection, packing and domestic shipping\nTarget start date: To be confirmed\n\nPlease share whatever details are available.",
    missing:
      "Please enter your company or business name, name, email address and inquiry type, and confirm the logistics-only checkbox.",
    failed:
      "We could not send your inquiry. Please try again or use the contact details on our company page.",
    sending: "Sending…",
    submit: "Request a free quote / consultation",
    privacy:
      "We use the information you provide to respond to your inquiry.",
    success:
      "Thank you. Your inquiry has been received.",
    successDescription:
      "Our team will review your request and get back to you.",
  },
} as const

export function ContactForm({
  language = "ja",
}: ContactFormProps) {
  const id = useId()
  const sendingRef = useRef(false)
  const [submitted, setSubmitted] = useState(false)
  const [submittedComparison, setSubmittedComparison] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState("")
  const t = copy[language]
  const [inquiryType, setInquiryType] = useState("")
  const isDiagnosis = inquiryType === "無料物流コスト・単価診断"
  const isComparisonQuote = isDiagnosis || inquiryType === "物流費・作業費の比較見積り" || inquiryType === "物流会社の切り替え相談"
  const isCardboardQuote = inquiryType === "ダンボール単体のお見積り"
  const isTransportQuote = inquiryType === "全国チャーター・輸送費のお見積り"
  const isBeautyQuote = inquiryType === "化粧品・美容商材の検品・セット組み"
  const isSpecialQuote = isCardboardQuote || isTransportQuote || isBeautyQuote
  const projectFields = isTransportQuote ? transportFields : isBeautyQuote ? beautyFields : []

  useEffect(() => {
    const selections: Record<string, string> = {
      "operations-365": "365日対応・土日祝・年末年始の出荷相談",
      transport: "全国チャーター・輸送費のお見積り",
      beauty: "化粧品・美容商材の検品・セット組み",
      cardboard: "ダンボール単体のお見積り",

      gift: "ギフト梱包・発送の相談",
      creator: "クリエイター・グッズ発送の相談",
      dedicated: "専属窓口・専用物流オペレーションの相談",
      inspection: "検品・品質チェックの相談",
      "bulk-inspection": "大量スポット検品・流通加工の相談",
      "reverse-logistics": "返品・回収物流の相談",
      reverse: "返品・回収物流の相談",
      "collect-logistics": "着払い運賃削減の相談",
      collect: "着払い運賃削減の相談",
      "other-work": "その他作業の相談",
      cost: "物流費・作業費の比較見積り",
      compare: "物流費・作業費の比較見積り",
      diagnosis: "無料物流コスト・単価診断",
      urgent: "スポット出荷・急ぎ案件の相談",
      small: "小ロットの物流相談",
      switch: "物流会社の切り替え相談",
      outsourcing: "物流会社からの作業外注の相談",
      photography: "商品写真撮影の相談",
      international: "国際物流・輸出入・日本国内物流拠点の相談",
      logistics: "物流・発送代行の相談",
      warehouse: "倉庫保管・流通加工の相談",
      naishoku: "シール貼り・セット組み・内職作業の相談",
      spot: "スポット出荷・急ぎ案件の相談",
      bulk: "大量発送・封入・梱包の相談",
    }
    const applyInquiry = () => {
      const value = selections[new URLSearchParams(window.location.search).get("inquiry") || ""]
      setInquiryType(value || "")
    }
    applyInquiry()
    window.addEventListener("popstate", applyInquiry)
    return () => window.removeEventListener("popstate", applyInquiry)
  }, [])

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()
    if (sendingRef.current) return

    const form = event.currentTarget
    const formData = new FormData(form)

    const notes = String(formData.get("message") || "").trim()
    const detailFields = isCardboardQuote ? cardboardFields : [...generalFields, ...projectFields]
    const detailLines = [...detailFields, ...priceFields].flatMap((field) => {
      const value = String(formData.get(field.name) || "").trim()
      return value ? [`${field[language]}: ${value}`] : []
    })
    const projectKind = String(formData.get("project_kind") || "").trim()
    if (projectKind) detailLines.push(`${language === "ja" ? "案件形態" : "Project type"}: ${projectKind}`)
    const urgency = String(formData.get("urgency") || "").trim()
    if (urgency) detailLines.push(`${language === "ja" ? "対応希望" : "Priority"}: ${urgency}`)
    const quotedDetails = detailLines.join("\n")
    const combinedMessage = [notes, quotedDetails].filter(Boolean).join("\n\n")
    const payload = {
      name: String(formData.get("name") || "").trim(),
      company: String(formData.get("company") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      type: String(formData.get("type") || ""),
      message: combinedMessage || (language === "ja" ? `${inquiryType}について相談希望。詳細は担当者と相談したいです。` : "Quote requested. I would like to discuss the details with your team."),
    }

    if (
      !payload.company ||
      !payload.name ||
      !payload.email ||
      !payload.type ||
      !payload.message ||
      formData.get("logistics_confirmation") !== "yes"
    ) {
      setError(t.missing)
      return
    }

    if (payload.message.length > 10000) {
      setError(language === "ja" ? "ご相談内容が長すぎます。10,000文字以内になるよう調整してください。" : "Please shorten your project details to 10,000 characters or fewer.")
      return
    }

    sendingRef.current = true
    setIsSending(true)
    setError("")

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error("Request failed")
      }

      const result: { success?: boolean } =
        await response.json()

      if (result.success !== true) {
        throw new Error("Submission not confirmed")
      }

      // 既存のGTMイベントを維持
      // GTM側でgenerate_leadを設定する
      // 二重計測を防ぐため別イベントは送信しない
      try {
        window.dataLayer = window.dataLayer || []

        window.dataLayer.push({
        event: "gami_contact_submit",
        form_language: language,
        inquiry_type: payload.type,
        form_name: "logistics_contact",
        })
      } catch {
        // Analytics failure must not change a confirmed submission.
      }

      setSubmittedComparison(isComparisonQuote)
      setSubmitted(true)
      form.reset()
      setInquiryType("")
    } catch {
      setError(t.failed)
    } finally {
      sendingRef.current = false
      setIsSending(false)
    }
  }


  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        lang={language}
        className="rounded-3xl border border-black/10 bg-white p-6 text-center sm:p-10"
      >
        <h3 className="text-2xl font-bold leading-snug">
          {t.success}
        </h3>

        <p className="mt-4 text-sm leading-7 text-zinc-600">
          {t.successDescription}
        </p>
        {language === "ja" && submittedComparison && (
          <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-left text-sm leading-7">
            <p className="font-bold">比較用の資料をお持ちでしたら、メールでお送りください。</p>
            <p className="mt-2">フォームと同じ会社名・お名前を記載し、共有可能な見積書・請求書・単価表を添付してください。機密情報・個人情報は伏せてください。</p>
            <a href="mailto:info@gamigami.email?subject=物流費の比較見積り資料" className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-amber-500 px-5 py-2 font-bold text-zinc-950">資料をメールで送る →</a>
          </div>
        )}

      </div>
    )
  }

  return (
    <div className="min-w-0" lang={language}>
      <form
        onSubmit={handleSubmit}
        aria-busy={isSending}
        className="min-w-0 rounded-3xl border border-black/10 bg-white p-4 sm:p-8"
      >
        <p className="mb-5 text-sm leading-7 text-zinc-600">
          {language === "ja" ? "一回きりの発送・単発作業・少量のご依頼も大歓迎です。数量・納期・予算が未定でも、必須項目だけで無料相談できます。個人の方は会社名欄に「個人」とご入力ください。見積りだけでも歓迎します。" : "One-time shipments, small orders and individual inquiries are welcome. If you have no business name, enter Individual. No commitment is required for a free quote. Submit using only the required fields."}
        </p>

        {language === "ja" && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-zinc-800">
            <p className="font-bold">Mayu Koteraへの無料オンライン相談</p>
            <p className="mt-1">まずはお気軽にお聞かせください。その他、どんな作業でもご相談ください。</p>
            <a href="https://calendar.app.google/BVm74Xj9za6xe46VA" target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex min-h-[44px] items-center rounded-full bg-amber-500 px-5 py-2 font-bold text-zinc-950 hover:bg-amber-400">30分のオンライン相談を予約する →</a>
          </div>
        )}

        <fieldset
          disabled={isSending}
          className="min-w-0 space-y-4"
        >
          <legend className="sr-only">
            {t.legend}
          </legend>

          <div>
            <label
              htmlFor={`${id}-name`}
              className="mb-2 block text-sm font-semibold"
            >
              {t.name}
            </label>

            <input
              id={`${id}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              className={inputClass}
              placeholder={t.namePlaceholder}
            />
          </div>

          <div>
            <label
              htmlFor={`${id}-company`}
              className="mb-2 block text-sm font-semibold"
            >
              {t.company}
            </label>

            <input
              id={`${id}-company`}
              name="company"
              type="text"
              autoComplete="organization"
              required
              maxLength={200}
              className={inputClass}
              placeholder={t.companyPlaceholder}
            />
          </div>

          <div className="grid min-w-0 gap-5 sm:grid-cols-2">
            <div className="min-w-0">
              <label
                htmlFor={`${id}-email`}
                className="mb-2 block text-sm font-semibold"
              >
                {t.email}
              </label>

              <input
                id={`${id}-email`}
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                className={inputClass}
                placeholder="example@example.com"
              />
            </div>

            <div className="min-w-0">
              <label
                htmlFor={`${id}-phone`}
                className="mb-2 block text-sm font-semibold"
              >
                {t.phone}
              </label>

              <input
                id={`${id}-phone`}
                name="phone"
                type="tel"
                autoComplete="tel"
                maxLength={40}
                className={inputClass}
                placeholder={
                  language === "ja"
                    ? "090-0000-0000"
                    : "+1 555 000 0000"
                }
              />
            </div>
          </div>

          <div className="min-w-0">
            <label
              htmlFor={`${id}-type`}
              className="mb-2 block text-sm font-semibold"
            >
              {t.type}
            </label>

            <select
              id={`${id}-type`}
              name="type"
              required
              value={inquiryType}
              onChange={(event) => setInquiryType(event.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                {t.choose}
              </option>

              {inquiryGroups.map((group) => (
                <optgroup key={group.ja} label={group[language]}>
                  {group.items.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item[language]}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          {language === "ja" && inquiryType === "着払い運賃削減の相談" && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-7 text-zinc-800">運賃優遇はGAMI大阪自社倉庫宛て限定です。事前相談・指定配送条件があり、運賃は個別にお見積りします。</p>
          )}
          {inquiryType === "専属窓口・専用物流オペレーションの相談" && (
            <p className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm leading-7 text-zinc-800">{language === "ja" ? "専属窓口・専用オペレーションは有料オプションです。ご希望の業務範囲や体制、期間に合わせて個別にご提案します。ご相談・お見積りは無料です。" : "Dedicated support and tailored operations are paid options. Scope, staffing, duration and fees are agreed individually. Initial consultation and quotes are free."}</p>
          )}
          <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/50 p-4 text-sm leading-6">
            <input type="checkbox" name="urgency" value="最短対応希望 / Earliest available start" defaultChecked={false} className="mt-1 h-5 w-5 shrink-0 accent-amber-600" />
            <span>{language === "ja" ? "お急ぎの案件・最短対応希望（任意）" : "Urgent project / earliest available start (optional)"}</span>
          </label>

          {!isCardboardQuote && (
            <details className="space-y-4 rounded-xl border border-black/10 bg-[#fafaf9] p-4">
              <summary className="cursor-pointer text-sm font-bold">{language === "ja" ? "商品・数量・納期など（任意）" : "Product, volume and schedule (optional)"}</summary>
              <div className="grid min-w-0 gap-4 sm:grid-cols-2">
                {generalFields.map(field => (
                  <div key={field.name} className="min-w-0">
                    <label htmlFor={`${id}-${field.name}`} className="mb-2 block text-sm font-semibold">{field[language]}</label>
                    <input id={`${id}-${field.name}`} name={field.name} maxLength={200} className={inputClass} placeholder={language === "ja" ? field.placeholderJa : field.placeholderEn} />
                  </div>
                ))}
              </div>
              <label htmlFor={`${id}-project-kind`} className="block text-sm font-semibold">{language === "ja" ? "案件形態（任意）" : "Project type (optional)"}</label>
              <select id={`${id}-project-kind`} name="project_kind" className={inputClass} defaultValue="">
                <option value="">{language === "ja" ? "未定・選択なし" : "Undecided / not selected"}</option>
                <option value="スポット / One-time">{language === "ja" ? "スポット・単発" : "One-time project"}</option>
                <option value="継続 / Ongoing">{language === "ja" ? "継続・定期" : "Ongoing fulfillment"}</option>
                <option value="短期 / Short-term">{language === "ja" ? "短期・繁忙期" : "Short-term / peak season"}</option>
              </select>
            </details>
          )}

          {isCardboardQuote && (
            <details className="space-y-5 rounded-2xl border border-amber-200 bg-amber-50/50 p-4 sm:p-5">
              <summary className="cursor-pointer text-sm font-bold">{language === "ja" ? "お見積り条件を入力する（任意）" : "Add quote specifications (optional)"}</summary>
              <div>
                <h4 className="text-base font-bold leading-7">
                  {language === "ja" ? "段ボールのお見積り条件" : "Cardboard box specifications"}
                </h4>
                <p className="mt-2 text-sm font-bold leading-7 text-amber-900">
                  {language === "ja" ? "対象エリア：大阪・近隣府県" : "Service area: Osaka and neighboring prefectures"}
                </p>
                <p className="mt-2 text-sm leading-7 text-zinc-600">
                  {language === "ja" ? "以下はすべて任意です。現在お使いの仕様・価格を分かる範囲でお知らせください。3辺合計は縦＋横＋高さです。購入実績がなくてもご相談いただけます。納品先・数量に応じて配送可否を確認します。" : "All fields below are optional. Share your current specifications and prices where available. The total size is length + width + height. New purchases are also welcome. Delivery availability depends on location and quantity."}
                </p>
              </div>
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                {cardboardFields.map((field) => (
                  <div key={field.name} className={field.name === "box_url" ? "min-w-0 sm:col-span-2" : "min-w-0"}>
                    <label htmlFor={`${id}-${field.name}`} className="mb-2 block text-sm font-semibold">
                      {field[language]}{language === "ja" ? "（任意）" : " (optional)"}
                    </label>
                    <input id={`${id}-${field.name}`} name={field.name} type={field.name === "box_url" ? "url" : "text"} maxLength={field.name === "box_url" ? 1500 : 200} className={inputClass} placeholder={language === "ja" ? field.placeholderJa : field.placeholderEn} />
                  </div>
                ))}
              </div>
            </details>
          )}

          {(isTransportQuote || isBeautyQuote) && (
            <details className="space-y-5 rounded-2xl border border-amber-200 bg-amber-50/50 p-4 sm:p-5">
              <summary className="cursor-pointer text-sm font-bold">{language === "ja" ? "お見積り条件を入力する（任意）" : "Add quote specifications (optional)"}</summary>
              <h4 className="text-base font-bold">{language === "ja" ? (isTransportQuote ? "チャーター便・輸送のお見積り条件" : "化粧品・美容商材の作業条件") : (isTransportQuote ? "Transport details" : "Cosmetics and beauty project details")}</h4>
              <p className="text-sm leading-7 text-zinc-600">{language === "ja" ? "すべて任意です。分かる範囲だけご入力ください。未定の項目は担当者と相談できます。" : "All fields are optional. Share what you know; we can discuss undecided details."}</p>
              <div className="grid min-w-0 gap-5 sm:grid-cols-2">
                {projectFields.map(field => (
                  <div key={field.name} className="min-w-0">
                    <label htmlFor={`${id}-${field.name}`} className="mb-2 block text-sm font-semibold">{field[language]}{language === "ja" ? "（任意）" : " (optional)"}</label>
                    <input id={`${id}-${field.name}`} name={field.name} type="text" maxLength={400} className={inputClass} placeholder={language === "ja" ? field.placeholderJa : field.placeholderEn} />
                  </div>
                ))}
              </div>
            </details>
          )}

          {isDiagnosis && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-zinc-800">
              <p className="font-bold">1つの単価から、無料で診断します。</p>
              <p className="mt-2">内職・検品・流通加工・セット組み・運賃など、気になる項目だけで結構です。現在の作業内容・数量・単価を分かる範囲でお知らせください。契約や切り替えは不要です。現在の条件が適切であれば、継続をおすすめします。</p>
            </div>
          )}
          <details key={inquiryType} open={isComparisonQuote ? true : undefined} className="rounded-2xl border border-black/10 bg-[#fafaf9] p-4 sm:p-5">
            <summary className="cursor-pointer text-sm font-bold leading-7">{language === "ja" ? "現在の料金・希望予算を伝える（任意）＋" : "Share current pricing or a target budget (optional) +"}</summary>
            <p className="mt-3 text-sm leading-7 text-zinc-600">{language === "ja" ? "現在の単価を先にお知らせいただければ、速やかに比較を開始します。見積書がなくても単価だけでご相談いただけます。数量・作業範囲・税区分・運賃など、分かる範囲でお知らせください。" : "This helps us prepare a comparable quote. Share current pricing or a target only if comfortable. You can request a quote without providing either."}</p>
            <div className="mt-4 grid min-w-0 gap-5 sm:grid-cols-2">
              {priceFields.filter(field => !isCardboardQuote || field.name !== "current_price").map(field => (
                <div key={field.name} className="min-w-0">
                  <label htmlFor={`${id}-${field.name}`} className="mb-2 block text-sm font-semibold">{field[language]}{language === "ja" ? "（任意）" : " (optional)"}</label>
                  <input id={`${id}-${field.name}`} name={field.name} type="text" maxLength={300} className={inputClass} placeholder={language === "ja" ? field.placeholderJa : field.placeholderEn} />
                </div>
              ))}
            </div>
            {language === "ja" && isComparisonQuote && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-zinc-800">
                <p className="font-bold">見積書・請求書・単価表をお持ちの方へ</p>
                <p className="mt-2">フォーム送信後、同じ会社名・お名前を記載して info@gamigami.email へ資料を添付してお送りください。共有可能な資料のみで結構です。機密情報・個人情報は伏せてください。</p>
                <p className="mt-2">資料の送付は任意です。単価1項目の診断・比較見積りだけでも歓迎します。</p>
              </div>
            )}
          </details>

          <div>
            <label
              htmlFor={`${id}-message`}
              className="mb-2 block text-sm font-semibold"
            >
              {isSpecialQuote ? (language === "ja" ? "その他のご要望（任意）" : "Additional notes (optional)") : t.message}
            </label>

            <textarea
              id={`${id}-message`}
              name="message"

              rows={4}
              maxLength={5000}
              className={`${inputClass} resize-y leading-7`}
              placeholder={isSpecialQuote ? (language === "ja" ? "補足や現在お困りのこと、ご希望などがあればお知らせください。" : "Tell us about intended use, printing or other requirements.") : t.messagePlaceholder}
            />
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <label className="flex items-start gap-3 text-sm leading-6">
              <input type="checkbox" name="logistics_confirmation" value="yes" required className="mt-1 h-5 w-5 shrink-0 accent-amber-600" />
              <span>{language === "ja" ? "物流・梱包資材などのご相談であり、営業・勧誘ではありません。（必須）" : "I confirm this is a service or packaging inquiry, not a sales solicitation. (Required)"}</span>
            </label>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-4 text-sm leading-7 text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSending}
            className="flex min-h-[54px] w-full items-center justify-center rounded-full bg-amber-500 px-5 py-4 text-sm font-bold text-zinc-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSending ? t.sending : t.submit}
          </button>
        </fieldset>

        <p className="mt-4 text-xs leading-6 text-zinc-500">
          {t.privacy}
        </p>

      </form>

    </div>
  )
}
