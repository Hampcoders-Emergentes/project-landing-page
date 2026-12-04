export type HealthState = "operational" | "degraded" | "disruption" | "unknown";

/**
 * Calls the API health endpoint from the browser.
 * - "operational": HTTP 200 and body "Healthy".
 * - "degraded": HTTP 200 with any other body.
 * - "disruption": HTTP error status.
 * - "unknown": network failure, timeout or CORS block.
 */
export async function checkHealth(url: string, timeoutMs = 6000): Promise<HealthState> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { cache: "no-store", signal: controller.signal });
    if (!response.ok) return "disruption";
    const body = (await response.text()).trim().toLowerCase();
    return body === "healthy" ? "operational" : "degraded";
  } catch {
    return "unknown";
  } finally {
    clearTimeout(timer);
  }
}
