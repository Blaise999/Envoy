# Cloudflare Pages deployment

Do not deploy until the public key is filled in and the security review is complete.

1. Supabase project Settings → API Keys: copy only the publishable key (or legacy anon key) for the project in src/libs/supabasePublic.json. Set its publicKey field. Never commit a service_role key, sb_secret key, database password, Resend key, or OTP secret.
2. Cloudflare Pages: React (Vite); build command npm run build; output dist; production branch main after review and merge. No Cloudflare environment variables needed once the public config is complete.
3. Leave Supabase database, Auth, Storage and Edge Functions in place. Resend credentials and OTP_PEPPER stay in Supabase Edge Function Secrets.
4. Verify /diagnostic, registration email, login, tracking, and photo upload after a clean build.

Security: removed suspicious padded code from frontend build entrypoints and removed forced process exit from Vite. This is not a full compromise audit. Review remaining source/dependencies and deployment history, rotate exposed credentials, and review database/storage RLS before deployment. Separate legacy backend unchanged.
