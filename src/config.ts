/**
 * Runtime integration points for the landing page. Every value can be
 * overridden with a PUBLIC_* environment variable (see .env.example).
 */
const env = import.meta.env;

export const siteConfig = {
  /** Web application login screen. */
  webAppUrl: env.PUBLIC_WEBAPP_URL || "https://project-frontend-web-gamma.vercel.app/",
  /** Endpoint that receives demo requests as JSON (POST). */
  demoEndpoint: env.PUBLIC_DEMO_ENDPOINT || "",
  /** API health endpoint: HTTP 200 with the body "Healthy" when the service is active. */
  apiHealthUrl: env.PUBLIC_API_HEALTH_URL || "https://project-backend-api-production-94da4e71.up.railway.app/health",
  /** 24/7 technical line in E.164 format, e.g. +51987654321. Hidden when empty. */
  supportPhone: env.PUBLIC_SUPPORT_PHONE || "",
  /** Sales inbox. Hidden when empty. */
  salesEmail: env.PUBLIC_SALES_EMAIL || "",
} as const;

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
