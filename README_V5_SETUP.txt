ANNIE0001111 — GUESTBOOK CONNECTION PATCH
==========================================

This package keeps the existing V5 visual design and uses the already-deployed Supabase function at /functions/v1/quick-service. It does NOT require a paid OpenAI API key.

CURRENT WORKFLOW (FREE)
- Visitors submit messages; the deployed function stores them as pending.
- Only approved messages appear publicly.
- Admin signs in by email magic link, then can approve, keep private, or delete messages.
- This is manual review, NOT automatic AI safety moderation.

FILES
- index.html: Guestbook now calls the deployed quick-service function and reads approved rows.
- supabase-config.js: public URL and publishable key only.
- admin.html: private review dashboard.
- supabase/migrations/202612090002_guestbook_admin.sql: adds admin permissions to the existing table.

ONE-TIME SUPABASE SETUP
1. In Supabase Dashboard > SQL Editor, run the complete file supabase/migrations/202612090002_guestbook_admin.sql.
2. In that SQL file, replace YOUR_ADMIN_EMAIL with the email address that will receive the admin sign-in link, then run the final INSERT line separately. Do not share this email or any secret key in chat.
3. In Supabase > Authentication > URL Configuration, set Site URL to https://annie0001111.github.io and add https://annie0001111.github.io/admin.html as a Redirect URL.
4. Upload index.html, admin.html, and supabase-config.js to the repository root, replacing the existing files. Upload the supabase folder too (it contains the migration for reference). Do not replace artwork or logo files.
5. Open https://annie0001111.github.io/admin.html, request a sign-in link using the allow-listed email, and check that pending messages appear.

IMPORTANT
- The browser key in supabase-config.js is a publishable key. Never place a Supabase secret/service-role key in a public file.
- The existing quick-service Edge Function must remain deployed. This package calls that exact function URL.
- Do not enable public update/delete permissions. Admin-only RLS policies restrict those actions.
- Free setup does not provide automatic AI moderation. Review messages before publishing them.
