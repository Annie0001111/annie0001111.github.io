
// Public Supabase configuration
// Never put a service-role key or secret key in this file.

window.annieSupabase = null;

(function () {
  const SUPABASE_URL = 'https://hinhzrlicbhxekfqpnmv.supabase.co';

  const SUPABASE_ANON_KEY =
    'sb_publishable_MdyzFYhIhJcuUd1UxAAm7gw_-_qPgnC1';

  if (!window.supabase) {
    console.error('Supabase library has not loaded.');
    return;
  }

  window.annieSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
  );
})();
