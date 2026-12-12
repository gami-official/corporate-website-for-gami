
import { NextResponse } from "next/server"

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      message: "フランチャイズ・開業相談の受付は終了しました。",
    },
    {
      status: 410,
    }
  )
}
