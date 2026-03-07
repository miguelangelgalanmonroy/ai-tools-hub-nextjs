import { NextResponse } from "next/server";
import {
  consumeRateLimit,
  getClientFingerprint,
  isLikelyBot,
  isValidOrigin
} from "@/lib/security/requestGuards";
import { telemetryEventSchema } from "@/lib/schemas/generate";
import { recordClientEvent } from "@/lib/telemetry/store";

export async function POST(request) {
  if (!isValidOrigin(request)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  if (isLikelyBot(request)) {
    return NextResponse.json({ error: "Automated access denied" }, { status: 403 });
  }

  const fingerprint = getClientFingerprint(request);
  const rate = consumeRateLimit(`events:${fingerprint}`, { limit: 40, windowMs: 60_000 });

  if (!rate.allowed) {
    return NextResponse.json({ error: "Too many events" }, { status: 429 });
  }

  let rawBody = null;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = telemetryEventSchema.safeParse(rawBody);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid telemetry payload" }, { status: 422 });
  }

  const { eventName, toolSlug } = parsed.data;

  recordClientEvent(eventName, { toolSlug });

  return NextResponse.json({ accepted: true }, { status: 202 });
}