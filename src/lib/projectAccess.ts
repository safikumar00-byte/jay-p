import { createHmac, timingSafeEqual } from "crypto";

export const LOCKED_PROJECT_SLUGS = new Set([
  "credbuddha",
  "turbopaisa",
  "school-management-system",
]);

const PIN_ENV_KEYS: Record<string, string> = {
  credbuddha: "FIGMA_ACCESS_PIN_CREDBUDDHA",
  turbopaisa: "FIGMA_ACCESS_PIN_TURBOPAISA",
  "school-management-system": "FIGMA_ACCESS_PIN_SCHOOL_MANAGEMENT_SYSTEM",
};

export const PROJECT_ACCESS_COOKIE_PREFIX = "portfolio-project-access";
export const PROJECT_ACCESS_TTL_SECONDS = 60 * 60 * 8;

export function isLockedProjectSlug(slug: string): boolean {
  return LOCKED_PROJECT_SLUGS.has(slug);
}

export function getProjectAccessCookieName(slug: string): string {
  return `${PROJECT_ACCESS_COOKIE_PREFIX}-${slug}`;
}

export function getProjectPin(slug: string): string | null {
  const envKey = PIN_ENV_KEYS[slug];
  if (!envKey) return null;
  const pin = process.env[envKey]?.trim();
  return /^\d{6}$/.test(pin || "") ? pin || null : null;
}

function getAccessSecret(): string {
  if (process.env.PROJECT_ACCESS_SECRET?.trim()) {
    return process.env.PROJECT_ACCESS_SECRET.trim();
  }
  return process.env.NODE_ENV === "development"
    ? "development-only-project-access-secret"
    : "";
}

function signPayload(payload: string): string {
  const secret = getAccessSecret();
  if (!secret) return "";
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createProjectAccessToken(slug: string): string | null {
  const secret = getAccessSecret();
  if (!secret) return null;
  const expiresAt = Date.now() + PROJECT_ACCESS_TTL_SECONDS * 1000;
  const payload = `${slug}.${expiresAt}`;
  return `${payload}.${signPayload(payload)}`;
}

export function verifyProjectAccessToken(
  slug: string,
  token: string | undefined
): boolean {
  if (!token || !getAccessSecret()) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [tokenSlug, expiresText, signature] = parts;
  if (tokenSlug !== slug) return false;
  const expiresAt = Number(expiresText);
  if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) return false;

  const payload = `${tokenSlug}.${expiresText}`;
  const expected = signPayload(payload);
  if (!expected || signature.length !== expected.length) return false;

  return timingSafeEqual(
    Buffer.from(signature, "utf8"),
    Buffer.from(expected, "utf8")
  );
}

export function verifyProjectPin(slug: string, submittedPin: string): boolean {
  const pin = getProjectPin(slug);
  if (!pin || !/^\d{6}$/.test(submittedPin)) return false;
  const submitted = Buffer.from(submittedPin);
  const expected = Buffer.from(pin);
  if (submitted.length !== expected.length) return false;
  return timingSafeEqual(submitted, expected);
}
