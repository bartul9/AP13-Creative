/** Limits for the public agent endpoints: same site only, a few requests per minute per visitor. */

export const AGENT_MODEL = process.env.AGENT_MODEL || "anthropic/claude-haiku-5.5";
export const agentConfigured = () => Boolean(process.env.AI_GATEWAY_API_KEY || process.env.VERCEL_OIDC_TOKEN || process.env.VERCEL);

const WINDOW = 10 * 60_000;
const LIMIT = 30;
const hits = new Map<string, number[]>();

function ip(req: Request) {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || req.headers.get("x-real-ip") || "anon";
}

/** Returns a Response to send back when the request must be refused, otherwise null. */
export function guard(req: Request): Response | null {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return Response.json({ error: "Not allowed." }, { status: 403 });
  if (!agentConfigured()) return Response.json({ error: "The live agent is offline right now." }, { status: 503 });

  const key = ip(req);
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= LIMIT) return Response.json({ error: "That's a lot of questions. Give me a minute, or write to Luka directly." }, { status: 429 });
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return null;
}
