const credentials = [
  { title: "第一種貨物利用運送事業", owner: "株式会社GAMI", number: "近運自貨第1190号", description: "貨物自動車運送に係る利用運送事業。" },
  { title: "古物商許可", owner: "株式会社GAMI", number: "大阪府公安委員会 第62229R076690号", description: "古物商許可を取得しています。" },
  { title: "適格請求書発行事業者", owner: "株式会社GAMI", number: "T9120001277055", description: "インボイス制度に対応しています。" },
  { title: "化粧品製造業許可", owner: "共同運営会社 A-produce株式会社", number: "27CZ201072", description: "包装・表示・保管。共同運営会社の許可範囲を確認したうえで対応をご案内します。" },
  { title: "運行管理者（貨物）", description: "貨物運送の運行管理に関する資格。" },
  { title: "第一種衛生管理者", description: "職場の衛生管理に関する資格。" },
]

export function CredentialsSection() {
  return (
    <section id="credentials" aria-labelledby="credentials-heading" className="scroll-mt-24 bg-[#fbfaf7] px-4 py-12 text-zinc-950 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8">
          <p className="text-[11px] font-bold tracking-[0.18em] text-amber-700 sm:text-xs">LICENSE / REGISTRATION</p>
          <h2 id="credentials-heading" className="mt-3 text-[clamp(1.35rem,5.8vw,2.25rem)] font-bold leading-snug tracking-tight">資格・許認可・登録情報</h2>
          <p className="mt-3 text-sm leading-7 text-zinc-600">安心してお任せいただくために。</p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map((item) => (
            <article key={item.title} className="min-w-0 rounded-xl border border-zinc-200 bg-white p-5 sm:p-6">
              <div className="mb-4 h-1 w-9 rounded-full bg-amber-500" aria-hidden="true" />
              <h3 className="text-base font-bold leading-relaxed sm:text-lg">{item.title}</h3>
              {item.owner && <p className="mt-2 text-xs font-semibold leading-6 text-amber-800">{item.owner}</p>}
              {item.number && <p className="mt-2 break-words text-sm font-semibold leading-6 [overflow-wrap:anywhere]">{item.number}</p>}
              <p className="mt-3 text-sm leading-7 text-zinc-600">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-6 rounded-xl bg-zinc-950 p-5 text-white sm:p-7">
          <h3 className="text-lg font-bold text-amber-300">化粧品の検品・包装・表示・保管</h3>
          <p className="mt-2 text-sm leading-7 text-white/85">商品やご希望の作業内容に応じて、対応範囲をご案内します。小ロット・スポット案件もご相談ください。</p>
          <a href="/company?inquiry=beauty#contact" className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-amber-400 px-5 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:w-auto">化粧品物流のご相談・お見積り →</a>
        </div>
      </div>
    </section>
  )
}
