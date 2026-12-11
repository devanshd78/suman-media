import fs from "node:fs";
import path from "node:path";

const strict = process.argv.includes("--strict") || process.env.ENFORCE_PRODUCTION_ENV === "true";
const root = process.cwd();

function loadEnvFile(filename) {
  const fullPath = path.join(root, filename);
  if (!fs.existsSync(fullPath)) return {};
  const entries = {};
  for (const rawLine of fs.readFileSync(fullPath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let val = line.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    entries[key] = val;
  }
  return entries;
}

const env = {
  ...loadEnvFile(".env"),
  ...loadEnvFile(".env.local"),
  ...loadEnvFile(".env.production"),
  ...process.env,
};

const issues = [];
const warnings = [];
const passed = [];

function checkVar(name, predicate, description) {
  const val = (env[name] || "").trim();
  if (!val) {
    issues.push(`${name}: missing (${description})`);
    return;
  }
  const error = predicate ? predicate(val) : null;
  if (error) {
    issues.push(`${name}: ${error}`);
  } else {
    passed.push(name);
  }
}

const looksPlaceholder = (val) =>
  /^(?:changeme|placeholder|example|your[-_]|replace[-_]|dummy|test[-_]?key)/i.test(val) ||
  val.includes("example.com") ||
  val.includes("replace-with");

const httpsNonLocal = (val) => {
  try {
    const u = new URL(val);
    if (u.protocol !== "https:") return "must use https:// in production";
    if (u.hostname === "localhost" || u.hostname === "127.0.0.1") {
      return `must not point to ${u.hostname}`;
    }
    if (looksPlaceholder(val)) return "contains placeholder host";
    return null;
  } catch {
    return "must be a valid URL";
  }
};

checkVar("NEXT_PUBLIC_SITE_URL", httpsNonLocal, "canonical HTTPS site URL");
checkVar("NEXT_PUBLIC_SANITY_PROJECT_ID", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "Sanity project id");
checkVar("NEXT_PUBLIC_SANITY_DATASET", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "Sanity dataset");
checkVar("NEXT_PUBLIC_SANITY_API_VERSION", (v) => (/^\d{4}-\d{2}-\d{2}$/.test(v) ? null : "must be YYYY-MM-DD"), "Sanity API version");
checkVar("NEXT_PUBLIC_SANITY_STUDIO_PREVIEW_URL", httpsNonLocal, "Sanity Presentation HTTPS origin");
checkVar("SANITY_API_READ_TOKEN", (v) => (v.length < 20 || looksPlaceholder(v) ? "token too short or placeholder" : null), "server-only Sanity read token");
checkVar("SANITY_REVALIDATE_SECRET", (v) => (v.length < 32 || looksPlaceholder(v) ? "must be >= 32 random chars" : null), "Sanity webhook secret");
checkVar("DATABASE_URL", (v) => (!/^postgres(?:ql)?:\/\//.test(v) ? "must be postgres(ql):// URL" : /@(?:localhost|127\.0\.0\.1):/.test(v) ? "points to localhost" : null), "PostgreSQL URL");
checkVar("NEXT_PUBLIC_TURNSTILE_SITE_KEY", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "Turnstile site key");
checkVar("TURNSTILE_SECRET_KEY", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "Turnstile secret key");
checkVar("TURNSTILE_ALLOWED_HOSTNAMES", (v) => (v.includes("localhost") || looksPlaceholder(v) ? "must use production domain(s)" : null), "Turnstile hostnames");
checkVar("AWS_REGION", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "AWS region");
checkVar("AWS_ACCESS_KEY_ID", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "AWS access key");
checkVar("AWS_SECRET_ACCESS_KEY", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "AWS secret key");
checkVar("AWS_S3_PRIVATE_BUCKET", (v) => (looksPlaceholder(v) ? "placeholder value" : null), "private S3 resume bucket");
checkVar("IP_HASH_SECRET", (v) => (v.length < 32 || looksPlaceholder(v) ? "must be >= 32 random chars" : null), "rate-limit hash secret");

if ((env.NEXT_PUBLIC_ALLOW_INDEXING || "").trim() !== "true") {
  warnings.push("NEXT_PUBLIC_ALLOW_INDEXING is not 'true' (search engines will be blocked with noindex/Disallow).");
}
if ((env.ENFORCE_PRODUCTION_ENV || "").trim() !== "true") {
  warnings.push("ENFORCE_PRODUCTION_ENV is not 'true' (strict runtime boot validation disabled).");
}

for (const certFile of ["infrastructure/nginx/certs/origin.pem", "infrastructure/nginx/certs/origin.key"]) {
  if (!fs.existsSync(path.join(root, certFile))) {
    warnings.push(`Missing TLS cert file for Docker/Nginx: ${certFile}`);
  }
}

for (const requiredFile of [
  "next.config.ts",
  "src/app/robots.ts",
  "src/app/sitemap.ts",
  "src/app/api/health/route.ts",
  "src/app/api/health/cms/route.ts",
  "src/app/api/webhooks/sanity/route.ts",
]) {
  if (!fs.existsSync(path.join(root, requiredFile))) {
    issues.push(`Missing core application file: ${requiredFile}`);
  }
}

console.log(`Production readiness scan: ${passed.length} env checks ready, ${warnings.length} warnings, ${issues.length} environment gaps.`);
for (const w of warnings) console.log(`  [WARN] ${w}`);
for (const i of issues) console.log(`  [MISSING/NON-PROD] ${i}`);

if (strict && (issues.length > 0 || warnings.length > 0)) {
  process.exitCode = 1;
}
