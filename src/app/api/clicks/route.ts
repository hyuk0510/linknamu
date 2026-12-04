import { NextResponse } from "next/server";
import { getClicks } from "@/lib/clicks";

// 빌드 시점의 값으로 고정되지 않도록 요청마다 조회
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await getClicks());
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return NextResponse.json({ error: "클릭 수 조회 실패" }, { status: 500 });
  }
}
