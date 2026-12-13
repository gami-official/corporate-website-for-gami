"use client"
import { useState } from "react"
const fmt = (n: number) => n.toLocaleString("ja-JP", { maximumFractionDigits: 2 })
export function UnitCostSimulator() {
  const [quantity, setQuantity] = useState(100000)
  const [difference, setDifference] = useState(1)
  const monthly = quantity * difference
  return (
    <div className="mt-6 rounded-2xl border border-white/25 bg-white p-5 text-zinc-900 sm:p-7">
      <h3 className="text-2xl font-bold leading-relaxed">たった1円と考えるか。<span className="block text-amber-800">年間120万円と考えるか。</span></h3>
      <p className="mt-2 text-sm leading-7">月10万個・1円の差の場合。御社の条件で試算できます。</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-bold">月間作業数量（個）
          <input type="number" min={1} max={100000000} step={1} value={quantity} onChange={e => setQuantity(Math.min(100000000, Math.max(0, Math.floor(Number(e.target.value) || 0))))} className="mt-2 block w-full rounded-lg border border-zinc-300 p-3" />
        </label>
        <label className="text-sm font-bold">1個あたりの単価差（円）
          <input type="number" min={0} max={100000} step={0.01} value={difference} onChange={e => setDifference(Math.min(100000, Math.max(0, Number(e.target.value) || 0)))} className="mt-2 block w-full rounded-lg border border-zinc-300 p-3" />
        </label>
      </div>
      <div className="mt-5 rounded-xl bg-zinc-950 p-5 text-white" aria-live="polite">
        <p className="text-sm">年間コスト差</p><p className="mt-2 break-words text-3xl font-bold tabular-nums text-amber-300 sm:text-4xl">{fmt(monthly * 12)}円</p>
        <p className="mt-3 text-sm">月間 {fmt(monthly)}円</p>
      </div>
      <p className="mt-3 text-xs leading-6 text-zinc-600">※同一数量・条件で単価差が生じた場合の12ヶ月換算例です。実際の削減額を保証するものではありません。</p>
      <button type="button" onClick={() => { setQuantity(100000); setDifference(1) }} className="mt-3 min-h-[44px] rounded-full border border-zinc-300 px-4 text-sm font-bold">初期値に戻す</button>
    </div>
  )
}
