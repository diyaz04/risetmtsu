import { db } from "@/lib/db"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"
export const maxDuration = 30

// Dipanggil Vercel Cron (lihat vercel.json) agar project Supabase tidak di-pause
// karena tidak aktif. Vercel otomatis mengirim "Authorization: Bearer $CRON_SECRET".
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 })
  }

  try {
    const started = Date.now()
    const users = await db.user.count()
    return Response.json({ ok: true, users, ms: Date.now() - started, at: new Date().toISOString() })
  } catch (e) {
    console.error("[cron/keepalive] gagal", e)
    return Response.json({ ok: false, error: "Database tidak dapat dijangkau" }, { status: 500 })
  }
}
