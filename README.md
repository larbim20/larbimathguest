# Limitless Math (larbimathguest.com) — READ FIRST

**Production is the Netlify agent-built deploy from Dec 22, 2026 (deploy 6b2ae711),
restored and LOCKED on Dec 28, 2026. Do NOT publish this repo over it.**

This site is a server-rendered app (TanStack Start on Netlify Edge Functions,
with Netlify DB). It is NOT a static site. The files in this repo are only a
partial static snapshot (JS/CSS bundles, icons, logo) saved for reference —
there is no static index.html that can reproduce the real pages. Publishing
this snapshot as-is makes every page show the app's "404 Page not found"
(this happened on Dec 28, 2026 and was fixed by restoring + locking the
Dec 22 deploy).

To change the live site, use the Netlify agent (Agent Runners) as before, or
first recover the full source project and set up a proper build here.

Supabase backend for future features: project "larbimath"
(ref wceuykttaxgixzgkiyst) with tables subscribers + contact_messages
(anon insert-only). Keys are in the Netlify env vars VITE_SUPABASE_URL /
VITE_SUPABASE_ANON_KEY. supabase-config.js / subscribe.js in this repo were
an experiment for the static snapshot and are NOT part of the live site.
