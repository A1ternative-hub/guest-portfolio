# `guest.is-a.dev` — earlier fallback (not used)

The portfolio's chosen custom domain is **`guest.devs.surf`**, registered at Devs.Surf and attached to GitHub Pages. As of 22 Dec 2026 it serves over **HTTP only** at http://guest.devs.surf/: GitHub Pages certificate provisioning is stuck in `bad_authz`, likely because `devs.surf` is not on the Public Suffix List and every `*.devs.surf` subdomain shares Let's Encrypt's 50-new-certificates-per-week limit.

The `guest.is-a.dev` registration was a fallback and is not active:

- **PR #67104** — `Register guest.is-a.dev (dns-preflight)`: Label, Template and Tests passed, then closed as `status: denied`, `reason: ai generated pr`. is-a.dev's [AGENTS.md](https://github.com/is-a-dev/register/blob/main/AGENTS.md) says the project does not accept AI-generated pull requests.
- **PR #67109** — human-submitted registration from `A1ternative-hub:main`: left open pending maintainer review, then closed on 22 Dec 2026 after `guest.devs.surf` was attached. Upstream never created `domains/guest.json`.
- The scheduled watcher that checked PR #67109 was removed so it could not replace the GitHub Pages custom domain with `guest.is-a.dev`.

If `guest.devs.surf` HTTPS cannot be resolved, reopening PR #67109 (a human-submitted PR) or moving the build to another host with its own HTTPS certificate are the fallbacks.

## Files kept for reference

- [`guest.json`](./guest.json) — the domain record (`domains/guest.json`): CNAME to `a1ternative-hub.github.io`.
- [`pr-body.md`](./pr-body.md) — the PR body used, including the disclosure and `(dns-preflight)` title marker.

The fork `A1ternative-hub/register` still has the `add-guest-is-a-dev` branch. The site is currently at http://guest.devs.surf/ (HTTP only); the repository is https://github.com/A1ternative-hub/guest-portfolio.
