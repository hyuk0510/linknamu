import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { addClick } from "@/lib/clicks";

export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  if (!links.some((link) => link.id === params.id)) {
    return NextResponse.json({ error: "없는 링크" }, { status: 404 });
  }

  try {
    return NextResponse.json({ count: await addClick(params.id) });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "클릭 수 저장 실패" }, { status: 500 });
  }
}
