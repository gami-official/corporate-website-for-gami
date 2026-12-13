"use client"

import { useState } from "react"

const format = (value: number) => value.toLocaleString("ja-JP", { maximumFractionDigits: 2 })

export function LogisticsCostSimulator() {
  const [people, setPeople] = useState(3)
  const [hours, setHours] = useState(2)
  const [rate, setRate] = useState(2500)
  const [days, setDays] = useState(20)
  const monthlyHours = people * hours * days
  const annualHours = monthlyHours * 12
  const controls = [
    { id: "people", label: "作業人数", value: people, set: setPeople, min: 1, max: 30, step: 1, unit: "人" },
    { id: "hours", label: "1人あたりの作業時間／日", value: hours, set: setHours, min: 0.5, max: 8, step: 0.5, unit: "時間" },
    { id: "rate", label: "1時間あたりの総人件費", value: rate, set: setRate, min: 1000, max: 8000, step: 100, unit: "円" },
    { id: "days", label: "月間稼働日数", value: days, set: setDays, min: 1, max: 31, step: 1, unit: "日" },
  ]

  return (
    <section aria-labelledby="logistics-cost-title" className="mt-6 rounded-2xl border border-black/10 bg-white p-5 sm:p-8">
      <p className="text-[11px] font-bold tracking-widest text-amber-700">LOGISTICS COST SIMULATION</p>
      <h3 id="logistics-cost-title" className="mt-3 text-xl font-bold leading-relaxed sm:text-2xl">御社の物流コストを試算してみる。</h3>
      <p className="mt-2 text-sm leading-7 text-zinc-700">人数・時間・人件費・稼働日数を変更して、自社の作業負担を確認してください。</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {controls.map(control => (
          <div key={control.id}>
            <label htmlFor={`logistics-cost-${control.id}`} className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
              <span>{control.label}</span>
              <span className="tabular-nums text-amber-800">{format(control.value)}{control.unit}</span>
            </label>
            <input id={`logistics-cost-${control.id}`} type="range" min={control.min} max={control.max} step={control.step} value={control.value} onChange={event => control.set(Number(event.currentTarget.value))} aria-valuetext={`${format(control.value)}${control.unit}`} className="mt-2 h-10 w-full cursor-pointer accent-amber-600" />
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-zinc-950 p-4 text-white sm:p-6">
        <p className="text-sm text-white/80">年間人件費相当額</p>
        <p className="mt-2 break-words text-3xl font-bold tabular-nums text-amber-300 sm:text-4xl">{format(annualHours * rate)}円</p>
        <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/20 pt-4">
          {[["月間人件費相当", `${format(monthlyHours * rate)}円`], ["年間作業時間", `${format(annualHours)}時間`], ["年間延べ労働日数", `${format(annualHours / 8)}人日`], ["月間作業時間", `${format(monthlyHours)}時間`]].map(([label, value]) => (
            <div key={label}>
              <p className="text-xs text-white/80">{label}</p>
              <p className="mt-1 break-words text-lg font-bold tabular-nums sm:text-xl">{value}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 font-bold text-amber-300">その時間を、本業に使えたら？</p>
      </div>
      <p className="mt-3 text-xs leading-6 text-zinc-600">※月間作業時間＝人数×1日の作業時間×稼働日数。年間は12ヶ月、延べ労働日数は8時間換算。初期値2,500円は東京都内の企業を想定した総人件費の仮定であり、公式平均賃金ではありません。運賃・資材費・保管費・委託費を含まず、実際の削減可能額を示すものではありません。</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a href="/company?inquiry=compare#contact" className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-amber-500 px-6 py-3 text-center text-sm font-bold text-zinc-950 hover:bg-amber-400">実際の物流費を相談する →</a>
        <button type="button" onClick={() => { setPeople(3); setHours(2); setRate(2500); setDays(20) }} className="min-h-[44px] rounded-full border border-zinc-300 px-4 py-2 text-sm font-bold text-zinc-700 hover:bg-zinc-100">初期値に戻す</button>
      </div>
    </section>
  )
}
