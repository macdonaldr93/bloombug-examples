# Contributing

Thanks for helping improve the bloombug examples. This repo holds runnable examples for the `@bloombug` libraries ([liquidlite](https://github.com/macdonaldr93/liquidlite), [money](https://github.com/macdonaldr93/bloombug-money) and [react-money](https://github.com/macdonaldr93/bloombug-react-money)). Bugs in a library itself belong in that library's repo; this repo is for the examples.

## Ground rules

- **Install from npm, exactly as users do.** Examples depend on published `@bloombug` releases, never on `file:`, `link:` or workspace paths, so they show what users actually get.
- **Each example stands alone.** An example folder has its own `package.json`, `package-lock.json` and `.npmrc`, and works when copied out of the repo on its own. There is no root package or workspace.
- **Pin exact versions.** `.npmrc` sets `save-exact=true`; keep every dependency pinned and commit the lockfile.
- **Keep examples small and focused.** An example should show how to use the libraries, not build a full app. Prefer fixtures over network calls, so examples run offline and deploy as static sites.
- **Match the library's real usage.** If an example works around a library bug or limitation, leave a comment saying why, and open an issue on the library.

## Getting set up

You need Node 22.13 or later and npm.

```sh
git clone https://github.com/macdonaldr93/bloombug-examples.git
cd bloombug-examples/storefront
npm install
npm run dev
```

## Before you open a pull request

Run these in each example you changed. CI runs the same steps on Node 22, 24 and 26:

```sh
npm run lint
npm run format:check  # or npm run format to fix
npm run typecheck
npm test
npm run build
```

## Commits and pull requests

- Use [Conventional Commits](https://www.conventionalcommits.org/) with the example as the scope, for example `feat(storefront): show compare-at prices` or `chore(storefront): bump bloombug packages`. Use no scope for repo-wide changes, such as `docs: add contributing guide`.
- Keep one change per pull request, and say what it shows and why in the description. Screenshots help for visual changes.
- `main` only takes changes through pull requests, and CI must pass before merging. Pull requests are squashed or rebased; merge commits are off.
- Dependabot opens weekly update PRs. `@bloombug/*` packages are grouped, because money and react-money must move together to keep a single copy of `@bloombug/money`.

## Adding a new example

1. **Create the folder** at the repo root, named in kebab case after what it shows (for example `checkout-summary/`). Starting from a copy of `storefront/` is the quickest way to get the tooling right; delete what you don't need.
2. **Set up `package.json`:**
   - `"private": true`, `"version": "0.0.0"` and a name of the form `bloombug-<example>-example`.
   - `"engines": { "node": ">=22.13" }`.
   - The scripts CI runs, with these exact names: `lint`, `format:check`, `typecheck`, `test` and `build`. Add `format`, and `dev` and `preview` for web examples.
3. **Copy `.npmrc`** from `storefront/` unchanged. It disables install scripts, pins exact versions, enforces `engines` and only installs releases at least 7 days old, except `@bloombug/*` packages.
4. **Copy the tooling config:** `eslint.config.mjs`, `tsconfig.json` and `.prettierignore`. Keep the same lint and format rules so all examples read alike.
5. **Install dependencies** with `npm install <package>`, so they are pinned exactly, and commit `package-lock.json`.
6. **For a web example**, use Vite with `base: './'` in `vite.config.ts`, so the build works from its subfolder on GitHub Pages. If it uses react-money, keep `resolve: { dedupe: ['@bloombug/money'] }`: react-money checks values with `isMoney()`, and Money from a second copy of `@bloombug/money` fails that check.
7. **Write tests** with Vitest in `test/` for the logic the example shows, such as money arithmetic or template output.
8. **Write the example's `README.md`:** what it shows, which libraries it uses with npm and GitHub links, how to run it, and a "Where to look" table pointing at the key files. See `storefront/README.md`.
9. **Wire it into the repo:**
   - `README.md`: add a row to the examples table, with a live demo link for web examples.
   - `.github/workflows/main.yml`: add the folder to `matrix.example`. The last CI step checks that exactly one copy of `@bloombug/money` is installed; if your example doesn't use money, make that step conditional on the example instead of removing it.
   - `.github/workflows/pages.yml`: for web examples, add the folder to `EXAMPLES` and update the root `index.html`, which currently redirects to `storefront/`, to link to every example.
   - `.github/dependabot.yml`: add the folder to the npm entry's `directories`.
10. **Open a pull request.** After it merges, a maintainer adds the new `<example> on Node 22`, `24` and `26` checks to the `main` ruleset, so they become required.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).

## Reporting security issues

Please don't open a public issue for a security problem. Use [private vulnerability reporting](https://github.com/macdonaldr93/bloombug-examples/security/advisories/new) instead. For a problem in a library, report it on that library's repo.
