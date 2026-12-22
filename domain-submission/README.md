# Submit `guest.is-a.dev` to is-a.dev

is-a.dev does not accept AI-generated pull requests, so this one step has to be submitted by Guest from their own GitHub account. Everything else is ready.

The live site is already online at **https://a1ternative-hub.github.io/guest-portfolio/**.

## Steps

1. Open the new-file page on the synced fork:  
   https://github.com/A1ternative-hub/register/new/main/domains?filename=guest.json
2. Paste the contents of [`guest.json`](./guest.json) and commit the new file to a new branch (for example `add-guest-domain`) so GitHub starts a pull request.
3. Use **`Register guest.is-a.dev`** as the PR title.
4. Paste the contents of [`pr-body.md`](./pr-body.md) as the PR description. It is the repository's required template, already filled in.
5. Create the pull request and wait for the is-a.dev checks and a maintainer review.

The fork `A1ternative-hub/register` is currently identical to `is-a.dev/register` `main`; the old unrelated `ledgerflow.json` commit was moved to the fork branch `archive/ledgerflow`.

## After the PR is merged

GitHub Pages needs two settings before the domain serves the site:

1. Set the custom domain to `guest.is-a.dev` in the `A1ternative-hub/guest-portfolio` repository (Settings → Pages → Custom domain, or `PUT /repos/A1ternative-hub/guest-portfolio/pages` with `{"cname":"guest.is-a.dev"}`).
2. Tick **Enforce HTTPS** once GitHub has issued the certificate.

The build already uses relative asset paths (`base: './'`), so it works at the root domain without rebuilding.

`gtsw1.is-a.dev` is also unclaimed if that name is preferred instead; rename the file to `domains/gtsw1.json` and change the PR title.
