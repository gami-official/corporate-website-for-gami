
import { ShieldCheck } from "lucide-react"

const credentials = [
  {
    category: "FREIGHT FORWARDING",
    title: "第一種貨物利用運送事業",
    number: "近運自貨第1190号",
    description:
      "貨物自動車運送に関する利用運送事業の登録。物流ネットワークを活用した輸送手配に対応します。",
  },
  {
    category: "COSMETICS",
    title: "化粧品製造業許可",
    number: "許可番号 27CZ201072",
    description:
      "包装・表示・保管。同一倉庫内の共同運営会社であるA-produce株式会社が許可を保有しています。許可範囲に応じて対応をご案内します。",
  },
  {
    category: "SECONDHAND DEALER",
    title: "古物商許可",
    number: "大阪府公安委員会 第62229R076690号",
    description:
      "古物営業に関する許可を取得しています。",
  },
  {
    category: "TRANSPORT MANAGEMENT",
    title: "運行管理者（貨物）",
    number: "",
    description:
      "貨物輸送に関する専門資格。",
  },
  {
    category: "HEALTH & SAFETY",
    title: "第一種衛生管理者",
    number: "",
    description:
      "職場の衛生管理に関する専門資格。",
  },
  {
    category: "INVOICE REGISTRATION",
    title: "適格請求書発行事業者",
    number: "T9120001277055",
    description:
      "インボイス制度に対応しています。",
  },
]

export function CredentialsSection() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-24 border-t border-black/10 bg-[#f7f7f5] px-4 py-14 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* SECTION HEADING */}
        <p className="text-[11px] font-bold tracking-[0.18em] text-amber-700">
          LICENSE / REGISTRATION / QUALIFICATION
        </p>

        <h2
          id="credentials-heading"
          className="mt-3 text-[clamp(1.6rem,5vw,2.5rem)] font-bold leading-[1.45] tracking-tight text-zinc-950"
        >
          安心してお任せいただくために。
          <br />
          資格・許認可・登録情報。
        </h2>

        <p className="mt-5 max-w-3xl text-sm leading-8 text-zinc-600 sm:text-base">
          大切な商品をお預かりする物流会社として、
          関係法令を遵守し、適切な物流体制の構築に努めています。
          GAMIの事業登録および許認可、
          物流業務を支える資格をご紹介します。
        </p>

        {/* CREDENTIALS */}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {credentials.map((item) => (
            <li
              key={item.title}
              className="flex min-w-0 flex-col rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
            >

              <div className="flex items-start justify-between gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-200 bg-amber-50">

                  <ShieldCheck
                    aria-hidden="true"
                    className="h-6 w-6 text-amber-700"
                  />

                </div>

                <p className="max-w-[65%] text-right text-[9px] font-bold leading-5 tracking-wider text-amber-700">
                  {item.category}
                </p>

              </div>

              <h3 className="mt-5 text-lg font-bold leading-8 text-zinc-950">
                {item.title}
              </h3>

              {item.number && (
                <p className="mt-3 break-words rounded-lg border border-amber-200 bg-amber-50 px-3 py-3 text-xs font-bold leading-6 text-amber-900">
                  {item.number}
                </p>
              )}

              <p className="mt-4 text-sm leading-7 text-zinc-600">
                {item.description}
              </p>

            </li>
          ))}

        </ul>

        {/* COSMETICS LICENSE */}
        <div className="mt-8 overflow-hidden rounded-2xl bg-zinc-950 p-6 text-white sm:p-9">

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

            <div>

              <p className="text-[11px] font-bold tracking-[0.18em] text-amber-400">
                COSMETICS &amp; BEAUTY LOGISTICS
              </p>

              <h3 className="mt-3 text-xl font-bold leading-9 sm:text-2xl">
                化粧品・美容商材の物流も、
                <br />
                <span className="text-amber-400">
                  GAMIへご相談ください。
                </span>
              </h3>

              <p className="mt-4 text-sm leading-8 text-zinc-300">
                化粧品容器の検品、セット組み、
                ギフト梱包、商品保管、発送代行など。
                化粧品製造業許可を保有する共同運営会社と連携し、
                商品や作業内容に応じた物流をご提案します。
              </p>

              <a
                href="/company?inquiry=beauty#contact"
                className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 transition hover:bg-amber-400 sm:w-auto"
              >
                化粧品・美容商材の物流相談 →
              </a>

            </div>

            <div className="rounded-xl border border-amber-400/30 bg-white/5 p-5 sm:p-6">

              <ShieldCheck
                aria-hidden="true"
                className="h-9 w-9 text-amber-400"
              />

              <p className="mt-4 text-xs font-bold tracking-widest text-amber-400">
                COSMETICS MANUFACTURING LICENSE
              </p>

              <p className="mt-3 text-lg font-bold leading-8">
                化粧品製造業許可
              </p>

              <p className="mt-2 text-sm leading-7 text-zinc-300">
                包装・表示・保管
              </p>

              <p className="mt-4 text-xl font-bold tracking-wide text-amber-300 sm:text-2xl">
                27CZ201072
              </p>

              <div className="mt-5 border-t border-white/15 pt-4">

                <p className="text-xs text-zinc-400">
                  許可保有会社
                </p>

                <p className="mt-2 text-sm font-bold text-white">
                  A-produce株式会社
                </p>

                <p className="mt-2 text-xs leading-6 text-zinc-400">
                  同一倉庫内の共同運営会社
                </p>

              </div>

            </div>

          </div>

          <p className="mt-6 border-t border-white/10 pt-5 text-xs leading-6 text-zinc-400">
            ※化粧品製造業許可はA-produce株式会社が保有しています。
            許可が必要な工程については、
            商品条件・作業内容・許可範囲を確認し、
            適切な事業者による対応をご案内します。
          </p>

        </div>

        {/* NOTICE */}
        <p className="mt-6 text-xs leading-6 text-zinc-500">
          ※許認可・登録・個人資格はそれぞれ性質が異なります。
          実際の業務の対応範囲については、
          商品の種類や作業内容、関係法令に応じて個別に確認します。
        </p>

      </div>
    </section>
  )
}
