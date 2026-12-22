# `guest.is-a.dev` — not registered

`guest.is-a.dev` is still unclaimed, but it could not be registered through an agent.

- **PR:** https://github.com/is-a-dev/register/pull/67104 — `Register guest.is-a.dev (dns-preflight)`
- **Result:** closed as `status: denied`, `reason: ai generated pr`.
- **Checks:** `Label`, `Template` and `Tests` all passed; the separate `Filter out AI-generated PRs` check triggered the denial.

is-a.dev's [AGENTS.md](https://github.com/is-a-dev/register/blob/main/AGENTS.md) says the project does not accept AI-generated pull requests and that agents must not submit them on a user's behalf. Its review bot enforces this automatically. A registration PR therefore has to be written and submitted directly by a human account.

The files in this folder remain for reference:

- [`guest.json`](./guest.json) — the domain record (`domains/guest.json`): CNAME to `a1ternative-hub.github.io`.
- [`pr-body.md`](./pr-body.md) — the PR body used, including the disclosure and `(dns-preflight)` title marker.

The fork `A1ternative-hub/register` is synced with `is-a.dev/register` on `main`; the test branch `add-guest-is-a-dev` still exists on the fork. The earlier unrelated `ledgerflow.json` commit is on the fork's `archive/ledgerflow` branch.

The live site is **https://a1ternative-hub.github.io/guest-portfolio/**. If `guest.is-a.dev` is ever registered, the remaining setup is: set the GitHub Pages custom domain to `guest.is-a.dev`, then enforce HTTPS.

`gtsw1.is-a.dev` is also unclaimed if a different name is preferred.
