# LiftKit Engineering website

The site targets Cloudflare Pages with Supabase Auth and PostgreSQL. The private
engine is disconnected. Drafts and the static crane illustration are unchecked
and must never be used to perform a lift.

## Public portfolio

Signed-out visitors see Rakhil TP’s introduction, the interactive crane and
Contact on the homepage. Edit `client/src/portfolio/Portfolio.tsx` for the
homepage and navigation. The three separate pages at `/about`, `/experience`
and `/credentials` live in `client/src/portfolio/ProfilePages.tsx`.
Contact always leads to `/#contact`. The old section bookmarks still work.
Keep the Cloudflare Pages single-page app fallback so direct links and
refreshes reach the React app. The API route remains separate.

The public Learning links prompt visitors to sign in. Verified, approved
members can switch between the workspace and `/learning` in the header.
The editor stays mounted during navigation so drafts survive the switch.
The Pages Function at `/api/learning` checks Supabase Auth and the current
profile before returning lesson and quiz data. It needs the same Supabase
environment settings as the workspace, with no engine binding. Use Pages
Functions for integration tests. Static Vite preview alone has no API.
Keep member-only course data out of the client build. Repository access is
separate from site access, and public source must contain no private files.

The eight free featured notes appear on the homepage only. Each links to its
corresponding full lesson after login. The library opens on Chapter 1.
Each lesson card links to four slides at
`/learning?lesson=<slug>`. Readers can use the buttons, arrow keys or swipes.
The lesson title determines its URL. Keep existing URLs in mind when renaming
a title. Search and quiz answers stay in memory. The browser stores only
the lesson IDs of passed quizzes per account for progress tracking. These
marks do not grant access or certify training. Full screen uses in-page
viewing on devices without the Fullscreen API.

Four homepage notes have interactive examples for balance, ground pressure,
working radius and sling angles. Keep public examples in Comparison.tsx and
additional lesson activities in Comparisons.tsx.

The separate practice section at `/learning?practice=all` contains original
scenarios and a self-assessment at `/learning?practice=exam`. Edit the cases
and their stable IDs in `client/src/portfolio/practiceTopics.ts`. Each topic has a
practice question with immediate feedback and a different exam question.
Exam answers stay in memory for the attempt and clear on reload or exit.
Use general study examples. Keep private procedures, files and references
outside the repository and public build.

In `client/src/portfolio`, edit `quickNotes.ts` for the public notes,
`featured.ts` for their member-only lesson material and
`libraryNotes.ts` for the additional notes. Chapter numbers follow the list
in `courseIndex.ts`. The art index selects an illustration in `Diagram.tsx`.
`Comparisons.tsx` and `workedData.ts` use lesson slugs for the extra
examples. Cite the relevant course pages and keep practice values independent
of the private lifting engine. The course PDF stays outside the public site.

Chapter 12 covers non-standard rigging. Its notes, quizzes and fixed comparison
cases live in `riggingLessons.ts` behind member access. The drawings illustrate
static models only. Keep the practice data separate from equipment selection.

Chapter 11 starts at `/learning?lesson=plan-view`. Its three views use one
fictional skid move. Edit `liftDrawing.ts` for the lessons and numbered points
and `LiftSketch.tsx` for the illustrations. Keep the points aligned to the
440 × 310 viewBox. The drawing lessons use their own sketches as examples
and have no book page numbers. Keep the study-only label visible.

Only About offers the Download CV button. It serves the approved public PDF
at `client/pages/Rakhil-TP-CV.pdf`. The owner chose to retain the phone number
and nationality in this PDF. It is the owner's Lifting Supervisor CV from
2 January 2027, unchanged. Its QR code leads to https://glitchserpent.com/.
The phone, email and website in the PDF are plain text.

The Blueprint switch in `client/src/portfolio/LiftScene.tsx` reveals a line
drawing of the same crane. The panorama, drawing and three interactive points
share an 1838 × 856 frame. Keep them aligned when changing `heavy-lift.webp`,
`crawler.svg` or `scene.css`. These illustrations describe Rakhil’s work.
They use no private engine data and cannot be used for lift planning.
The controls also work with a keyboard and with reduced motion enabled.

