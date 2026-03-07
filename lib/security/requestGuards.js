import { getAllowedHosts } from "@/lib/siteConfig";

const BOT_UA_PATTERN = /(bot|crawler|spider|curl|wget|python|postman|insomnia|headless)/i;
const RATE_BUCKETS = globalThis.__aiToolsRateBuckets || new Map();

globalThis.__aiToolsRateBuckets = RATE_BUCKETS;

export function getClientIp(request) {
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  return request.headers.get("x-real-ip") || "unknown";
}

export function getClientFingerprint(request) {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") || "unknown";

  return `${ip}:${userAgent.slice(0, 120)}`;
}

export function isLikelyBot(request) {
  const userAgent = request.headers.get("user-agent") || "";

  if (!userAgent) {
    return true;
  }

  return BOT_UA_PATTERN.test(userAgent);
}

export function isValidOrigin(request) {
  const originHeader = request.headers.get("origin");

  if (!originHeader) {
    return true;
  }

  try {
    const requestOrigin = new URL(originHeader);
    const allowedHosts = getAllowedHosts();

    return allowedHosts.has(requestOrigin.host);
  } catch {
    return false;
  }
}

export function consumeRateLimit(key, { limit = 20, windowMs = 60_000 } = {}) {
  const now = Date.now();
  const bucket = RATE_BUCKETS.get(key) || { count: 0, resetAt: now + windowMs };

  if (now > bucket.resetAt) {
    bucket.count = 0;
    bucket.resetAt = now + windowMs;
  }

  bucket.count += 1;
  RATE_BUCKETS.set(key, bucket);

  return {
    allowed: bucket.count <= limit,
    remaining: Math.max(0, limit - bucket.count),
    retryAfterMs: Math.max(0, bucket.resetAt - now),
    resetAt: bucket.resetAt
  };
}