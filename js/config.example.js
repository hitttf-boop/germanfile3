/* GERMAN FILE — example Supabase configuration (safe to commit).
 * Rename/copy to config.js and replace the placeholders with your project values.
 * NEVER add a service_role key — RLS policies in supabase/schema.sql protect the data. */
(function () {
  const GF = (window.GF = window.GF || {});
  GF.config = {
    supabase: {
      url: 'https://YOUR-PROJECT.supabase.co',
      anonKey: 'YOUR-PUBLIC-ANON-KEY',
      redirectTo: 'https://YOUR-USERNAME.github.io/YOUR-REPO/'
    }
  };
})();