**Log in** and **Sign up** open LiftKit’s account dialogs. Verified, approved
users enter the workspace directly, including on a session refresh. Signing out
returns to the portfolio. An email recovery link opens password reset directly.
The Supabase and Cloudflare instructions below describe initial provisioning.
Inspect existing settings before making any changes to a deployed site.

## Approved user workflows

- **Enter lift details** allows incomplete drafts with a name. Review requires a
  name, crane model, rigging and positive load weight (metric tonnes), working
  radius and boom length (metres). The requested outputs are a lifting drawing,
  a calculation report and the full plan containing both, each as a PDF.
- **Upload plan** accepts one PDF, Excel (.xlsx) or Word (.docx) file up to 40 MiB.
  Selection, basic format checks, replacement, removal and review happen
  locally. The intended result is one drawing PDF only. This file is separate
  from equipment imports and saved drafts.
- **Import equipment data** accepts an equipment PDF up to 30 MiB. The browser
  reads searchable text and suggests crane models and rigging names. Check the
  suggestions against the PDF and edit them before saving. For image-only scans,
  use the page preview and enter names manually. The PDF stays on the device.
  Only the confirmed name lists are sent to Supabase. Each list can contain up
  to 200 names of 100 characters each. PDF imports add to existing suggestions
  unless you select replacement. The original 64 KiB JSON option is still
  available. Neither workflow imports load ratings or performs calculations.
- **Review** lets the user check inputs before sending anything to the engine.
  Generation is disabled while offline. Once connected, only the Generate button
  sends the selected input. Downloads are held in memory. Editing, changing modes,
  signing out or reloading clears the results. Download any needed copies first.

Keep the private lifting repository separate. No generated output can be treated
as permission to lift. Have a qualified engineer review the results.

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

Pages builds the server function from the repository's `functions/` directory.
Use a current Workers compatibility date and make both public Supabase settings
available to the Pages Function at runtime as well as to Vite at build time.
Leave the engine binding unset. The site can run with accounts and drafting only.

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

## Private engine interface for a later phase

The only generation route is [the Pages Function](functions/api/liftkit.ts) at
`/api/liftkit`. The browser uses the current Supabase access token as a bearer
token. Without the private Cloudflare Service Binding `LIFTKIT_ENGINE`, the route
returns 503 without reading the body. When configured, each request checks the
user with Supabase Auth and reads their current profile under row level security.
Only a confirmed, verified and approved user can generate. The same checks run
again before releasing any result.

`GET` checks authorization and binding availability. It does not render anything.
`POST` routes solely by content type. No user token, original filename or cookies
go to the renderer. The designated internal hostname is used only inside the
Service Binding. Never put the engine URL, code, keys or load charts in Vite.

| Browser POST body | Private service route | Required PDF parts |
| --- | --- | --- |
| `application/json` with exactly the six fields in [plan](shared/liftkit.ts), up to 8 KiB | POST /full | drawing, report, full |
| PDF, XLSX or DOCX binary with its [document MIME type](shared/planFiles.ts), up to 40 MiB | POST /drawing | drawing |

The proposed adapter must return HTTP 200 and `multipart/form-data` with a
boundary, exactly one file per required part, each `application/pdf`, up to
16 MiB combined including multipart framing. Return 422 for unusable input.
Unexpected files and partial outputs fail closed. The website rebuilds the
response with fixed filenames and disables caching. No upstream errors,
source files, raw calculation data or extra metadata are returned. The browser
times out after two minutes. Revisit these provisional limits with the engine
owner before binding a real renderer.

Before enabling the binding, validate units, required inputs and engineering
checks against independent test cases. Isolate PDF and Office parsing, limit
decompression and requests, and reject incomplete or ambiguous plans. Never run
embedded code, evaluate formulas or follow external references. PDF markers and
Office ZIP directory checks are only format hints. The private service must
produce fresh, safe PDFs without active content, attachments or secrets.
Verify both workflows with staging data and check revocation during rendering.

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

Tests use simulated Auth and private service responses plus a disposable
PostgreSQL 17 Docker container with mock roles. No production credentials are
required. Vite serves the frontend only. Without public settings the sign-in
screen reports missing configuration. Without the Pages Function the workflow
remains offline. Only `dist/public` is served as static content. The top-level
`functions/` directory is compiled separately by Pages.
