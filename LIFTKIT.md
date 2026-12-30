# LiftKit Engineering website

The website runs on Cloudflare Pages with Supabase Auth and PostgreSQL. This phase
covers accounts, approval and private drafting. Keep the lifting engine separate.
The ADNOC CP19 label is a reference only. Drafts are unchecked and must never be
used to perform a lift. No load checks, drawings, PDF or CAD/3D exports are enabled.

## Supabase setup

Use a new, dedicated Supabase project. Leave email confirmation on. This setup
creates a profile for every Auth user in the project. It does not import any of
the retired local SQLite accounts or passwords.

1. In SQL Editor run [setup.sql](supabase/setup.sql) as a single query. Repeating it
   preserves data and approvals. The script replaces only the named LiftKit triggers
   and policies. Check for success and the three liftkit tables in the public schema.
2. Leave the private helper schema out of the Data API exposed schemas. The public
   schema must be available through the Data API. Keep row level security on.
3. In Authentication, enable email/password with Confirm email, and set a minimum
   password length of 12. The Supabase default mail sender is limited to project
   team addresses and has a small rate limit. Configure authenticated custom SMTP
   for signup and recovery emails to outside users before inviting them.
4. Find the Project URL under Connect and a **publishable** key under API Keys.
   Enter only these two public values in the Cloudflare build settings. Never use a
   database password, service role, secret key or management token in the frontend.

## Cloudflare Pages

Create a **Pages** project from Git in Workers & Pages. Connect GitHub only to
`rakhiltpdxb-glitch/glitchserpent-site`. The separate lifting engine repository is
not needed. Use these settings.

| Setting | Value |
| --- | --- |
| Production branch | main |
| Framework preset | None |
| Root directory | Repository root |
| Build command | `pnpm run build` |
| Output directory | `dist/public` |
| Node version | 22 |
| PNPM_VERSION | 10.4.1 |
| VITE_SUPABASE_URL | Project URL starting with https and ending in .supabase.co |
| VITE_SUPABASE_PUBLISHABLE_KEY | Public key starting with sb_publishable_ |

Set the two VITE variables for production builds. Disable preview branch deployments
or use an isolated test project for previews. A Pages build fails if the settings
are absent or malformed. Redeploy after changing build settings. GitHub Actions
runs checks with fixture values. Cloudflare builds from Git with the actual values.

## Bootstrap the owner

1. Copy the actual HTTPS Pages URL. Set it as Supabase Authentication → URL
   Configuration → Site URL and allow the exact root URL with trailing slash
   for redirects. Avoid wildcard redirects.
2. On that site, sign up once with the owner's email. Open the confirmation email.
   A pending screen is expected. Nobody becomes owner by signing up first.
3. In the private SQL Editor run [owner.sql](supabase/owner.sql) after replacing
   the quoted placeholder with the confirmed email. Do not edit the public
   repository with account details. Only a verified account can become the owner.
4. Sign in again and verify **Manage access**. The owner approves, rejects or
   revokes verified members. Each member can only access their own drafts and
   equipment. The database checks current approval on every data request.
   Rejected or revoked users may authenticate with Supabase but cannot access
   workspace data. The browser refreshes status on focus and every 30 seconds.

## Test before changing DNS

Use another browser profile and a separate email. Confirm the member is blocked
before approval, then approve them, save a draft, import the sample JSON file and
reopen the saved draft. Revoke access and confirm the member loses access. Test
password reset by email. Check a second account cannot see the first one's plans.

When ready, add the production domain in Pages. For the apex domain, first review
the zone, existing records, DNSSEC and mail delivery requirements. Cloudflare Pages
requires Cloudflare DNS for an apex domain. Keep the domain registration at GoDaddy.
Do not switch nameservers until all existing records have been checked and preserved.
After HTTPS works, update the Supabase Site URL and exact redirect allowlist for
production. Retest sign-in, email confirmation and password reset on the final host.

## Development

Use Node 22 and pnpm 10.4.1. Copy .env.example to .env.local and fill in the two
public test project settings. Use a dedicated development project and allow the
local root URL for email redirects there.

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm run check
corepack pnpm test
corepack pnpm run build
corepack pnpm run dev
```

The database tests run a disposable Docker PostgreSQL 17 container with mock
Auth roles and no network. They never read production credentials. A local build
without public configuration displays an unavailable message and sends no requests.
Only dist/public belongs on Pages. No Oracle server, SSH secrets or API proxy are needed.
