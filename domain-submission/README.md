# `guest.is-a.dev` — earlier fallback (not used)

The portfolio's chosen custom domain is **`guest.devs.surf`**. It is hosted on **Vercel** and served over HTTPS at https://guest.devs.surf/ (Vercel certificate issued by Google Trust Services). Earlier, on 22 Dec 2026, it was briefly attached to GitHub Pages over HTTP only: Pages certificate provisioning was stuck in `bad_authz`, likely because `devs.surf` is not on the Public Suffix List and every `*.devs.surf` subdomain shares Let's Encrypt's 50-new-certificates-per-week limit. Moving the site to Vercel resolved HTTPS, and the custom domain was removed from GitHub Pages, which now only serves the fallback at https://a1ternative-hub.github.io/guest-portfolio/.

The `guest.is-a.dev` registration was a fallback and is not active:

- **PR #67104** — `Register guest.is-a.dev (dns-preflight)`: Label, Template and Tests passed, then closed as `status: denied`, `reason: ai generated pr`. is-a.dev's [AGENTS.md](https://github.com/is-a-dev/register/blob/main/AGENTS.md) says the project does not accept AI-generated pull requests.
- **PR #67109** — human-submitted registration from `A1ternative-hub:main`: left open pending maintainer review, then closed on 22 Dec 2026 after `guest.devs.surf` was attached. Upstream never created `domains/guest.json`.
- The scheduled watcher that checked PR #67109 was removed so it could not replace the GitHub Pages custom domain with `guest.is-a.dev`.

The domain is already live on Vercel with HTTPS, so `guest.is-a.dev` remains an unused fallback.

## Files kept for reference

- [`guest.json`](./guest.json) — the domain record (`domains/guest.json`): CNAME to `a1ternative-hub.github.io`.
- [`pr-body.md`](./pr-body.md) — the PR body used, including the disclosure and `(dns-preflight)` title marker.

The fork `A1ternative-hub/register` still has the `add-guest-is-a-dev` branch. The site is live at https://guest.devs.surf/; the repository is https://github.com/A1ternative-hub/guest-portfolio.
