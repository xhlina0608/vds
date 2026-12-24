// VDS Supabase Keep-Alive endpoint for Vercel Schedules
// Node.js Serverless Function. Do not expose service_role key here.

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const cronSecret = process.env.CRON_SECRET;
  const authorization = req.headers.authorization || "";
  if (!cronSecret || authorization !== `Bearer ${cronSecret}`) {
    return res.status(401).json({ ok: false, error: "Unauthorized schedule request" });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseUrl || !anonKey) {
    return res.status(500).json({ ok: false, error: "SUPABASE_URL / SUPABASE_ANON_KEY belum diatur di Vercel." });
  }

  try {
    const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/vds_keepalive`, {
      method: "POST",
      headers: {
        apikey: anonKey,
        Authorization: `Bearer ${anonKey}`,
        "Content-Type": "application/json"
      },
      body: "{}"
    });
    const body = await response.text();
    if (!response.ok) {
      console.error("Supabase keepalive failed:", response.status, body);
      return res.status(502).json({ ok: false, error: "Supabase RPC gagal", status: response.status, detail: body });
    }
    return res.status(200).json({ ok: true, message: "VDS Supabase keep-alive berhasil", result: body });
  } catch (error) {
    console.error("VDS keepalive error:", error);
    return res.status(500).json({ ok: false, error: "Gagal menghubungi Supabase." });
  }
};
