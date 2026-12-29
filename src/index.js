const DEFAULT_SUPABASE_URL = "https://vabaoqtzfvdormytrxlp.supabase.co";

function normalizeBaseUrl(raw) {
  const cleaned = String(raw || "")
    .trim()
    .replace(/^\[|\]$/g, "")
    .replace(/\/+$/, "");
  if (!cleaned.startsWith("https://")) {
    return DEFAULT_SUPABASE_URL;
  }
  return cleaned;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/verify-demo") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204 });
      }
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ ok: false, error: "Method not allowed" }), {
          status: 405,
          headers: { "Content-Type": "application/json" },
        });
      }

      const supabaseUrl = normalizeBaseUrl(env.SUPABASE_URL);
      const secretKey = String(env.SUPABASE_ANON_KEY || "").trim();
      const bodyText = await request.text();

      const headers = {
        "Content-Type": "application/json",
      };
      if (secretKey) {
        headers.apikey = secretKey;
        headers.Authorization = `Bearer ${secretKey}`;
      }

      try {
        const upstream = await fetch(`${supabaseUrl}/functions/v1/verify-demo`, {
          method: "POST",
          headers,
          body: bodyText,
        });

        const responseText = await upstream.text();
        return new Response(responseText, {
          status: upstream.status,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(
          JSON.stringify({
            ok: false,
            error: "Upstream fetch failed",
            target: supabaseUrl,
            details: err instanceof Error ? err.message : String(err),
          }),
          {
            status: 502,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
    }

    return env.ASSETS.fetch(request);
  },
};
