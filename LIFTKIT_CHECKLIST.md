# LiftKit Engineering handoff

**Goal** Replace the GlitchSerpent portfolio with a private lifting plan workspace.
The owner must approve every signup. The separate lifting repository will supply
engineering functionality in a later phase. ADNOC CP19 is a reference only.
Drafts must never be represented as checked plans or approved for lifting.

**Resume prompt** Read LIFTKIT_CHECKLIST.md in glitchserpent-site, inspect git status
and the working files, then continue the first incomplete implementation step.
Update this file as you go. Preserve user changes. Only deploy when requested. Never invent
engineering results or store credentials in this file.

## Phase 1
- [x] Inspect React, Vite, Express and existing static hosting. Baseline commit 3b4918d.
- [x] Plan owner approval, private drafts, and an integration boundary with lifting.
- [x] Build server account storage, private owner setup, session checks and approval controls.
- [x] Add per-user draft storage and validated equipment import.
- [x] Replace portfolio with responsive sign-in, signup, pending and owner screens.
- [x] Build plan editor, open/save and inactive engine actions.
- [x] Verify type check, build, API authorization, storage and desktop/mobile UI.
- [x] Document startup, deployment requirements and test results.

## Later, with the owner
- [x] Review or replace the legacy automatic Pages and Oracle workflows before pushing to main.
- [ ] Provision a persistent database, HTTPS and the owner account on the chosen host.
- [ ] Review the lifting repo, agree on versioned inputs, units and output formats, and integrate behind the approved-user API.
- [ ] Validate against independent engineering cases and applicable requirements before enabling checks, drawings, PDF and CAD/3D exports.

## Current state and verification

Phase 1 is implemented. No real owner account, email service or engine integration. Read LIFTKIT.md for startup, owner creation and production requirements. Use Node 24 and Corepack pnpm 10.4.1. In the original cloud checkout, if needed, set

```sh
export XDG_CACHE_HOME=/workspace/.cache XDG_DATA_HOME=/workspace/.local/share COREPACK_HOME=/workspace/.cache/corepack NODE_USE_ENV_PROXY=1
```

- TypeScript check and Vite plus Node production build passed.
- One Node API integration test passed with a temporary SQLite database. It covers pending and rejected login, approval, owner-only actions, cross-account isolation, validation, revocation, logout and persistence after reopening.
- Chromium desktop (1366 × 768) and mobile emulation (390 × 844) passed against both Vite and the built Node server. Repeat with two browser profiles and temporary data.
  1. Create the owner from the console. Register a member in the other profile and confirm pending login is blocked.
  2. Approve the member in Manage access. Sign in, download the equipment template and import it.
  3. Fill and save a draft. Reload and reopen it. Check the four engineering tools remain locked.
  4. Revoke the member from the owner profile. Confirm a new save is blocked. Sign out the owner.
- Live HTTPS hosting, real devices, and the separate lifting engine are untested.

For another chat, share the LiftKit source ZIP or the current checkout including new files. Never include the database or passwords.

## Publication request

The owner requested replacing the live GlitchSerpent website with LiftKit and merging into main. No owner password or account change requested.
- [x] Confirm GitHub main baseline 3b4918d and retest the app locally.
- [x] Replace static runtime with a Node 24 container and add a database health endpoint.
- [x] Verify container, TLS proxy configuration and production workflow syntax locally.
- [x] Fast-forward main to 6909448 and verify the remote SHA.
- [x] GitHub Actions [release 52745258294](https://github.com/rakhiltpdxb-glitch/glitchserpent-site/actions/runs/52745258294) passed install, type check, API tests, production build and container checks. It created the release artifact.
- [ ] Publish the app. The deploy step stopped before SSH because the workflow did not receive one or both of ORACLE_HOST and ORACLE_SSH_KEY. No host was updated by that run.
- [ ] Confirm the live provider. For direct Oracle hosting, check DNS and the repository's Actions secrets, then rerun the failed job. For another provider, adapt the deployment target before running it. See LIFTKIT.md.
- [ ] Verify the public HTTPS homepage and /api/health, then provision the owner privately. No live URL has been verified.

## Current phase — Cloudflare Pages and Supabase

The owner has both accounts. Migrate only the website in glitchserpent-site. Leave the separate lifting engine disconnected. Supersede the Oracle deployment instructions above.
- [x] Confirm Supabase project name and both accounts. Dashboard sessions remain private to the owner.
- [x] Test Supabase SQL permissions and repeatability against local PostgreSQL 17.
- [ ] Run supabase/setup.sql in the dedicated Supabase project and confirm success.
- [ ] Implement verified accounts, password recovery, owner review, and private drafts with Supabase.
- [ ] Configure a static Cloudflare Pages build and remove the Oracle deployment job.
- [ ] Test locally, document the dashboard steps, and publish the website code to main.
- [ ] Connect the actual Supabase project and Cloudflare account, then test on the Pages URL before DNS cutover.
