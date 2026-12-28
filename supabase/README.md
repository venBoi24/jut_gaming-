# Supabase

This directory holds the local configuration for your Supabase project, along with the migrations, functions, and seed data you add over time. Commit it to version control, but leave out local CLI state such as `.temp/` and any file with secrets, like `functions/.env`.

Run `supabase --help` to see what the CLI can do, or read the [local development guide](https://supabase.com/docs/guides/local-development).

[Supabase](https://supabase.com) is an open source Postgres development platform.

## Admin Dashboard

Admin authorization requires both the server-controlled Auth `app_metadata.role = "admin"` claim and the sole matching UUID in `public.admin_identity`. The browser never assigns either value. Do not provision an Admin until the intended existing Auth user has been identified and matched to its profile by UUID.

The dedicated Admin setup uses `admin-invite` for a one-time, server-only Auth Admin invitation and `admin-invite-completion` for the invitee's verified setup session. The invitation endpoint refuses browser-origin requests, requires a temporary `ADMIN_PROVISIONING_SECRET`, and checks for an existing Auth email/identity, any existing Admin role, and the singleton table before sending. It creates a new UUID with profile metadata required by the existing Auth signup trigger, marks the invitation as pending, and does not assign the Admin role. The completion endpoint requires a verified invite session for that exact pending UUID; after the invitee sets their own password, it claims the singleton row and sets the server-controlled role. The existing normal user is never updated or used as the target identity. Both endpoints fail closed until the Admin migration is applied.

Privileged account operations run in the `admin-dashboard` Edge Function. It verifies the bearer token with Supabase Auth and checks the singleton Admin identity on every request. The `20261228140000_admin_profile_read_access.sql` migration grants `service_role` read access only to the profile columns required by server-side Admin and username-login lookups; it does not grant profile access to browser roles. Keep `SUPABASE_SERVICE_ROLE_KEY` in the Supabase Edge Function runtime only.

`admin_account_status` is a server-only suspension record. The restrictive RLS helpers deny protected-content and protected-media reads for suspended accounts, including existing sessions, Auth bans, and the server-controlled suspension claim. Admin-managed Auth ban expirations are recorded so a later Auth ban changed outside this dashboard is not silently cleared during reactivation. Signed media and avatar URLs expire after 60 seconds; URLs already issued can remain usable until expiry.

`admin_activity_logs` contains backend-written audit events and is readable through RLS only by the configured active Admin. The registration trigger records new registrations without copying email, phone, or credentials into the log. Permanent user deletion is deliberately blocked: `public.profiles.id` cascades from `auth.users.id`, Storage objects do not have an Auth-user foreign key, avatar paths are not foreign keys, and `auth.scim_users.user_id` uses a no-action delete rule. Storage cleanup, SCIM-linked-account handling, and non-analytics retention need separate review before user deletion is implemented.

## Website Analytics

`track-page-view` records allowlisted public-route views. The browser skips all Vite development builds and localhost/loopback hosts. The Edge Function accepts only the exact HTTPS `SITE_ORIGIN`, rejects requests without that origin, validates the public route and matching event fields, and applies a best-effort per-session rate limit. Origin headers are not proof of a genuine human visit: non-browser clients can forge them, so analytics are aggregate telemetry, not abuse-proof evidence.

An analytics event stores a random visitor UUID and session UUID, route path without query parameters, section/content ID, coarse device/source categories, and server timestamps. The source category is derived from the referrer host; raw referrers, profile fields, passwords, and Auth tokens are not written to `analytics_events`. Supabase Edge Function logs separately include request metadata, including client IP information. The frontend sends events only when `VITE_SITE_ORIGIN` matches the browser's exact origin; set this non-secret Vite variable to `https://jutgaming.vercel.app` for the production build and leave it unset in preview/local builds. The dashboard query and `admin_analytics_report` exclude only the two owner-identified QA event UUIDs `ed9bbf24-a7ca-48b9-813e-e5bed0308716` and `06956bc3-e9ae-4063-928b-32298c48ba73`.

`20261228150000_analytics_retention_and_account_guards.sql` schedules a daily deletion of analytics rows older than 90 days. The function references only `public.analytics_events` and preserves the two QA IDs above. It is not executable by `anon`, `authenticated`, or `service_role`; the scheduled job runs as its database owner. Account, profile, media, and Admin activity rows are not affected by this retention job.

The shared helper's `ALLOWED_ORIGINS` applies to authenticated Admin and invitation-completion browser calls; it includes localhost for local development. The page-view tracker uses only the exact production `SITE_ORIGIN`. Configure `SITE_ORIGIN` to the exact production site origin and retain `ALLOWED_ORIGINS` for trusted deployed browser origins. Add the production `${origin}/auth/callback` and `${origin}/reset-password` URLs to Supabase Auth's redirect allow list before invitation/recovery use. `track-page-view` and `sign-in-with-username` have JWT verification disabled because they are public pre-authentication endpoints; Admin functions must retain JWT verification and independent server-side authorization.

The unique-visitor count is the number of distinct ephemeral browser identifiers, not people. Session duration and bounce rate are intentionally omitted because reliable engagement timing is not collected. No historical analytics are backfilled.

The `20261228111500_restrict_protected_media_reads.sql` migration replaces the broad authenticated Storage-read policy with a published-content check. The `20261228120000_admin_dashboard_data.sql` migration adds Admin authorization, account status, audit and analytics tables, RLS policies, and the analytics report function. Review and apply these migrations through the approved Supabase CLI workflow; never reset the production database.

### Production rollout checklist

1. Confirm the intended account using trusted Auth identity. Do not use mutable profile metadata as identity proof. For the new dedicated account, do not reuse or alter the existing normal account.
2. Review and apply only the pending migrations through the approved migration workflow without resetting the database. Never use `db reset` against production.
3. Deploy `admin-dashboard`, `admin-invite`, `admin-invite-completion`, `track-page-view`, and `sign-in-with-username`. Retain JWT verification for `admin-dashboard` and `admin-invite-completion`; `admin-invite` uses a temporary server-only secret and rejects browser-origin calls.
4. Configure Edge Function secrets: `ALLOWED_ORIGINS` for the production Vercel/custom domains and `SITE_ORIGIN` for the exact production origin. Supabase provides `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the Edge Function runtime; never place the service-role key in frontend variables.
5. Only when explicitly approved, set a high-entropy `ADMIN_PROVISIONING_SECRET` in Supabase Edge Function secrets, call `admin-invite` from a trusted server-side client with no browser Origin, then remove the temporary secret immediately. The function checks exact target email/identity and reports an existing account without changing it or creating a duplicate. Never call it to re-invite an active pending account.
6. Add exact production `/auth/callback` and `/reset-password` URLs to Supabase Auth's redirect allow list before sending the invitation. The invite link redirects to `/auth/callback?type=invite`; the invitee sets their password there through the normal reset/setup page. Admin authorization is assigned only after the server validates the invitation session and singleton UUID.
7. Verify normal login, Admin authorization, recovery, audit writes, analytics collection, account suspension enforcement, and the protected-media policy after rollout. Do not enable permanent deletion until Storage/SCIM cleanup and retention are approved.
