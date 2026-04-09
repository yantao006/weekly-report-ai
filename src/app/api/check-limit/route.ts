import { NextRequest } from "next/server";
import { getRemainingUses } from "@/lib/rate-limit";

export async function GET(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  const remaining = getRemainingUses(ip);

  return new Response(JSON.stringify({ remaining, dailyLimit: 3 }), {
    headers: { "Content-Type": "application/json" },
  });
}
