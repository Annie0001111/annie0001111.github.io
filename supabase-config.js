// Public browser configuration only. Safe to publish with Row Level Security enabled.
window.annieSupabase = null;
(function () {
  const SUPABASE_URL = 'https://hinhzrlicbhxekfqpnmv.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhpbmh6cmxpY2JoeGVrZnFwbm12Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY4MDAyMywiZXhwIjoyMTEyMzc2MDIzfQ.IK7P_4vHcQme9T-FuhKiu7knOPrPB-x31mc3QTzx33Y';
  if (!window.supabase) { console.error('Supabase library did not load.'); return; }
  window.annieSupabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
})();
