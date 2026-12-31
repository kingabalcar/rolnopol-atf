# Rolnopol Application Test Framework

This repository contains automated end-to-end tests for the Rolnopol
application, written with Playwright.

## Requirements

- Node.js 22 or later and npm
- The Rolnopol application running and available at the configured base URL

## Install and run tests

Install the project dependencies and the Firefox browser used by the
Playwright configuration:

```bash
npm install
npx playwright install firefox
```

Copy `.env.example` to `.env` and set `BASE_URL` to the application's URL.
The `.env` file is ignored by Git; do not put secrets in `.env.example`.
Existing environment variables take precedence over values in `.env`.
`BASE_URL` must be set; the tests do not use a default URL.
The empty-user profile login test requires `EMPTY_USER_EMAIL`, `EMPTY_USER_PASSWORD`, and
`EMPTY_USER_DISPLAY_NAME` environment variables. `EMPTY_USER_DISPLAY_NAME` must
match the name shown on the logged-in user's profile. Required variables cannot
be empty or contain only whitespace. They are checked in `src/config/env.ts`: `BASE_URL`
when the Playwright configuration loads, and the user details when needed.
The additional `DEMO_USER_EMAIL`, `DEMO_USER_PASSWORD`, and
`DEMO_USER_DISPLAY_NAME` variables configure the demo farmer account.
Tests that provide their own credentials do not require the corresponding
variables. The optional `CI` variable controls the CI reporter.
`buildTestUser` requires an explicit, non-empty `displayName`. Email and password
default to the configured account's credentials when not provided.

In GitHub Actions, configure the `EMPTY_USER_EMAIL`, `EMPTY_USER_PASSWORD`,
`EMPTY_USER_DISPLAY_NAME`, `DEMO_USER_EMAIL`, `DEMO_USER_PASSWORD`, and
`DEMO_USER_DISPLAY_NAME` secrets in the `dev` environment.

With the application running at the configured URL, run the tests with:

```bash
npm test
```

The `smoke-tests` project runs the basic page checks without authentication:

```bash
npx playwright test --project=smoke-tests
```

The `independent-tests` project runs registration and empty-user tests without
the demo session. The `demo-user` project runs tests in `tests/session/` and
depends on the `setup` project, which logs in using the configured demo account.
Playwright stores the resulting authenticated state in
`playwright/.auth/user.json`; this file is Git-ignored and must be kept private.
To run the demo-user tests and their setup:

```bash
npx playwright test --project=demo-user
```

## GitHub Actions

Opening, updating, or reopening a pull request targeting any branch runs the
full test suite in GitHub Actions. The workflow starts
`jaktestowac/rolnopol:latest` on port 3000 and runs the tests using Firefox.

## Current test coverage

The automated tests currently check basic content on the homepage, login,
registration, documentation, and Swagger pages. They also cover registration
with valid and invalid data, duplicate registration, logging in after
registration, demo-user login, and the empty user's profile and logout flow.
This is only part of the planned coverage; for example, farm management,
role-based access, and marketplace scenarios are not yet automated.

See [TEST_PLAN.md](TEST_PLAN.md) for the full test plan and the status of
scenarios not yet automated.
