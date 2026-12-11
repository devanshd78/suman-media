const requiredVariables = [
  "DATABASE_URL",
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
  "TURNSTILE_SECRET_KEY",
  "TURNSTILE_ALLOWED_HOSTNAMES",
  "AWS_REGION",
  "AWS_ACCESS_KEY_ID",
  "AWS_SECRET_ACCESS_KEY",
  "AWS_S3_PRIVATE_BUCKET",
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  "NEXT_PUBLIC_SANITY_DATASET",
  "NEXT_PUBLIC_SANITY_API_VERSION",
  "NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL",
  "SANITY_REVALIDATE_SECRET",
  "SANITY_API_READ_TOKEN",
  "IP_HASH_SECRET",
] as const;

const PLACEHOLDER_PATTERN =
  /^(?:changeme|placeholder|example|your[-_]|replace[-_]|dummy|test[-_]?key)/i;

function assertNotPlaceholder(name: string, value: string) {
  const trimmed = value.trim();
  if (
    PLACEHOLDER_PATTERN.test(trimmed) ||
    trimmed.includes("example.com") ||
    trimmed.includes("replace-with") ||
    trimmed.includes("your-domain")
  ) {
    throw new Error(`${name} appears to contain a placeholder value in production`);
  }
}

function requireValidUrl(name: string, value: string) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
  } catch {
    throw new Error(`${name} must be a valid HTTP(S) URL`);
  }
}

function requireProductionHttps(name: string, value: string) {
  const url = new URL(value);
  if (url.protocol !== "https:") {
    throw new Error(`${name} must use HTTPS in production`);
  }
  if (url.hostname === "localhost" || url.hostname === "127.0.0.1") {
    throw new Error(`${name} must not point to ${url.hostname} in production`);
  }
}

function requireSecretLength(name: string, minimum = 32) {
  const value = process.env[name]?.trim() ?? "";
  if (value.length < minimum) {
    throw new Error(`${name} must contain at least ${minimum} characters`);
  }
  assertNotPlaceholder(name, value);
}

export function validateProductionEnv() {
  if (
    process.env.NEXT_PHASE === "phase-production-build" ||
    process.env.NODE_ENV !== "production" ||
    process.env.ENFORCE_PRODUCTION_ENV !== "true"
  ) {
    return;
  }

  const missing = requiredVariables.filter((name) => !process.env[name]?.trim());
  if (missing.length > 0) {
    throw new Error(`Missing required production environment variables: ${missing.join(", ")}`);
  }

  requireValidUrl("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL!);
  requireProductionHttps("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL!);
  assertNotPlaceholder("NEXT_PUBLIC_SITE_URL", process.env.NEXT_PUBLIC_SITE_URL!);

  if (process.env.NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL) {
    requireValidUrl(
      "NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL",
      process.env.NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL,
    );
    requireProductionHttps(
      "NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL",
      process.env.NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL,
    );
  }

  const databaseUrl = process.env.DATABASE_URL!;
  if (!databaseUrl.startsWith("postgresql://") && !databaseUrl.startsWith("postgres://")) {
    throw new Error("DATABASE_URL must be a PostgreSQL connection URL");
  }
  if (databaseUrl.includes("@127.0.0.1:") || databaseUrl.includes("@localhost:")) {
    throw new Error("DATABASE_URL must not point to localhost in production");
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(process.env.NEXT_PUBLIC_SANITY_API_VERSION!)) {
    throw new Error("NEXT_PUBLIC_SANITY_API_VERSION must use YYYY-MM-DD format");
  }

  assertNotPlaceholder("AWS_ACCESS_KEY_ID", process.env.AWS_ACCESS_KEY_ID!);
  assertNotPlaceholder("AWS_SECRET_ACCESS_KEY", process.env.AWS_SECRET_ACCESS_KEY!);
  assertNotPlaceholder("AWS_S3_PRIVATE_BUCKET", process.env.AWS_S3_PRIVATE_BUCKET!);
  assertNotPlaceholder("NEXT_PUBLIC_TURNSTILE_SITE_KEY", process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!);
  assertNotPlaceholder("TURNSTILE_SECRET_KEY", process.env.TURNSTILE_SECRET_KEY!);

  requireSecretLength("SANITY_REVALIDATE_SECRET");
  requireSecretLength("SANITY_API_READ_TOKEN", 20);
  requireSecretLength("IP_HASH_SECRET");

  if (process.env.TURNSTILE_ALLOWED_HOSTNAMES?.includes("localhost")) {
    throw new Error("TURNSTILE_ALLOWED_HOSTNAMES must not contain localhost in production");
  }

  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING === "false") {
    console.warn(
      JSON.stringify({
        level: "warn",
        event: "indexing_disabled_in_production",
        message: "NEXT_PUBLIC_ALLOW_INDEXING is false; search crawlers are blocked.",
      }),
    );
  }
}
