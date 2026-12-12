// src/libs/supabaseClient.ts
//
// The single Supabase client for the whole app. Everything that used to go
// through the Express backend now goes through here.
import { createClient } from "@supabase/supabase-js";
import publicConfig from "./supabasePublic.json";

export const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL as string) || publicConfig.url;
export const supabaseAnonKey = (import.meta.env.VITE_SUPABASE_ANON_KEY as string) || publicConfig.publicKey;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail loudly in dev rather than silently 401-ing on every request.
  console.error(
    "[supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY are missing. " +
      "Set the browser-safe public config or local .env overrides."
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Set persistSession to false to go back to the old "log in on every page
    // load" behaviour of the in-memory AuthContext.
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storageKey: "envoy-auth",
  },
});

export default supabase;
