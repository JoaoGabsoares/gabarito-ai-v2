/**
 * Cliente Supabase com verificação de ambiente.
 * Ativado automaticamente quando VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY estiverem definidos.
 */
export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
);

export const getSupabaseConfig = () => ({
  url: import.meta.env.VITE_SUPABASE_URL || '',
  anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  isConfigured: isSupabaseConfigured
});
