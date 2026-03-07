const FALLBACK_SITE_URL = "https://your-domain.vercel.app";

function normalizeSiteUrl(value) {
  if (!value) {
    return "";
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return "";
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const url = new URL(withProtocol);
    return `${url.origin}`;
  } catch {
    return "";
  }
}

export function getSiteUrl() {
  const normalized = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  return normalized || FALLBACK_SITE_URL;
}

export function getAllowedHosts() {
  const hosts = new Set(["localhost:3000", "127.0.0.1:3000"]);

  const siteUrl = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

  if (siteUrl) {
    hosts.add(new URL(siteUrl).host);
  }

  if (process.env.VERCEL_URL) {
    hosts.add(process.env.VERCEL_URL);
  }

  hosts.add(new URL(FALLBACK_SITE_URL).host);

  return hosts;
}