# LiftKit Engineering handoff

**Resume prompt** Read this checklist and LIFTKIT.md in glitchserpent-site.
Fetch the latest main before changes. The public homepage is Rakhil TP’s
portfolio. Preserve the approved-user LiftKit workspace and existing Cloudflare
deployment. Confirm the actual state before changing any live configuration.
Keep this file updated. Do not request passwords or codes in chat. Leave the
private lifting repository disconnected until the owner requests integration.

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

## Public portfolio

- [x] Check the owner’s CV, current site and remote main. Preserve the existing 40 MiB PDF, Excel and Word upload workflow.
- [x] Introduce a public professional profile with the CV photo, experience, credentials and email contact. The owner approved including the phone number and nationality in the downloadable PDF.
- [x] Expand About and Experience, verify the QR code and test the About-only download on desktop and mobile.
- [x] Put Log in and Sign up at the top and verify approved users go directly to LiftKit.
- [x] Check desktop and phone layouts, navigation, CV download and privacy. Test authentication, approval, recovery, sign-out, draft editing and both plan flows with simulated accounts and engine responses.
- [x] Integrate the latest equipment PDF workflow. Run type checking, the production build, 13 automated tests and the isolated database permissions suite.
- [x] Add an interactive crane panorama and matching Blueprint view, three notes on lifting operations, a career timeline and motion that respects device preferences.
- [x] Test the crane controls and note placement in Chromium from 320 to 2560 px. Check touch, keyboard, reduced motion, portfolio navigation and both LiftKit workflows with simulated accounts.
- [x] Move About, Experience and Credentials to separate public pages. Keep Contact on the homepage and support bookmarks to the former sections.
- [x] Verify desktop and mobile menus, direct links, refresh, browser history, keyboard navigation, CV downloads, expandable role details and return to Contact. Exercise signup, login, owner approval and the workspace from the new pages with simulated accounts.
- [x] Align the portfolio header, homepage introduction, experience timeline and contact section. Show the interactive crane first on phones and fit account forms to short screens. Keep the desktop contact and email controls in a compact footer row.
- [x] Check all four public pages and both account dialogs at 43 widths from 320 to 2560 px. Test Contact from each page in landscape and portrait, the CV link, keyboard controls and the startup fallback with JavaScript disabled.

For every release, verify both GitHub checks and the Cloudflare Pages check for
the latest main commit. Confirm the homepage, /about, /experience, /credentials,
public CV, login and signup on https://glitchserpent.com after Pages finishes.

## Public Learning update

- [x] Start from the latest main. Preserve the 80 existing lessons and keep all private material out of the site.
- [x] Add a clear Learning link in both menus, a gold library button and separate featured note actions.
- [x] Add seven original illustrated practice scenarios, feedback and a scored self-assessment.
- [x] Check 28 widths from 320 to 2560 px, touch and keyboard navigation, direct lesson links, search, feedback, scoring and retries.
- [x] Verify the Pages build, type checking, 18 automated tests and the isolated database permissions suite. Check the Learning bundle and confirm that only the existing public CV ships as a PDF.

## Live setup

- [x] Confirm the existing deployment on https://glitchserpent.com uses Cloudflare Pages and the deployed frontend has public Supabase configuration. Leave DNS and provider settings intact.
- [x] Earlier Supabase preflight was read-only. It showed an empty project at that time. Deployment has changed since that check.
- [ ] When requested, confirm actual production tables, RLS, email delivery, redirects and owner status before running any database setup. Do not assume the project is still empty.
- [ ] Verify real account approval, private drafts, password reset and revocation with designated test users. Local tests used simulated accounts.

## Separate future phase

- [ ] Only when requested, review the private engine repository. Confirm units, formats, missing inputs, limits and runtime needs. Validate each output with independent engineering cases. No compliance or safety approval is implied.
- [ ] Implement an isolated private adapter with PDF and Office parsing safeguards and rate limits. Verify the full and drawing-only outputs in staging before connecting the LIFTKIT_ENGINE Service Binding. No engine code belongs in the website repository.

## Reading a lift plan

- [x] Add Chapter 11 with a plan, side elevation and rigging detail for one fictional skid move. Use original diagrams with study-only markings.
- [x] Add four interactive callouts per view, examples, common mistakes, quizzes, search and direct links.
- [x] Check 28 screen widths, touch and keyboard controls, direct links, all 12 drawing callouts, quizzes, search and existing lessons. Pass the type check, Pages build, 19 tests and isolated database permissions suite.

## Member Learning access

- [x] Replace the public lessons with a login prompt. Preserve direct lesson links after approval and add Learning and Lifting plans links to the member header.
- [x] Check the Supabase session and current approval on the server before sending course data. Keep lesson text and the question bank out of the static client build.
- [x] Test approval, revocation, logout, direct links, featured notes, practice and draft preservation with simulated accounts at 320, 390 and 1280 px. Run 20 tests, the isolated database suite, type checking and the Pages build.
- [ ] Verify a real approved sign-in with a designated test account when available. Public repository visibility is independent of site access.

## Public quick notes

- [x] Move the eight short notes to the homepage and remove the duplicate member carousel. Omit book and page references in the public notes. Link each to its matching lesson after sign-in.
- [x] Check all eight notes on mobile and desktop, simulated pending and approved accounts, draft retention and sign-out. Verify the public build excludes course questions and other lessons. Pass type checking, 21 tests and the isolated permissions suite.

## Lifting Supervisor CV

- [x] Replace the public CV with the owner's Lifting Supervisor PDF, unchanged, and serve it as Rakhil-TP-CV.pdf. Confirm its QR code leads to https://glitchserpent.com/.
- [x] Match the About text, role titles and job dates to that CV. Leave the instructor profile and course wording as they are.
- [x] Check About and Experience at 500 and 1366 px on the branch preview. Pass the type check, 32 tests, the database suite and the Pages build in GitHub Actions.
