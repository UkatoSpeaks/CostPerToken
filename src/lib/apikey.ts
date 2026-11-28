import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

// A key is cpt_ + a random id + an HMAC of that id. The server checks a key by re-signing its id, so no key is ever stored.
// shortcut: no per-key revocation; changing API_KEY_SECRET revokes every key. Add a revoked-id list once someone abuses one.
const sign = (id: string, secret: string) => createHmac("sha256", secret).update(id).digest("hex").slice(0, 32);

export function issueKey(secret: string) {
  const id = randomBytes(8).toString("hex");
  return { id, key: `cpt_${id}${sign(id, secret)}` };
}

/** The key's id when the key is genuine, else null. */
export function keyId(key: string | null, secret: string): string | null {
  const m = /^cpt_([0-9a-f]{16})([0-9a-f]{32})$/.exec(key ?? "");
  if (!m) return null;
  return timingSafeEqual(Buffer.from(m[2]), Buffer.from(sign(m[1], secret))) ? m[1] : null;
}
