
import { NextResponse } from "next/server"
import { Resend } from "resend"

export const runtime = "nodejs"

const contactEmail = "info@gamigami.email"
const sender = "株式会社GAMI <contact@gamigami.net>"
const siteUrl = "https://www.gamigami.net/"

function readText(
  body: Record<string, unknown>,
  key: string,
  maxLength: number
): string {
  const value = body[key]

  if (value === undefined || value === null) return ""

  if (typeof value !== "string") {
    throw new Error("INVALID_INPUT")
  }

  const text = value.trim()

  if (text.length > maxLength) {
    throw new Error("INVALID_INPUT")
  }

  return text
}

export async function POST(request: Request) {
  let name: string
  let company: string
  let email: string
  let phone: string
  let type: string
  let message: string

  try {
    const parsed: unknown = await request.json()

    if (
      typeof parsed !== "object" ||
      parsed === null ||
      Array.isArray(parsed)
    ) {
      throw new Error("INVALID_INPUT")
    }

    const body = parsed as Record<string, unknown>

    name = readText(body, "name", 100)
    company = readText(body, "company", 200)
    email = readText(body, "email", 254)
    phone = readText(body, "phone", 40)
    type = readText(body, "type", 200)
    message = readText(body, "message", 10000)

    if (
      !name ||
      !company ||
      !type ||
      !message ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      /[\r\n]/.test(name) ||
      /[\r\n]/.test(company) ||
      /[\r\n]/.test(email) ||
      /[\r\n]/.test(phone) ||
      /[\r\n]/.test(type)
    ) {
      throw new Error("INVALID_INPUT")
    }
  } catch {
    return NextResponse.json(
      {
        success: false,
        message:
          "入力内容を確認してください。 / Please check your input.",
      },
      { status: 400 }
    )
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    console.error(
      "Logistics contact: missing email configuration"
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "現在フォームを送信できません。 / The contact form is temporarily unavailable.",
      },
      { status: 503 }
    )
  }

  const resend = new Resend(apiKey)

  /*
   * GAMIへのお問い合わせ通知
   * 既存の送信元・受信先・返信先を維持
   */

  try {
    const notification = await resend.emails.send({
      from: sender,
      to: [contactEmail],
      replyTo: email,

      subject: `【GAMI・物流相談】${type}｜${company}`,

      text: [
        "株式会社GAMIの公式サイトから",
        "物流のお問い合わせが届きました。",
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "■ お客様情報 / CUSTOMER INFORMATION",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        `会社名・屋号：${company}`,
        `ご担当者名：${name}`,
        `メールアドレス：${email}`,
        `電話番号：${phone || "未記入"}`,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "■ ご希望の物流サービス",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        type,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "■ ご相談内容 / PROJECT DETAILS",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        message,
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        "このメールに返信すると、",
        "お問い合わせいただいたお客様へ返信できます。",
        "",
        `株式会社GAMI 公式サイト：${siteUrl}`,
      ].join("\n"),
    })

    if (notification.error || !notification.data?.id) {
      throw new Error("NOTIFICATION_FAILED")
    }
  } catch {
    console.error(
      "Logistics contact: notification failed"
    )

    return NextResponse.json(
      {
        success: false,
        message:
          "送信できませんでした。再度お試しください。 / Submission failed. Please try again.",
      },
      { status: 502 }
    )
  }

  /*
   * お客様への自動返信
   *
   * 海外企業からのお問い合わせにも対応するため、
   * 日本語と英語を併記。
   *
   * 自動返信に失敗した場合でも、
   * GAMIへの通知が成功していれば受付成功とする。
   */

  let autoReplySent = false

  try {
    const autoReply = await resend.emails.send({
      from: sender,
      to: [email],
      replyTo: contactEmail,

      subject:
        "【株式会社GAMI】お問い合わせ受付完了 / Inquiry Received",

      text: [
        `${name} 様`,
        "",
        "このたびは株式会社GAMIへ",
        "お問い合わせいただき、誠にありがとうございます。",
        "",
        "物流業務のご相談・お見積り依頼を受け付けました。",
        "内容を確認のうえ、担当者よりご連絡いたします。",
        "",
        "追加の情報やご質問がございましたら、",
        "このメールにそのままご返信ください。",
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "株式会社GAMI",
        "小さな商品に、強い物流。",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        "■ 主な物流サービス",
        "",
        "・内職・検品・仕分け",
        "・流通加工・セット組み",
        "・袋詰め・封入・シール貼り",
        "・ギフト梱包・発送",
        "・商品写真撮影",
        "・発送代行・EC物流",
        "・倉庫保管・在庫管理",
        "・小型商品の大量発送",
        "・スポット・継続物流",
        "・輸出入物流・日本国内物流拠点",
        "",
        "約100坪の大阪自社倉庫",
        "1坪からの小ロット保管",
        "土日祝・年末年始も365日発送対応",
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "ENGLISH",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        `Dear ${name},`,
        "",
        "Thank you for contacting GAMI Co., Ltd.",
        "",
        "We have received your logistics inquiry.",
        "Our team will review your requirements",
        "and get back to you.",
        "",
        "If you have any additional information",
        "or questions, please reply to this email.",
        "",
        "GAMI — Your Logistics Partner in Japan",
        "",
        "Store in Japan. Ship Locally.",
        "",
        "Our services include:",
        "",
        "- Warehousing and inventory management",
        "- Inspection and value-added services",
        "- Kitting, labeling and assembly",
        "- Gift packing and fulfillment",
        "- Product photography",
        "- Ecommerce fulfillment",
        "- Domestic shipping across Japan",
        "- One-time and high-volume projects",
        "- Import and export logistics support",
        "",
        "Approx. 330 m2 warehouse in Osaka",
        "Small-lot storage from approx. 3.3 m2",
        "365-day dispatch arrangements available",
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "株式会社GAMI / GAMI Co., Ltd.",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        "GAMI OSAKA BASE",
        "〒570-0003",
        "大阪府守口市大日町1-8-18",
        "",
        "1-8-18 Dainichi-cho, Moriguchi,",
        "Osaka 570-0003, JAPAN",
        "",
        `Email: ${contactEmail}`,
        "TEL: +81-6-6115-9935",
        `Website: ${siteUrl}`,
        "English: https://www.gamigami.net/international",
        "",
        "━━━━━━━━━━━━━━━━━━━━",
        "",
        "※本メールはお問い合わせ受付後の自動返信です。",
        "作業の受託・料金・納期を確定するものではありません。",
        "発送日・作業条件・対応範囲は個別にご案内します。",
        "",
        "お心当たりがない場合は、",
        "上記メールアドレスへお知らせください。",
        "",
        "This is an automated acknowledgment.",
        "It does not constitute acceptance of a project",
        "or confirmation of pricing, availability,",
        "service scope or delivery schedules.",
        "",
        "If you did not submit this inquiry,",
        "please notify us using the email address above.",
      ].join("\n"),
    })

    autoReplySent =
      !autoReply.error && Boolean(autoReply.data?.id)

    if (!autoReplySent) {
      console.error(
        "Logistics contact: auto reply failed"
      )
    }
  } catch {
    console.error(
      "Logistics contact: auto reply failed"
    )
  }

  /*
   * 既存フォームとの互換性を維持。
   * GAMIへの通知成功後にのみ success: true を返す。
   * フォーム側のGTMコンバージョン計測にも対応。
   */

  return NextResponse.json({
    success: true,
    autoReplySent,
  })
}
