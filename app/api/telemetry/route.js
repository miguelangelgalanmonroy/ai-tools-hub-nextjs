import { NextResponse } from "next/server";
import { getTelemetrySummary } from "@/lib/telemetry/store";

export async function GET(request) {
  const adminKey = process.env.TELEMETRY_ADMIN_KEY;

  if (adminKey) {
    const provided = request.headers.get("x-admin-key") || "";

    if (provided !== adminKey) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  return NextResponse.json(getTelemetrySummary(), {
    status: 200,
    headers: {
      "Cache-Control": "no-store"
    }
  });
}