ANNIE0001111 V5.0 — AUTOMATED GUESTBOOK
=======================================

IMPORTANT
---------
This is a prepared integration package, not a live connected backend yet. The existing public V4.2 site remains unchanged until the Supabase setup is complete and the V5 files are uploaded. Do not publish the new files until the database, Edge Function, and admin login have been tested.

Because account creation, API keys, and administrator access are involved, ask a parent/guardian to help create and own the Supabase and API accounts. Never send passwords, service-role keys, or moderation API keys in chat or put them in a public website file.

WHAT V5 DOES
------------
- A visitor submits a message (maximum 500 characters).
- The server checks for obvious email addresses, URLs, and phone-like strings, applies a five-submissions-per-day IP rate limit (only a salted hash is stored), then calls the OpenAI Moderation API.
- If the moderation result is not flagged, the message is published automatically.
- If flagged, the message remains private and is not shown on the public page.
- If moderation is unavailable, the submission fails closed; it is not published.
- The private admin page lets the allow-listed administrator view stored messages and permanently delete any entry.
- The public wall reads approved messages from Supabase and refreshes on approved inserts/deletes.

Automated moderation is not perfect and cannot guarantee that every unsafe or identifying message is caught. The form asks visitors not to include personal information. Do not publish visitors' names, emails, phone numbers, school details, locations, or other identifying information.

FILES
-----
index.html                         Updated V5 public site; retains V4.2 artwork/design
admin.html                         Private admin login/dashboard (publish as /admin.html)
supabase-config.js                 Public project URL + anon/publishable key placeholders only
supabase/migrations/*.sql          Database tables and row-level security
supabase/functions/guestbook-submit/index.ts  Server-side moderation/publishing function
supabase/config.toml                Supabase CLI project configuration placeholder

SETUP (GUARDIAN-ASSISTED)
-------------------------
1. Create a Supabase project with a parent/guardian-managed account.
2. Copy the project reference (the short project ID) into supabase/config.toml, replacing the placeholder.
3. In Supabase → SQL Editor, run the complete file:
   supabase/migrations/202612090001_guestbook.sql
4. In SQL Editor, run this separately after replacing the email with the private admin email:
   insert into public.guestbook_admins(email) values (lower('YOUR_ADMIN_EMAIL'));
   Use the same email for the Supabase Auth sign-in. Keep it private.
5. In Supabase → Project Settings → API, copy the Project URL and the publishable/anon key. Put them into supabase-config.js. These values are intended for browser use; NEVER use the service_role key here.
6. In Supabase → Authentication → URL Configuration, set Site URL to:
   https://annie0001111.github.io
   Add this redirect URL:
   https://annie0001111.github.io/admin.html
7. Install the Supabase CLI on a guardian-managed computer, open a terminal in this package folder, then run:
   supabase login
   supabase link --project-ref YOUR_PROJECT_REF
   supabase functions deploy guestbook-submit
8. Set the server-only moderation key (from a guardian-managed API account):
   supabase secrets set OPENAI_API_KEY=YOUR_API_KEY SITE_ORIGIN=https://annie0001111.github.io RATE_LIMIT_SALT=PASTE_A_LONG_RANDOM_SECRET
   Supabase provides SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to Edge Functions. If your project does not expose them automatically, add them as Edge Function secrets in the dashboard. NEVER put either in a public file.
9. Ensure guestbook_messages is enabled for Realtime in Supabase → Database → Publications. The migration attempts to add it automatically.
10. The migration seeds the first approved note: “Hi! You are doing great! Keep going!” You can remove it later from the admin dashboard.
11. Only after setup succeeds, upload the updated index.html, admin.html, supabase-config.js, all existing art/logo files, and the supabase folder to the ROOT of the existing GitHub repository, preserving the supabase folder structure. Do not upload any secret keys.
12. Test with a harmless note. Confirm it appears on the public Guestbook. Then sign in at:
    https://annie0001111.github.io/admin.html
    Delete the test note and confirm it disappears from the public wall.

ADMIN PAGE
----------
https://annie0001111.github.io/admin.html
Only the email inserted into public.guestbook_admins can read all messages and delete them. Supabase Auth sends a one-time sign-in link; no password is stored in the website.

SECURITY NOTES
--------------
- Never expose the Supabase service_role key or OPENAI_API_KEY in index.html, admin.html, or supabase-config.js.
- The admin email must be allow-listed in the database. Knowing the admin page URL does not grant access.
- This starter version includes a honeypot, contact-detail checks, and a basic daily IP rate limit using a salted hash (no raw IP is stored). It does not include CAPTCHA; add a CAPTCHA layer if spam becomes a problem. A shared household or school network may share the same daily limit.
- Automated moderation can make mistakes. It is a filter, not a guarantee.
