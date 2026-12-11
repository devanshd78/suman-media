import { revalidatePath, revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import { z } from "zod";
import { ApiError } from "@/lib/http/api-error";
import { withApiHandler } from "@/lib/http/handler";
import { methodNotAllowed } from "@/lib/http/method-not-allowed";
import { apiSuccess } from "@/lib/http/responses";

export const runtime = "nodejs";

const SAFE_PATH_REGEX = /^\/(?!\/)(?!api(?:\/|$))[a-zA-Z0-9/_\-.]*$/;
const SAFE_SLUG_REGEX = /^[a-zA-Z0-9_\-.]{1,200}$/;

const pathStringSchema = z.string().max(500).regex(SAFE_PATH_REGEX);

const webhookSchema = z
  .object({
    _type: z.string().max(100).optional(),
    routePath: z.string().max(500).nullable().optional(),
    slug: z
      .union([
        z.string().max(200),
        z.object({ current: z.string().max(200).optional() }).passthrough(),
      ])
      .nullable()
      .optional(),
    paths: z.array(pathStringSchema).min(1).max(25).optional(),
  })
  .passthrough()
  .refine(
    (value) => Boolean(value.paths?.length || value._type),
    "Webhook payload must include paths or document _type",
  );

function expandLocalizedPaths(path: string): string[] {
  if (path === "/sitemap.xml" || path === "/robots.txt" || /^\/(en|mr)(\/|$)/.test(path)) {
    return [path];
  }
  if (path === "/") {
    return ["/", "/en", "/mr"];
  }
  return [`/en${path}`, `/mr${path}`];
}

function extractSlug(slug: unknown): string | null {
  const raw =
    typeof slug === "string"
      ? slug
      : slug && typeof slug === "object" && "current" in slug && typeof slug.current === "string"
        ? slug.current
        : null;
  if (!raw) return null;
  const trimmed = raw.trim();
  return SAFE_SLUG_REGEX.test(trimmed) ? trimmed : null;
}

export const POST = withApiHandler(async (request, { requestId }) => {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    throw new ApiError({
      status: 500,
      code: "INTERNAL_ERROR",
      message: "Sanity webhook secret is not configured",
    });
  }

  const { isValidSignature, body } = await parseBody<unknown>(
    request,
    secret,
    true,
  );

  if (!isValidSignature) {
    throw new ApiError({
      status: 401,
      code: "UNAUTHORIZED",
      message: "Invalid Sanity webhook signature",
    });
  }

  const input = webhookSchema.parse(body);
  const pathSet = new Set<string>();
  const layoutPaths = new Set<string>();
  const tags = new Set<string>();

  for (const rawPath of input.paths ?? []) {
    for (const expanded of expandLocalizedPaths(rawPath)) {
      pathSet.add(expanded);
    }
  }

  const slug = extractSlug(input.slug);
  switch (input._type) {
    case "siteTranslation":
      tags.add("siteTranslation");
      layoutPaths.add("/");
      layoutPaths.add("/en");
      layoutPaths.add("/mr");
      break;
    case "siteSettings":
      tags.add("siteTranslation");
      layoutPaths.add("/");
      layoutPaths.add("/en");
      layoutPaths.add("/mr");
      break;
    case "homePage":
      for (const p of expandLocalizedPaths("/")) pathSet.add(p);
      for (const p of expandLocalizedPaths("/about")) pathSet.add(p);
      for (const p of expandLocalizedPaths("/news-and-blogs")) pathSet.add(p);
      break;
    case "marketingPage": {
      const routePath = input.routePath?.trim();
      if (routePath && SAFE_PATH_REGEX.test(routePath)) {
        for (const p of expandLocalizedPaths(routePath)) pathSet.add(p);
        pathSet.add("/sitemap.xml");
      }
      break;
    }
    case "careersPage":
    case "job":
      for (const p of expandLocalizedPaths("/careers")) pathSet.add(p);
      break;
    case "contactPage":
      for (const p of expandLocalizedPaths("/contact")) pathSet.add(p);
      for (const p of expandLocalizedPaths("/contact/form")) pathSet.add(p);
      break;
    case "post":
      for (const p of expandLocalizedPaths("/")) pathSet.add(p);
      for (const p of expandLocalizedPaths("/news-and-blogs")) pathSet.add(p);
      if (slug) {
        for (const p of expandLocalizedPaths(`/news-and-blogs/${slug}`)) {
          pathSet.add(p);
        }
      }
      pathSet.add("/sitemap.xml");
      break;
    case "service":
      for (const p of expandLocalizedPaths("/")) pathSet.add(p);
      if (slug) {
        for (const p of expandLocalizedPaths(`/services/${slug}`)) pathSet.add(p);
      }
      pathSet.add("/sitemap.xml");
      break;
    case "company":
    case "industry":
    case "project":
      for (const p of expandLocalizedPaths("/")) pathSet.add(p);
      for (const p of expandLocalizedPaths("/about")) pathSet.add(p);
      break;
    default:
      break;
  }

  const revalidatedTags = [...tags];
  for (const tag of revalidatedTags) {
    revalidateTag(tag, { expire: 0 });
  }

  const revalidatedLayouts = [...layoutPaths];
  for (const layoutPath of revalidatedLayouts) {
    revalidatePath(layoutPath, "layout");
  }

  const revalidated = [...pathSet].slice(0, 60);
  for (const path of revalidated) {
    revalidatePath(path);
  }

  return apiSuccess({
    requestId,
    message: "Content cache revalidated",
    data: {
      revalidated,
      revalidatedLayouts,
      revalidatedTags,
    },
  });
});

const unsupportedMethod = methodNotAllowed(["POST"]);
export const GET = unsupportedMethod;
export const PUT = unsupportedMethod;
export const PATCH = unsupportedMethod;
export const DELETE = unsupportedMethod;
export const HEAD = unsupportedMethod;
export const OPTIONS = unsupportedMethod;
