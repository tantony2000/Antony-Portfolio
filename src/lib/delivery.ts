import { validateContact } from "./contact.ts";

type Settings = {
  RESEND_API_KEY?: string;
  CONTACT_TO?: string;
  CONTACT_FROM?: string;
  NEXT_PUBLIC_SITE_URL?: string;
};
const maxBytes = 16_384;
const windows = new Map<string, { at: number; count: number }>();

// Per-instance burst limit. Use a platform-wide rule too on multi-instance deployments.
function limited(key: string) {
  const now = Date.now();
  const entry = windows.get(key);
  if (!entry || now >= entry.at) {
    if (windows.size >= 1000) {
      for (const [k, v] of windows) if (now >= v.at) windows.delete(k);
      if (windows.size >= 1000) return true;
    }
    windows.set(key, { at: now + 60_000, count: 1 });
    return false;
  }
  entry.count++;
  return entry.count > 4;
}

function result(status: number, body: object) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...(status === 429 ? { "Retry-After": "60" } : {}) },
  });
}

export async function submit(request: Request, config: Settings, send: typeof fetch = fetch) {
  const origin = request.headers.get("origin");
  const site = config.NEXT_PUBLIC_SITE_URL
    ? new URL(config.NEXT_PUBLIC_SITE_URL).origin
    : new URL(request.url).origin;
  if (!origin || origin !== site || request.headers.get("sec-fetch-site") === "cross-site") {
    return result(403, { error: "Use the contact form on this website." });
  }
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return result(415, { error: "Expected a JSON message." });
  }
  const key = (
    request.headers.get("x-vercel-forwarded-for") ??
    request.headers.get("x-real-ip") ??
    "local"
  )
    .split(",")[0]
    .trim()
    .slice(0, 64);
  if (limited(key))
    return result(429, { error: "Too many attempts. Please wait a minute and try again." });
  const large = () => result(413, { error: "Please shorten your message." });
  if (Number(request.headers.get("content-length")) > maxBytes) return large();
  const reader = request.body?.getReader();
  if (!reader) return result(400, { error: "A message is required." });
  let raw: unknown;
  try {
    let count = 0,
      text = "";
    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      count += value.byteLength;
      if (count > maxBytes) {
        await reader.cancel();
        return large();
      }
      text += decoder.decode(value, { stream: true });
    }
    raw = JSON.parse(text + decoder.decode());
  } catch {
    return result(400, { error: "Could not read the message." });
  }
  if ((raw as { website?: unknown } | null)?.website)
    return result(400, { error: "Invalid form submission." });
  const { data, errors, valid } = validateContact(raw);
  if (!valid) return result(422, { errors, error: "Check the highlighted fields." });
  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = config;
  const problem = { error: "Email delivery is unavailable. Please use the email link instead." };
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) return result(503, problem);
  try {
    const response = await send("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + RESEND_API_KEY, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: data.email,
        subject: "[Portfolio] " + data.subject,
        text: data.name + " <" + data.email + ">\n\n" + data.message,
      }),
      redirect: "error",
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok || !(await response.json()).id) return result(502, problem);
    return result(200, { ok: true });
  } catch {
    return result(502, { error: "Delivery could not be confirmed. Please contact me by email." });
  }
}
