# Changelog

All notable changes to the Socrate admin console are documented here.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Security

- **`ws` 8.23.4 and `js-yaml` 4.4.0, together.** New advisories rated high (two denials of service in
  `ws`, one in `js-yaml`) made the npm audit check fail on `main`. Dependabot's separate updates (#127,
  #128) each kept failing on the other's package, so they move in one change. Both are development
  dependencies only: neither is in the built console. Deploy note: none.

## [1.7.9] - 2026-12-25

Maintenance release: patch updates of `vue`, `vue-router` and `pinia`, development tooling
(`vue-tsc` 3), and the BFF on backendkit v1.32.1. **Deploy notes:** rebuild and redeploy the SPA
and the BFF. No environment variable, Caddy or CSP change; works with the same Socrate versions as
v1.7.8.

### Changed

- **Dependencies.** `vue` 3.5.48 and `vue-router` 5.7.5 (#118), `pinia` 4.1.1 (#117), and for
  development `vue-tsc` 3.4.3 (#120, a major: the type-check and build pass unchanged with TypeScript
  5.9), `@pinia/testing` 2.0.3, `@playwright/test` 1.66.1, `@vitejs/plugin-vue` 6.1.2 and
  `typescript-eslint` 8.76.0 (#119).

- **The BFF is on backendkit v1.32.1** (from v1.30.0). No code change and no behaviour change: what
  changed since v1.30.0 is in packages the BFF does not use (`jwtauth`, its `ScopeGuard` and its
  cold-start JWKS fix) or is opt-in (`bff.CookieConfig.Lax`, not set: the session cookie stays
  `SameSite=Strict`). No other module moves.

## [1.7.8] - 2026-12-16

Maintenance release: `@vueuse/core` 15 and primeicons 8, with development tooling updates
(TypeScript 5.9, `eslint-plugin-vue` 10). **Deploy notes:** rebuild and redeploy the SPA and the
BFF. No environment variable, Caddy or CSP change; works with the same Socrate versions as v1.7.7.

### Changed

- **Dependencies.** `@vueuse/core` 15.1.0 (#103: the session idle timer's `useIdle` keeps its
  signature), primeicons 8.1.0 (#113: icons added, none removed; every icon the console uses is
  still there), and for development TypeScript 5.9, msw 2.15, `@types/node` 25.9 and `@eslint/js`
  9.39.5 (#114) and globals 17 (#106).

- **`eslint-plugin-vue` 10 and `vue-eslint-parser` 10, together.** The plugin requires parser 10 as a
  peer, so Dependabot's plugin-only update (#104) failed `npm ci` with `ERESOLVE`. Lint tooling only:
  the same 28 warnings (`no-explicit-any`) as before, no new error. ESLint itself stays on 9.

- Dependabot holds major updates of msw: with msw 3 (#105), the tests' axios requests (happy-dom
  `XMLHttpRequest`) reach the network instead of the mock handlers and 84 of 333 tests fail. Test
  tooling only; moved by hand later. Minor and patch updates still come.

## [1.7.7] - 2026-12-16

Maintenance release: pinia 4 and vite 8 (vue-router 5 needs pinia 3 or 4 and vite 7.3 or later),
vitest 5, and the BFF on backendkit v1.30.0 (logrus 1.10.2). **Deploy notes:** rebuild and redeploy the SPA and the BFF.
`npm ci` works with npm 10 (Node 22) again; the release kit still asks for Node 24. No environment
variable, Caddy or CSP change; works with the same Socrate versions as v1.7.6.

### Changed

- **vite 8** (from 7): the build tool, which now bundles the SPA with Rolldown. The build still
  loads one external module script, with no inline script or style and no `eval`, so the CSP
  (`script-src 'self'`) is unchanged.

- **Dependencies.** vue-router 5.7.1 (#96).

- **The BFF is on backendkit v1.30.0** (from v1.29.0): no API change; its dependency minimums
  bring logrus 1.10.2 (from 1.9.3), `golang.org/x/sync` 0.25.0 and `golang.org/x/sys` 0.48.0 into
  the BFF. No code change.

- **vitest 5 and `@vitest/coverage-v8` 5, together.** coverage-v8 pins the exact vitest version as a
  peer, so Dependabot's vitest-only update (#94) failed `npm ci` with `ERESOLVE`. Test tooling only;
  the same 333 tests pass and coverage is unchanged (96.02 % statements, 89.01 % branches).

- **pinia 4, `@pinia/testing` 2, vite 7 and `@vitejs/plugin-vue` 6, together.** vue-router 5 (since
  v1.7.6) declares optional peers `pinia ^3 || ^4` and `vite ^7.3 || ^8`; on pinia 2 and vite 6 any
  fresh `npm install` failed with `ERESOLVE`, and `npm ci` worked only with npm 11. With these four
  moved together the tree resolves cleanly and `npm ci` works with npm 10 again. Dependabot could
  not move them as a set (#95, #98). No source change.

- Dependabot holds major updates of TypeScript, `@types/node` and ESLint (`eslint`, `@eslint/*`), as
  it does for PrimeVue: TypeScript 7 breaks vue-tsc, `@types/node` moves with the Node major the
  console runs on, and ESLint 10's new recommended rules need code changes. Minor and patch updates
  still come.

## [1.7.6] - 2026-12-14

Maintenance release: vue-router 5 and this week's dependency updates, the router's navigation
guard rewritten for vue-router 5 (same behaviour), and Dependabot. **Deploy notes:** rebuild and
redeploy the SPA and the BFF. The build needs Node 24 (npm 11), as `.nvmrc` and `engines` already
say: since vue-router 5, `npm ci` with npm 10 (Node 22) fails on an optional pinia peer
dependency. No environment variable, Caddy or CSP change; works with the same Socrate versions as
v1.7.5.

### Changed

- **Dependencies.** vue-router 4.6.4 → 5.7.0 (#89); the npm production group (axios 1.22, chart.js
  4.6.3, date-fns 4.4, primevue 4.5.5, vue 3.5.47) and development group (Playwright 1.66,
  `@tailwindcss/postcss` 4.3.5, `@vue/test-utils` 2.6, autoprefixer 10.7.1, postcss 8.5.34,
  typescript-eslint 8.75); the BFF on backendkit 1.29.0 (additive releases: no change for this
  BFF); CI on `actions/checkout`, `setup-node`, `setup-go` and `upload-artifact` v7 and
  `golangci-lint-action` v9.

- Dependabot groups the packages that must move together, major versions included: vitest with
  `@vitest/*`, pinia with `@pinia/*`. Alone, a major bump of one side failed `npm ci` on the
  peer dependency. PrimeVue major versions are ignored until that migration is planned; its
  minor and patch updates still come.

- The router's navigation guard returns its decision instead of calling the `next()` callback,
  which vue-router 5 deprecates (`VUE_ROUTER_R0025`) ahead of removing it. Same behaviour: a
  returned location redirects, nothing proceeds, an error cancels the navigation.
  `src/__tests__/router/router.spec.ts` covers that wiring on the real router.

- Dependabot (`.github/dependabot.yml`) proposes the npm, BFF Go module (`bff/`) and GitHub
  Actions updates weekly, minor and patch updates grouped, as in ovander/go-oauth2. The console
  had none, so its dependencies were only updated by hand. The Go toolchain stays a manual,
  coordinated change (go.mod, CI and the Dockerfile image).

## [1.7.5] - 2026-12-08

Security patch release: the BFF is built with Go 1.27.5 (standard-library fixes in `net/http`,
`mime`, `mime/multipart` and `encoding/json`), and two development dependencies are updated for new
npm advisories. **Deploy notes:** rebuild and redeploy the BFF; no environment variable, Caddy or
CSP change; works with the same Socrate versions as v1.7.4.

### Security

- **Development dependencies: `cross-spawn` 7.1.2 and `ws` 8.23.1** (lockfile only). Two new
  advisories made the npm audit gate fail on `main`: `cross-spawn` up to 7.1.0 (critical, command
  injection on Windows, through `eslint` and `@vue/test-utils`) and `ws` up to 8.22.2 (high,
  memory exhaustion, through `happy-dom`). Both are build and test tools only; neither reaches the
  built console or the BFF.

- **The BFF is built with Go 1.27.5** (`go 1.27.5` in `bff/go.mod`, `golang:1.27.5-alpine`). Go
  1.27.5 fixes standard-library vulnerabilities in `net/http`, `mime`, `mime/multipart` and
  `encoding/json`, which the BFF, an HTTP server and proxy, links: rebuild and redeploy. No code
  change.

### Changed

- `CLAUDE.md`: code navigation and review with Graphify (which tool when, checking a result's
  commit, impact and callers before a change, tests to run, verdicts on its pull request findings),
  as in the other Socrate repositories.

## [1.7.4] - 2026-11-26

Security patch release: replacing the MFA recovery codes asks for the password and a current
code, and the first codes come with the MFA confirmation. **Deploy notes:** SPA only; no BFF
environment variable, Caddy or CSP change; works with Socrate v1.16.0 and later. Deploy it before
setting Socrate's `MFA_RECOVERY_CODES_REVERIFY_MODE` (v1.16.1) to `observe` or `enforce`.

### Security

- **Replacing the MFA recovery codes asks for the password and a current code.** New recovery
  codes are a second factor: the security page now asks for both before replacing them and
  sends them to Socrate, which requires them under `MFA_RECOVERY_CODES_REVERIFY_MODE=enforce`
  (Socrate v1.16.1). The first codes, shown when MFA is turned on, come with the confirmation
  (Socrate v1.16.1 sends them there, since the code just used cannot be used again); with an
  older Socrate they are asked for as before. Deploy note: works with Socrate v1.16.0 and
  later; deploy this console before setting the Socrate mode to `observe` or `enforce`.

## [1.7.3] - 2026-11-26

Patch release: editing your own superadmin account, and reaching Change Password while signed in.
**Deploy notes:** SPA only; no BFF environment variable, Caddy or CSP change; works with the same
Socrate versions as v1.7.2.

### Fixed
- **Editing your own superadmin account no longer offers a "New Password" field.** Socrate refuses
  a change to your own password on `PUT /api/admin/superadmins/{id}` (400, "use
  /api/admin/change-password"), so saving with that field filled failed. The dialog now links to
  Change Password, which asks for the current password, and never sends one for your own account.
  The edit dialog moves to `src/components/users/EditSuperadminDialog.vue`.
- **A signed-in admin can open Change Password.** The router sent every signed-in user away from
  the `/auth` pages to the dashboard, Change Password included, so it was reachable only while a
  password change was forced. The guard's decision moves to `src/router/guard.ts`, which the router
  and its tests both run (the tests used to replicate it).

## [1.7.2] - 2026-11-23

Security patch release. The BFF is built with **Go 1.27.4**, which fixes two standard-library
vulnerabilities (`crypto/x509`, `net/http`); `follow-redirects` (via axios) moves to 1.16.3; the
dev tools `vite` and `happy-dom` are updated. **Deploy notes:** rebuild and redeploy; no BFF
environment variable, Caddy or CSP change; works with Socrate v1.14.0 or later.

### Changed
- CI: the Playwright job runs on `ubuntu-24.04`. `ubuntu-latest` moved to Ubuntu 26.04, where
  Playwright cannot install Chromium yet, so the job failed before running any test. Same tests,
  same browser.

### Security
- Dependencies: `follow-redirects` 1.16.0 → 1.16.3 (axios; GHSA-q3jh-wrc6-jgq8, GHSA-8r9p-f939-6h3c,
  GHSA-mrwp-f3q8-3g9p), and the dev tools `vite` → 6.4.6 and `happy-dom` → 21.0.4 (GHSA-698v-4r3x-3vcv
  and related, GHSA-834v-8h66-3h79 and related). The npm audit gate is green again; no runtime code
  change.
- BFF built with **Go 1.27.4** (`go 1.27.4` in `bff/go.mod`, `golang:1.27.4-alpine`). Go 1.27.3 and
  1.27.4 fix GO-2026-6809 (`crypto/x509`) and GO-2026-6859 (`net/http`) in the standard library
  the BFF links: rebuild and redeploy. No code change; no BFF environment variable, Caddy or CSP
  change.

## [1.7.1] - 2026-10-11

Patch release. The BFF moves to backendkit v1.27.0, whose in-memory session store keeps a logout
tombstone, so a request in flight during a sign-out can no longer bring the revoked session back;
the documentation is brought up to date with the code. **Deploy notes:** no BFF environment
variable, Caddy or CSP change; works with Socrate v1.14.0 or later.

### Changed
- Documentation brought up to date with v1.7.0 and checked against the code: the README feature
  list (token settings, application-defined scopes, user attributes, MFA, the `.env` block, the
  magic-link page), project tree and Socrate v1.14.0 prerequisite; the MFA routes in every
  allowlist and Caddy outline; in-memory sessions; the `go` line of `bff/go.mod` in
  `CONTRIBUTING.md`; tag builds and the go-oauth2 release kit in `deploy/README.md`; two broken
  `#reports` links.

### Fixed
- BFF: backendkit v1.25.0 → v1.27.0. Its in-memory session store now keeps a logout tombstone
  (backendkit v1.26.1): a request that was in flight during a sign-out (a proxied call touching the
  session, or a token refresh writing rotated tokens back) could re-insert the session the logout
  had just revoked. Nothing else in v1.26.0–v1.27.0 reaches this BFF. No BFF environment variable,
  Caddy or CSP change.

## [1.7.0] - 2026-10-11

Minor release. Application token settings accept application-defined scopes (`namespace:name`,
e.g. `swingdrift:worker`) in a client's allowed scopes, so an operator can grant one from the
console; and the BFF moves to backendkit v1.25.0, keeping pending logins in its bounded
`bff.MemoryPendingLoginStore` (`/bff/login` answers `503` when 10,000 logins are in flight).
**Deploy notes:** no BFF environment variable, Caddy or CSP change. Application scopes need Socrate
v1.14.0 or later (an older Socrate refuses them with a 400 on save).

### Added
- Application token settings accept **application-defined scopes** in a client's allowed scopes,
  `namespace:name` (e.g. `swingdrift:worker`), checked with the grammar and reserved namespaces
  Socrate applies (ovander/go-oauth2#336), so an operator can grant one from the console. Other
  unknown scopes are still flagged before saving. Needs Socrate v1.14.0 or later (#336); an older
  Socrate refuses the scope with a 400 on save. No BFF environment variable, Caddy or CSP change.

### Changed
- BFF: backendkit v1.21.0 → v1.25.0; pending logins (PKCE verifier, login-binding nonce, return
  path) now use backendkit's bounded `bff.MemoryPendingLoginStore` instead of the BFF's own map:
  same single-use state, 10-minute TTL and fail-closed callback, but `/bff/login` answers `503`
  without redirecting when 10,000 logins are in flight (`500` on any other store error). No BFF
  environment variable, Caddy or CSP change.

## [1.6.3] - 2026-10-10

Security patch: the BFF is built with Go 1.27.2, which fixes eight standard-library
vulnerabilities (`net/http`, HTTP/2). No code change. **Deploy notes:** rebuild and redeploy; no BFF
environment variable, Caddy or CSP change.

### Security
- **The BFF is built with Go 1.27.2** (`go 1.27.2` in `bff/go.mod`, `golang:1.27.2-alpine`). Go 1.27.2
  fixes eight standard-library vulnerabilities, in `net/http` and its HTTP/2 implementation among
  them (e.g. GO-2026-6603, GO-2026-6605). The BFF binary links the standard library, so one built
  with 1.27.1 carries them: rebuild and redeploy. No code change.

## [1.6.2] - 2026-10-06

Patch release: the BFF is built on backendkit v1.21.0 (was v1.15.0), with no BFF or SPA code
change. **Deploy notes:** no BFF environment variable, Caddy or CSP change; works with any Socrate.

### Changed

- BFF: backendkit v1.15.0 → v1.21.0. The BFF code is unchanged and no exported identifier it uses
  changed. The upgrade brings fail-closed handling of a `client_credentials` response without an
  access token, the service-token expiry read from its `exp` claim, and a startup warning in
  `jwtauth` when no audience is configured (the BFF does not use `jwtauth`).

## [1.6.1] - 2026-10-06

Patch release: Vue 3.5.43 and source-map-js 1.2.2 close two high advisories. **Deploy notes:** no
BFF environment variable, Caddy or CSP change.

### Security
- **Vue 3.5.43** (was 3.5.29) and **source-map-js 1.2.2** (was 1.2.1), lockfile only: they close
  GHSA-g2v6-rqmx-r4w6 (`@vue/server-renderer`, XSS through an attribute name with a carriage
  return) and GHSA-68fv-2mgg-jv7q (`source-map-js`, denial of service through indexed source-map
  offsets), both high, which made the `npm audit` gate fail on `main`. Patch releases of Babel,
  PostCSS and nanoid come with them. No `package.json` change. Two moderate advisories in
  `eslint-plugin-vue` (dev only, below the gate) need a major upgrade and are left for a separate
  change.

## [1.6.0] - 2026-10-05

Minor release. Applications such as Lakebridge can be defined from the console: confidential
applications are created with **Require PKCE** (on by default), and a *Token settings* section edits
audiences, allowed scopes, custom claims and the access-token lifetime; the user page edits the
attributes those claims project (e.g. `tenant_id`). **Deploy notes:** no BFF environment variable,
Caddy or CSP change. Needs Socrate v1.8.0 or later; audiences reach tokens only with
`AUDIENCE_MODE=dual`.

### Added
- **Token settings for applications**, so an application such as Lakebridge can be defined from the
  console. Creating a confidential application now offers **Require PKCE** (on by default; Socrate
  does not allow changing it later, and the form used to create every confidential app without it).
  A new *Token settings* section, on creation and as a card on the application's Settings tab,
  edits the audiences (added to `aud` when Socrate runs `AUDIENCE_MODE=dual`), the allowed scopes,
  the custom claims (claim mappings, issued under Socrate's claims namespace, e.g.
  `https://socrate/tenant_id`) and the access-token lifetime. The card sends only what changed.
  Claim sources, claim names, scopes and the lifetime are checked as Socrate checks them.
- **User attributes** on the user detail page: edit the free-form attributes that claim mappings
  project into tokens (e.g. `tenant_id`). Saving replaces the whole set; non-string values are
  edited as JSON and keep their type; Socrate's limits (32 attributes, 4 KB, names of 64
  characters) are checked before sending.

## [1.5.0] - 2026-10-04

Minor release. Operators can turn on two-factor authentication from My Profile, and the BFF
declares Go 1.27.1. **Deploy notes:** add `/api/profile/mfa /api/profile/mfa/*` to the `@bff`
matcher of the admin Caddy site (as in `deploy/Caddyfile`), otherwise the MFA card cannot load its
status. Needs Socrate v1.7.1 or later. No BFF environment variable or CSP change.

### Changed
- **The BFF declares Go 1.27.1** (`go 1.27.1` in `bff/go.mod`; was `go 1.25.0` with
  `toolchain go1.27.1`, which `go mod tidy` now drops as redundant). Its language level and
  `GODEBUG` defaults match the Go it is built, tested and shipped with. CI reads the Go version from
  the `go` line when there is no `toolchain` line. The proxy keeps wrapping backendkit's
  `httputil.ReverseProxy.Director` (deprecated since Go 1.26, still supported; marked for the
  linter) until backendkit offers a `Rewrite`-based proxy.

### Added
- **Two-factor authentication in My Profile.** An operator can turn on MFA: the console shows the
  authenticator key (with an `otpauth://` link), confirms a code, then shows the recovery codes
  once. When it is on, the card shows how many recovery codes are left, generates new ones, and
  turns MFA off with the password and a code. Nothing is stored in the browser. The BFF allowlists
  the five issuer routes one by one (`GET /api/profile/mfa`,
  `POST /api/profile/mfa/{enroll,confirm,recovery-codes,disable}`, CSRF on the POSTs), and the
  Caddy `@bff` matcher and the dev proxy forward `/api/profile/mfa` and `/api/profile/mfa/*`.
  Needs Socrate v1.7.1, whose sign-in page asks for the code.

## [1.4.0] - 2026-10-01

Minor release. The "Copy .env block" never writes an empty value: a value the console does not
know (the client secret, or Socrate's URLs when they cannot be read) is a commented-out line, so
pasting the block over an application's `.env` no longer erases the working secret. A flaky test
is fixed. No BFF environment variable, Caddy or CSP change; the BFF is unchanged.

### Fixed

- **The "Copy .env block" never writes an empty value.** A value the console does not know (the
  client secret, which Socrate stores only as a hash, and Socrate's URLs when the server
  configuration could not be read) was written as an empty assignment such as
  `SOCRATE_CLIENT_SECRET=`; pasted over an application's existing `.env`, it erased the working
  value. Such a value is now a commented-out line (`# SOCRATE_CLIENT_SECRET=`) with a note to keep
  the existing value. Found during the Ascenda migration.
- Tests: `authService.spec.ts`'s 401 test stubs the redirect to Login, as `api.interceptor.spec.ts`
  does. The real navigation lazy-loaded route views that could finish after the test file's
  environment was torn down, failing CI with an `EnvironmentTeardownError` although every test
  passed. The test now also asserts the redirect.

## [1.3.0] - 2026-09-30

Minor release. The application settings and create forms set the page an application's
magic-link emails open (Socrate's `magic_link_url`), and saving the settings shows Socrate's
error message. No BFF environment variable, Caddy or CSP change; the BFF is unchanged. Needs
Socrate v1.6.0 for the magic-link page to be stored.

### Added

- **The magic-link page of an application.** The application settings form and the create form
  have a "Magic-link page" field: the app's page that magic-link emails open, stored in Socrate
  v1.6.0's `magic_link_url`. The settings form says whether magic links are configured (without a
  page, Socrate answers the app's magic-link requests with `409`), sends the field only when it
  changed, and clears it when emptied. Socrate validates it (https, same origin as a redirect
  URI); its message is shown under the field. Saving the settings now shows Socrate's error text
  instead of a generic "Failed to update application". No BFF, Caddy or CSP change.

## [1.2.0] - 2026-09-30

Minor release. The console shows each application's numeric ID and copies the `SOCRATE_*`
variables for an application's server-side `.env`; axios, brace-expansion and vitest move to
versions without the new advisories. No BFF environment variable, Caddy or CSP change; the BFF is
unchanged. Works with Socrate v1.5.0 and later.

### Added

- **The numeric app ID, and a "Copy .env block" button.** The application list, the detail page
  and the "application created" page show the app's numeric ID (with a copy button next to the
  client ID). Socrate's app routes (`/api/apps/{id}/…`) and backendkit's `SOCRATE_APP_ID` need it,
  and it was not visible anywhere. The detail and "created" pages also copy the `SOCRATE_*`
  variables an app's backend needs, under the names backendkit's integration guide uses:
  `SOCRATE_ISSUER`, `SOCRATE_BASE_URL`, `SOCRATE_JWKS_URL` (from Socrate's `issuer_url`),
  `SOCRATE_ADMIN_BASE_URL` (the apps-host tunnel, `http://127.0.0.1:18082`, by default),
  `SOCRATE_CLIENT_ID`, `SOCRATE_CLIENT_SECRET` and `SOCRATE_APP_ID`. The client secret is filled in
  only on the pages that already show it once (creation, rotation); otherwise it is left empty,
  since Socrate keeps only its hash. No BFF, Caddy or CSP change.

### Security

- **Dependency updates for new advisories.** axios 1.20.0 (several high-severity advisories on
  1.0.0–1.19.0: prototype-pollution gadgets, header injection, ReDoS, redirect handling),
  brace-expansion 1.1.21 / 2.1.7 / 5.0.12 (high: quadratic expansion and recursion DoS, via
  minimatch in dev tooling) and vitest / @vitest/coverage-v8 4.1.11 (moderate: path traversal in
  @vitest/mocker, dev only). `npm audit` reports no advisory; the audit gate was failing on `main`.

## [1.1.0] - 2026-09-29

Minor release. The BFF attributes its own Socrate calls (sign-in, refresh, sign-out, step-up) to
the browser, so Socrate audits and rate-limits the user's IP and User-Agent rather than the BFF,
and no longer forwards a client-supplied `X-Forwarded-For`; it gains a CSP report endpoint for
the Trusted Types Report-Only policy; builds move to Node.js 24. Requires backendkit v1.15.0.
Deploy: the BFF first, then two header lines in the Caddy site (see *Added* below). Works with
Socrate v1.5.0 and later.

### Security

- **Browser attribution toward Socrate, and no forged `X-Forwarded-For` through the proxy.** The
  BFF now tells Socrate which browser each call is for (`bff/attribution.go`, backendkit
  v1.15.0 client attribution): the code exchange, refresh, logout revocations and step-up carry
  `X-Forwarded-For: <client IP>` and the browser's `User-Agent` instead of appearing as
  `127.0.0.1` / `Go-http-client`. Proxied requests (`/api/admin/*`, `/api/apps/*`,
  `/api/profile`, `/api/version`, the password-reset posts) used to append the peer to the
  inbound `X-Forwarded-For`, so a peer reaching the BFF without Caddy could put a forged
  address left-most, where Socrate reads it; they now send `<client IP>, <BFF peer>` with the
  client IP resolved by the BFF (from Caddy's header only over loopback). No deploy step beyond
  the release; the Caddy site is unchanged.

### Added

- **CSP report endpoint and the Trusted Types Report-Only header at the edge.** The BFF serves
  `POST /bff/csp-report` (`bff/cspreport.go`): no session and no CSRF token, because browsers
  send reports without either, which is safe because it only logs. It accepts
  `application/csp-report` and `application/reports+json` (`415` otherwise), caps the body at
  8 KiB (`413`), is rate-limited per IP by the new `BFF_CSP_REPORT_RATE` (default 30 a minute,
  `429`), and logs one `csp-report:` line per violation (at most 10 per request) with query
  strings and fragments stripped from every URL. `productionCspReportOnly()` gains
  `report-uri /bff/csp-report; report-to csp`, `csp.ts` exports `REPORTING_ENDPOINTS`
  (`csp="/bff/csp-report"`), and `deploy/Caddyfile` and `vite preview` now send
  `Reporting-Endpoints` and `Content-Security-Policy-Report-Only`; `csp.spec.ts` checks both
  against `csp.ts`. The enforced CSP is unchanged. Deploy: the BFF first (optional
  `BFF_CSP_REPORT_RATE` in `/etc/socrate/admin-bff.env`), then the two header lines in the Caddy
  site and a reload.

### Changed

- Build and CI toolchain: Node.js 20 (end of life since 2026-04-30) → Node.js 24 LTS; `.nvmrc` and `engines` pin it.

## [1.0.0] - 2026-09-29

First tagged release of the Socrate admin console: a Vue 3 superadmin portal with a Go
Backend-for-Frontend that keeps every token server-side. It ships under Apache-2.0, with the
canonical Content Security Policy enforced at Caddy, the Trusted Types rollout staged
(report-only), per-IP budgets on the public password-reset posts, and the version badge showing
the console and server builds with their toolchains. Requires Socrate v1.4.0 or later (v1.5.0 for
the server toolchain in the badge).

### Added

- **Build toolchains in the version badge**: a plain-text tooltip (`title` and `aria-label`) shows
  the console's version, build date, Node.js and Vite versions, and the server's version, commit,
  branch, `build_time` and `go_version` (optional: servers up to v1.4.0 do not send it), without a
  doubled `v` for a server version that already starts with `v`.
- **Apache-2.0 licence** (`LICENSE`, and `license` in `package.json`) and the contributor kit:
  `CONTRIBUTING.md`, `CLAUDE.md`, `CODEOWNERS`, issue forms, a pull-request template and this
  changelog.
- `SECURITY.md` now opens with how to report a vulnerability (GitHub private vulnerability
  reporting), the scope and the supported versions; the security-posture content is unchanged.

### Changed

- README: a row of self-updating badges (CI status, licence, Go version) under the title.
- Documentation brought to the suite's standard and checked against the code (README,
  `bff/README.md`, `docs/`, `deploy/README.md`, `SECURITY.md`, `CONTRIBUTING.md`, the
  `.env.example` comments and the GitHub templates): full local setup and testing sections, the
  access-policy editor, the enforced role guard, the complete list of proxied routes, and the BFF
  described as built on backendkit.

### Removed

- Internal reports in office formats (security audit, remediation report, assurance review,
  production-readiness report, deployment runbook) left the repository; `.gitignore` now keeps
  root-level `.docx`/`.pdf`/`.xlsx`/`.pptx` files out.

### Security

- `deploy/Caddyfile` now sends the canonical CSP from `src/security/csp.ts` verbatim:
  `default-src 'none'` instead of `'self'`, and `font-src 'self'` without `data:`. Loading the
  built app under the strict policy showed no violation and no `data:` font, so the relaxations
  were unneeded. `csp.spec.ts` now fails if the Caddyfile's CSP or hardening headers drift from
  `csp.ts`. Deploy: re-run `bootstrap.sh` on the host (`push.sh` does not ship the Caddyfile)
  and reload Caddy.
- The Trusted Types rollout policy (`productionCspReportOnly()`) is now
  `require-trusted-types-for 'script'; trusted-types vue default`: `trusted-types default` refused
  Vue's `vue` policy, so every page reported a violation and, enforced, rendered blank. The app
  now creates the `default` policy itself (`src/security/trustedTypes.ts`); it lets only the
  empty string through (PrimeVue's tooltip `innerHTML = ''`) and rejects everything else. Built
  app in Chromium, 21 routes, Report-Only and enforced: no violation. The Report-Only header
  stays off the edge until the BFF has a report endpoint (`docs/security-headers.md`). Deploy:
  the SPA only; the Caddyfile is unchanged.

### Fixed

- The version store read `git_commit` and `build_date` from Socrate's `GET /api/version`, which
  returns `version`, `commit`, `branch` and `build_time`, so `useVersionInfo().backendCommit` and
  `backendDate` were always `…`. The store and composable now read the server's field names, with a
  unit test on a realistic body. Stale-tab detection (keyed on `version`) is unchanged.
- The Vite dev proxy now sends the BFF the same paths as production (`/api/apps/*`,
  `/api/profile`, `/api/version` and the two password-reset posts were missing or went to the
  issuer): an application's Users and Activity tabs and the server version load under
  `npm run dev`, and saving your own profile no longer logs you out. The table moved to
  `src/dev/devProxy.ts`, and a unit test checks it against `deploy/Caddyfile`.
- The README declared an MIT licence with no licence file; the project is Apache-2.0.
- The BFF now reads `BFF_PASSWORD_RESET_RATE` (default 5 per minute). It was declared but never
  loaded, so the two public password-reset posts had no per-IP budget despite the value in the
  env templates. A zero, negative or invalid value falls back to the default.

Changes before this changelog was introduced are in the git history.

[Unreleased]: https://github.com/ovander/oauth2-admin/compare/v1.7.2...HEAD
[1.7.2]: https://github.com/ovander/oauth2-admin/compare/v1.7.1...v1.7.2
[1.7.1]: https://github.com/ovander/oauth2-admin/compare/v1.7.0...v1.7.1
[1.7.0]: https://github.com/ovander/oauth2-admin/compare/v1.6.3...v1.7.0
[1.6.3]: https://github.com/ovander/oauth2-admin/compare/v1.6.2...v1.6.3
[1.6.2]: https://github.com/ovander/oauth2-admin/compare/v1.6.1...v1.6.2
[1.6.1]: https://github.com/ovander/oauth2-admin/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/ovander/oauth2-admin/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/ovander/oauth2-admin/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/ovander/oauth2-admin/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/ovander/oauth2-admin/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/ovander/oauth2-admin/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/ovander/oauth2-admin/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/ovander/oauth2-admin/releases/tag/v1.0.0
