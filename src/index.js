const DEFAULT_SUPABASE_URL = "https://vabaoqtzfdormytrxlp.supabase.co";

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

      const supabaseUrl = env.SUPABASE_URL || DEFAULT_SUPABASE_URL;
      const anonKey = env.SUPABASE_ANON_KEY || "";
      const bodyText = await request.text();

      const upstream = await fetch(`${supabaseUrl}/functions/v1/verify-demo`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(anonKey ? { apikey: anonKey, Authorization: `Bearer ${anonKey}` } : {}),
        },
        body: bodyText,
      });

      const responseText = await upstream.text();
      return new Response(responseText, {
        status: upstream.status,
        headers: { "Content-Type": "application/json" },
      });
    }

    return env.ASSETS.fetch(request);
  },
};
