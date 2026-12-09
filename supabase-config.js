// Public browser configuration only. Never put a service-role key or moderation API key here.
// Fill these two values from your Supabase project settings after a parent/guardian helps create it.
window.annieSupabase = null;
(function () {
  const SUPABASE_URL = 'PASTE_YOUR_SUPABASE_PROJECT_URL_HERE';
  const SUPABASE_ANON_KEY = 'PASTE_YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY_HERE';
  if (!window.supabase || SUPABASE_URL.startsWith('PASTE_') || SUPABASE_ANON_KEY.startsWith('PASTE_')) return;
  window.annieSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
})();
