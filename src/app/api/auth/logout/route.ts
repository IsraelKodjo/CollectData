import { NextRequest, NextResponse } from "next/server";
import { getAuthCookieName } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const response = NextResponse.json({ success: true, message: "Déconnecté" });
  response.cookies.delete(getAuthCookieName());
  return response;
}
