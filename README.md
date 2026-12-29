# stalwycena-demo

Cloudflare Worker proxy (`stalwycena-demo`) obsługujący statyczny frontend oraz endpoint `/api/verify-demo` kierujący żądania do Supabase Edge Function `verify-demo`.

## Konfiguracja

- **Supabase URL:** `https://vabaoqtzfvdormytrxlp.supabase.co`
- **Sekrety / zmienne w Cloudflare (`Workers & Pages → stalwycena-demo → Settings → Variables and secrets`):**
  - `SUPABASE_URL` — `https://vabaoqtzfvdormytrxlp.supabase.co`
  - `SUPABASE_ANON_KEY` — klucz `sb_publishable_...` (używany tylko w nagłówkach `fetch()` wewnątrz `src/index.js`)
- **Supabase Edge Function (`verify-demo → Settings`):**
  - `Verify JWT with legacy secret` — wyłączone (`OFF`), zapisane przez **Save changes**

## Test

1. Otwórz stronę w trybie incognito i włącz **DevTools → Network**.
2. Wpisz hasło `STAL2026` i sprawdź odpowiedź dla `/api/verify-demo`.

<!-- deploy trigger: 2026-12-29 -->
