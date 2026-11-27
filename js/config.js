/* GERMAN FILE — Supabase configuration.
 *
 * Copy this file to config.example.js as a template. Fill in the values from
 * Supabase → Project Settings → API. The anon key is public by design; never put a
 * service_role key here (see supabase/schema.sql for RLS security).
 *
 * Leave the values empty to use LOCAL MODE (progress lives in this browser only).
 */
(function () {
  const GF = (window.GF = window.GF || {});
  GF.config = {
    supabase: {
      url: '',
      anonKey: '',
      redirectTo: '' // optional; defaults to the current page URL
    }
  };
})();
