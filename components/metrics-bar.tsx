export function MetricsBar({
  language = "ja",
}: {
  language?: "ja" | "en"
}) {
  const isEnglish = language === "en"

  const metrics = isEnglish
    ? [
        {
          prefix: "",
          value: "330",
          unit: "m²",
          label: "Osaka Warehouse",
          detail: "Nationwide Partner Network",
        },
        {
          prefix: "",
          value: "3.3",
          unit: "m²+",
          label: "Small-lot Fulfillment",
          detail: "Storage with Logistics",
        },
        {
          prefix: "",
          value: "365",
          unit: "days",
          label: "Year-round Shipping",
          detail: "Including holidays",
        },
      ]
    : [
        {
          prefix: "約",
          value: "100",
          unit: "坪",
          label: "大阪自社倉庫",
          detail: "全国提携倉庫あり",
        },
        {
          prefix: "",
          value: "1",
          unit: "坪〜",
          label: "小ロット対応",
          detail: "物流に伴う保管",
        },
        {
          prefix: "",
          value: "365",
          unit: "日",
          label: "土日祝も",
          detail: "発送対応",
        },
      ]

  return (
    <section
      lang={language}
      aria-label={
        isEnglish
          ? "GAMI at a glance"
          : "GAMIの物流対応力"
      }
      className="bg-[#0b0b0b] text-white"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/20 border-t border-white/15 px-2 py-7 sm:px-6 sm:py-10">
        {metrics.map((item) => (
          <div
            key={item.value}
            className="min-w-0 px-1 text-center sm:px-5"
          >
            <p className="whitespace-nowrap text-[clamp(1.5rem,5vw,2.8rem)] font-bold leading-none tabular-nums">
              {item.prefix && (
                <span className="mr-1 text-[10px] font-semibold text-amber-400 sm:text-sm">
                  {item.prefix}
                </span>
              )}

              {item.value}

              <span className="ml-1 text-[10px] font-semibold text-amber-400 sm:text-sm">
                {item.unit}
              </span>
            </p>

            <p className="mt-3 text-[10px] font-medium leading-5 text-white/90 sm:text-sm">
              {item.label}
            </p>

            <p className="text-[10px] leading-5 text-white/70 sm:text-xs">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
