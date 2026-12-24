// VDS Supabase keep-alive. Pattern matches septino.id and BendaharaKu:
// Vercel Cron (GET) -> protected API route -> lightweight Supabase REST query.

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const cronSecret = process.env.CRON_SECRET;
  const authorization = req.headers.authorization || "";
  if (!cronSecret || authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ ok: false, error: "Unauthorized" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return res.status(500).json({
      ok: false,
      error: "SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum diatur di Vercel."
    });
  }

  try {
    // Read-only query to the existing VDS app_state table; no application data changes.
    const url = `${supabaseUrl.replace(/\/$/, "")}/rest/v1/app_state?select=site&limit=1`;
    const response = await fetch(url, {
      method: "GET",
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`
      }
    });

    const detail = await response.text();
    if (!response.ok) {
      console.error("VDS Supabase keep-alive failed:", response.status, detail);
      return res.status(502).json({ ok: false, error: "Supabase query gagal", status: response.status });
    }

    return res.status(200).json({ ok: true, message: "VDS Supabase keep-alive berhasil" });
  } catch (error) {
    console.error("VDS keep-alive error:", error);
    return res.status(500).json({ ok: false, error: "Gagal menghubungi Supabase." });
  }
};
