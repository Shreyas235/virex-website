import { revalidateTag } from "next/cache";

// Strapi calls this (Settings → Webhooks) after content is published,
// so the website refreshes. Send header: x-revalidate-secret.
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || request.headers.get("x-revalidate-secret") !== secret) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag("strapi", "max");
  return Response.json({ ok: true });
}
