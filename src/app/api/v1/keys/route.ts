import { issueKey } from "@/lib/apikey";

// Formspree emails each new key's owner to us (the same account as the alert sign-ups).
const FORM = "https://formspree.io/f/mqpqjvqe";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Issues a free API key at once: { email, building? } in, { key } out. */
export async function POST(req: Request) {
  const secret = process.env.API_KEY_SECRET;
  if (!secret) return Response.json({ error: "API keys are not switched on yet. The open file at /api/v1/prices.json needs no key." }, { status: 503 });

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const building = typeof body?.building === "string" ? body.building.trim().slice(0, 500) : "";
  if (body?.website) return Response.json({ error: "Rejected." }, { status: 400 }); // honeypot: only bots fill it
  if (email.length > 254 || !EMAIL.test(email)) return Response.json({ error: "Write an email address with an @, like name@example.com." }, { status: 400 });

  const { id, key } = issueKey(secret);
  console.log(`api key issued ${id}`);
  // The key works even if the notification fails; the log line above still records it.
  await fetch(FORM, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: "New CostPerToken API key", email, building, keyId: id }),
  })
    .then(async (r) => { if (!r.ok) console.error("formspree notify failed", r.status, (await r.text()).slice(0, 200)); })
    .catch((e) => console.error("formspree notify failed", e));

  return Response.json({ key });
}
