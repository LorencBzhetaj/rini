// Forwards anonymous contact clicks to the owner's private counter (dhurataperbebe.com/admin/leads).
// Only the kind of contact, the page and the browser type are passed on: no IP, name or message.
const TYPES = ["whatsapp", "phone", "form_sent", "form_failed"];
const endpoint =
  process.env.LEADS_ENDPOINT ??
  (process.env.VERCEL_ENV === "production" ? "https://www.dhurataperbebe.com/api/lead" : null);

export async function POST(request: Request) {
  const text = await request.text();
  if (text.length > 1000) return new Response(null, { status: 413 });

  let data: { type?: unknown; path?: unknown };
  try {
    data = JSON.parse(text) ?? {};
  } catch {
    return new Response(null, { status: 400 });
  }
  if (typeof data.type !== "string" || !TYPES.includes(data.type)) return new Response(null, { status: 400 });
  if (!endpoint) return new Response(null, { status: 204 });

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "User-Agent": request.headers.get("user-agent") ?? "" },
      body: JSON.stringify({ site: "mbcartongesso", type: data.type, path: data.path }),
      signal: AbortSignal.timeout(8000),
    });
    return new Response(null, { status: res.ok ? 204 : 502 });
  } catch {
    return new Response(null, { status: 502 });
  }
}
