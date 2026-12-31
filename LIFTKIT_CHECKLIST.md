# LiftKit Engineering handoff

**Resume prompt** Read this checklist and LIFTKIT.md in glitchserpent-site. The
interfaces are ready. The owner deferred provider and engine connections. When
asked to resume hosting, start with the first open live setup item. Confirm the
current state and keep this file updated. Handle as much setup as possible. Do
not ask for passwords or codes in chat. Keep the lifting repository disconnected
until the owner explicitly requests engine integration.

## Completed locally

- [x] Replace the old portfolio with responsive registration, sign-in, owner review and a private plan editor.
- [x] Add equipment PDF imports up to 30 MiB with local preview and editable crane and rigging suggestions. Preserve JSON imports, draft saving and opening. Keep generation locked while the engine is disconnected.
- [x] Migrate account and data access to Supabase. Require verified email and owner approval for workspace data.
- [x] Replace Oracle deployment with Cloudflare Pages build settings and GitHub checks. The prior Oracle release stopped before SSH and is no longer needed.
- [x] Test the database twice on a local PostgreSQL 17 fixture. Anonymous access, privilege escalation, unverified approval, cross-user access and reads after revocation were blocked.
- [x] Type check and build the static site. Exercise desktop/mobile UI with simulated Supabase responses for signup, pending access, owner approval, saving and reopening a draft, revocation and recovery.
- [x] Confirm the user created both provider accounts and a Supabase project.

## LiftKit interfaces

- [x] Reconcile with main, including the sign-in credit for Rakhil TP.
- [x] Add full-plan entry, PDF, Excel and Word uploads for a drawing only, review and separate result downloads.
- [x] Add a same-origin API boundary that remains offline without a private service binding.
- [x] Verify both workflows on phone and desktop layouts with simulated accounts and PDF responses. Check offline review, no automatic uploads, download counts, failed requests and clearing old results after edits.
- [x] Run the Pages Function in a local Workers simulator against test doubles. Verify both routes, approval and output filtering. Check revocation during rendering, the 40 MiB upload limit and multi-block Office directories.
- [x] Record the proposed private service contract and provisional limits in LIFTKIT.md. The upload interface currently assumes one PDF, .xlsx or .docx file up to 40 MiB.

## Live setup deferred by owner

- [x] Verify the cloud network can reach the Supabase and Cloudflare sign-in pages.
- [x] Signed into the free Supabase project and ran a read-only preflight. It showed zero public tables, accounts and custom Auth triggers. No migration was run.
- [ ] Recheck dashboard access when resuming. Cloudflare last showed a verification error. No live project settings have been changed.
- [ ] Run supabase/setup.sql in the dedicated project. Check email confirmation is enabled and set up mail delivery for external members.
- [ ] Link Cloudflare Pages to this repository only. Set the two public variables in LIFTKIT.md and verify the Pages deployment.
- [ ] Set the exact Supabase redirect URLs. Confirm the owner's email on the website and run supabase/owner.sql privately.
- [ ] Test real delivery, approvals, private drafts, password reset and revocation on Pages.
- [ ] Review DNS and preserve all existing records before moving glitchserpent.com. Verify HTTPS and account flows after cutover.

## Separate future phase

- [ ] Only when requested, review the private engine repository. Confirm units, formats, missing inputs, limits and runtime needs. Validate each output with independent engineering cases. No compliance or safety approval is implied.
- [ ] Implement an isolated private adapter with PDF and Office parsing safeguards and rate limits. Verify the full and drawing-only outputs in staging before connecting the LIFTKIT_ENGINE Service Binding. No engine code belongs in the website repository.
