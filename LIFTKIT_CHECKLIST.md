# LiftKit Engineering handoff

**Resume prompt** Read this checklist and LIFTKIT.md in glitchserpent-site. Continue
from the first open setup item, confirm actual state before changes, and keep this file
updated. The owner wants the assistant to handle as much setup as possible. Do not
ask for passwords or codes in chat. Keep the lifting repository disconnected.

## Completed locally

- [x] Replace the old portfolio with responsive registration, sign-in, owner review and a private plan editor.
- [x] Add equipment name imports, draft saving and opening. Keep all engineering and export controls locked.
- [x] Migrate account and data access to Supabase. Require verified email and owner approval for workspace data.
- [x] Replace Oracle deployment with Cloudflare Pages build settings and GitHub checks. The prior Oracle release stopped before SSH and is no longer needed.
- [x] Test the database twice on a local PostgreSQL 17 fixture. Anonymous access, privilege escalation, unverified approval, cross-user access and reads after revocation were blocked.
- [x] Type check and build the static site. Exercise desktop/mobile UI with simulated Supabase responses for signup, pending access, owner approval, saving and reopening a draft, revocation and recovery.
- [x] Confirm the user created both provider accounts and a Supabase project.

## Live setup still to verify

- [x] Verify the cloud network can reach the Supabase and Cloudflare sign-in pages.
- [ ] Establish authenticated dashboard access. The shared browser opened Supabase sign-in. Cloudflare reported a verification error after one reload. No live project settings have been changed.
- [ ] Run supabase/setup.sql in the dedicated project. Check email confirmation is enabled and set up mail delivery for external members.
- [ ] Link Cloudflare Pages to this repository only. Set the two public variables in LIFTKIT.md and verify the Pages deployment.
- [ ] Set the exact Supabase redirect URLs. Confirm the owner's email on the website and run supabase/owner.sql privately.
- [ ] Test real delivery, approvals, private drafts, password reset and revocation on Pages.
- [ ] Review DNS and preserve all existing records before moving glitchserpent.com. Verify HTTPS and account flows after cutover.

## Separate future phase

- [ ] Only when requested, review the lifting engine repository, define units and validate each output with independent engineering cases before enabling any engineering tool. No compliance or safety approval is implied.
