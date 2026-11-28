import { keyId } from "@/lib/apikey";

/** The keyed feed: the same JSON as /api/v1/prices.json, for a key in ?key= or an Authorization: Bearer header. */
export async function GET(req: Request) {
  const secret = process.env.API_KEY_SECRET;
  const url = new URL(req.url);
  const key = url.searchParams.get("key") ?? req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? null;
  const id = secret ? keyId(key, secret) : null;
  const cors = { "Access-Control-Allow-Origin": "*" };
  if (!id) return Response.json({ error: "Missing or unknown API key. Get a free one at /api#key." }, { status: 401, headers: cors });

  console.log(`api call ${id}`); // one line per call, so usage per key shows in the Vercel logs
  const file = await fetch(new URL("/api/v1/prices.json", url.origin));
  if (!file.ok) return Response.json({ error: "Prices are unavailable right now. Try again in a minute." }, { status: 502, headers: cors });
  return new Response(file.body, { headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
