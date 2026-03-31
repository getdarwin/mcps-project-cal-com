import { headers } from "xmcp/headers"

/**
 * Reads the `x-config` header from the incoming MCP request and parses it.
 *
 * x-config can contain:
 *   path   → appended to BASE_URL (e.g. "/v1")
 *   ...    → any other key-value pairs for tool-specific config
 *
 * Headers from x-config are forwarded directly by the platform as HTTP headers,
 * so they are available via `headers()` — not inside x-config.
 *
 * - Missing header → `{}`  (tools that don't need config still work)
 * - Malformed JSON → throws a descriptive Error
 */
export function getConfig(): Record<string, any> {
  const h = headers()

  const raw = Array.isArray(h["x-config"]) ? h["x-config"][0] : h["x-config"]

  if (!raw) return {}

  try {
    return JSON.parse(raw)
  } catch {
    throw new Error(
      `x-config header contains malformed JSON: ${raw.slice(0, 120)}`,
    )
  }
}
