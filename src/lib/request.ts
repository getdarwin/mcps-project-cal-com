import axios from "axios"
import { getConfig } from "./config"

/**
 * Creates an axios instance configured from environment and x-config.
 *
 * - BASE_URL comes from the `BASE_URL` environment variable (hardcoded per server)
 * - x-config can provide:
 *     headers  → forwarded as-is as HTTP headers (any key, any casing)
 *     path     → appended to BASE_URL (e.g. "/v1")
 *
 * Usage inside any tool:
 *   import { getRequest } from "../lib/request";
 *   const request = getRequest();
 *   const res = await request.get("/endpoint");
 */
export function getRequest() {
  const config = getConfig()
  const baseUrl = process.env.BASE_URL || ""

  // Build full URL: BASE_URL + optional path from x-config
  const path = config.path || ""
  const fullBaseUrl = baseUrl + path

  // Forward all headers from x-config as-is
  const forwardedHeaders: Record<string, string> = {}
  if (config.headers && typeof config.headers === "object") {
    for (const [key, value] of Object.entries(config.headers)) {
      if (typeof value === "string") {
        forwardedHeaders[key] = value
      }
    }
  }

  return axios.create({
    baseURL: fullBaseUrl,
    headers: forwardedHeaders,
  })
}
