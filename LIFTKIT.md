# LiftKit Engineering

This is the private draft workspace for the future lifting engine. The crane image
and diagram are decorative. The ADNOC CP19 label identifies the intended context.
There is no compliance assessment, engineering calculation or approval of a lift.
Never use a draft to carry out a lift.

## Development

Use Node 24 with Corepack and pnpm 10.4.1. From the project root run

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm run check
corepack pnpm test
corepack pnpm run build
corepack pnpm run dev
```

Development uses Vite on port 3000 with the API under /api. Only use development
and preview on a trusted machine with test data. Production uses the Node server.
The default database path is .liftkit/liftkit.sqlite. Keep the directory private,
outside any public file server and out of source control, images and shared archives.

## Create your owner account

From a private terminal, in the same project root and with the same
`LIFTKIT_DATA_DIR` as the server, run the following after building. Replace the
example email with your own.

```sh
node dist/account.cjs owner you@example.com
```

Choose a unique password at the hidden prompts. Never paste it in chat or put
it in a command argument. The server permits only one owner. A prior public
signup at that address cannot set the owner's password. No default account exists.
Before building you can use `corepack pnpm run account owner you@example.com`.

1. Sign in as the owner and choose **Manage access**. Use **Refresh requests** for new entries.
2. New signups are pending. There is no automated email verification or notification.
   Verify the person and the request through a known independent channel before
   approving it. Anyone can enter a name or email.
3. Approve or reject a request. Revoke access to close existing sessions. A later
   approval requires signing in again. The owner manages access without seeing
   other people's plans.
4. For manual recovery, verify identity first. On the server use
   `node dist/account.cjs reset user@example.com`. This replaces the password,
   ends sessions and preserves access status. Use a secure channel for recovery.
   Browser sessions expire in eight hours, or seven days with Remember me.

## Plans and equipment

Choose **Create new lifting plan**, enter a name, and save a draft. Other fields
can be filled in later. Use positive decimal measurements in metric tonnes and
metres. Reopen drafts with **Open existing plan**. Changes require **Save draft**.
Concurrent changes to the same draft use the last save.

**Import equipment data** offers a downloadable JSON template. The file replaces
the current user's suggestions only. Names are free text, with no load charts,
capacity claims or validation against a model database. Files are limited to 64 KB,
200 entries per list and 100 characters per name. Example file

```json
{"craneModels":["Example crane A"],"rigging":["Example sling A"]}
```

## Release to glitchserpent.com

Use the LiftKit release workflow on main. This service requires Node and SQLite.
Do not deploy the static directory to GitHub Pages. The release checks the
container before rollout. GitHub Actions needs ORACLE_HOST and ORACLE_SSH_KEY
secrets for the ubuntu deployment user. Set ORACLE_KNOWN_HOSTS to a verified
OpenSSH known_hosts entry to pin the server's identity. Otherwise the fresh
runner trusts the first host key it encounters.

This workflow targets one Oracle host with Docker Engine and Compose v2. The
domain's A record must resolve directly to it. Confirm there are no conflicting
IPv6 records, open ports 80 and 443, and restrict SSH access to trusted sources.
An existing external reverse proxy or CDN needs a host-specific deployment instead.
The script retains the old glitchserpent-site container for rollback and uses
a persistent Compose volume for new accounts and plans. Keep backups of the
liftkit_accounts volume. Do not remove volumes during updates.

After deployment, from a private SSH terminal on the host, replace the example
address and run once

```sh
docker exec -it liftkit-app-1 node dist/account.cjs owner you@example.com
```

Check https://glitchserpent.com and /api/health after a rollout. An unconfigured
owner means all signups remain pending. Verify approval and revocation before
onboarding real users. See LIFTKIT_CHECKLIST.md for test steps.

## Alternative Node deployment

For one Node server, deploy the entire built dist directory, including the server
and account command, to a private application directory. Serve only through the
Node app. Example from the parent of dist on a host with Node 24

```sh
export LIFTKIT_DATA_DIR=/var/lib/liftkit
export PORT=3000
node dist/account.cjs owner you@example.com
node dist/index.cjs
```

Pre-create that persistent directory with permissions 0700 for the service user.
Configure the same absolute path for the service and console. Run the owner command
only once. Keep the port private behind an HTTPS reverse proxy. Production cookies
require HTTPS. If exactly one trusted proxy overwrites the forwarded IP header and
direct access is blocked, set `LIFTKIT_TRUST_PROXY=1` for per-client throttling.
Add proxy request limits, restrict server access and protect database backups.
Use a consistent SQLite backup and test recovery before collecting real data.
Review organizational security, privacy and engineering requirements before launch.

## Later integration

The draft shape is defined in shared/liftkit.ts. It is provisional. Connect the
separate lifting repository through the protected API in server/api.ts only after
reviewing its units, required input fields, model data, failure states and output
contract. Keep engine credentials server-side. Restrict jobs, files and results
to their authorized users. The four engine buttons in client/src/liftkit/Workspace.tsx
stay disabled until the corresponding features are integrated and validated.
