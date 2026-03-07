import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { generateToolOutput } from "@/lib/generation/service";
import {
  consumeRateLimit,
  getClientFingerprint,
  isLikelyBot,
  isValidOrigin
} from "@/lib/security/requestGuards";
import { generateRequestSchema } from "@/lib/schemas/generate";
import { recordGenerationMetric } from "@/lib/telemetry/store";

const RATE_LIMIT_CONFIG = {
  limit: 12,
  windowMs: 60_000
};

function jsonResponse(payload, status = 200, headers = {}) {
  return NextResponse.json(payload, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...headers
    }
  });
}

export async function POST(request) {
  const requestId = randomUUID();

  if (!isValidOrigin(request)) {
    return jsonResponse(
      {
        error: "Forbidden origin",
        requestId
      },
      403
    );
  }

  if (isLikelyBot(request)) {
    return jsonResponse(
      {
        error: "Automated access denied",
        requestId
      },
      403
    );
  }

  const fingerprint = getClientFingerprint(request);
  const rate = consumeRateLimit(`generate:${fingerprint}`, RATE_LIMIT_CONFIG);

  if (!rate.allowed) {
    return jsonResponse(
      {
        error: "Rate limit exceeded. Try again shortly.",
        retryAfterMs: rate.retryAfterMs,
        requestId
      },
      429,
      {
        "Retry-After": String(Math.ceil(rate.retryAfterMs / 1000))
      }
    );
  }

  let rawBody = null;

  try {
    rawBody = await request.json();
  } catch {
    return jsonResponse(
      {
        error: "Invalid JSON body",
        requestId
      },
      400
    );
  }

  const parsed = generateRequestSchema.safeParse(rawBody);

  if (!parsed.success) {
    return jsonResponse(
      {
        error: "Invalid request payload",
        issues: parsed.error.issues,
        requestId
      },
      422
    );
  }

  const { toolSlug, input, variant, honeypot } = parsed.data;

  if (honeypot.trim()) {
    return jsonResponse(
      {
        error: "Invalid request",
        requestId
      },
      400
    );
  }

  const result = await generateToolOutput({
    toolSlug,
    input,
    variant
  });

  if (!result.ok) {
    recordGenerationMetric({
      toolSlug,
      mode: "demo",
      hasError: true
    });

    return jsonResponse(
      {
        error: result.error || "Generation failed",
        requestId
      },
      result.status || 500
    );
  }

  recordGenerationMetric({
    toolSlug,
    mode: result.mode,
    hasError: result.degraded
  });

  return jsonResponse(
    {
      output: result.output,
      mode: result.mode,
      degraded: result.degraded,
      reason: result.reason,
      model: result.model,
      requestId
    },
    result.status,
    {
      "X-Request-Id": requestId,
      "X-App-Mode": result.mode
    }
  );
}