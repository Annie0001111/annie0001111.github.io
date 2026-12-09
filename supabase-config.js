// Public browser configuration only. Safe to publish with Row Level Security enabled.
window.annieSupabase = null;
(function () {
  const SUPABASE_URL = 'https://hinhzrlicbhxekfqpnmv.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_MdyzFYhIhJcuUd1UxAAm7gw_-_qPgnC1';
  if (!window.supabase) { console.error('Supabase library did not load.'); return; }
  window.annieSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
})();
