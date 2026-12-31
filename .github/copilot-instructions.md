# Branch Naming

Use structured branch names following this format:

```text
<type>/<description>
```

- Choose a clear type: `feature`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, or `chore`.
- Keep the description concise, in lowercase, using hyphens to separate words, for example `feature/page-objects`, `fix/auth-timeout`, `refactor/api-layer`.
- Keep each branch focused on a single logical change.

# Commit Messages

Use the [Conventional Commits](https://www.conventionalcommits.org/) format for every commit:

```text
<type>[optional scope][!]: <description>
```

- Choose a clear type, such as `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, or `revert`.
- Keep the description concise, specific, and in the imperative mood; omit the trailing period.
- Add an optional scope to identify the affected area, for example `fix(auth): handle expired tokens`.
- Use `!` after the type or scope for a breaking change, and explain it in the body or a `BREAKING CHANGE:` footer.
- Add a body when useful to explain the motivation or context. Use footers for breaking changes and issue references.
- Keep each commit focused on a single logical change.

# Commit Guidelines

Never create a git commit without asking me first and receiving explicit approval. “Prepare commit” means prepare the changes for review, not commit them.
When the changes are prepared, present the proposed commit message and ask whether I approve creating the commit. Do not run `git commit` until I explicitly approve.
Whenever preparing a commit, state the proposed commit message and clearly say whether the commit was created or is only prepared.

# Pull Request Guidelines

- Use the Conventional Commits format for pull request titles: `<type>[optional scope][!]: <description>`.
- Write all pull request descriptions in English, regardless of the conversation language.
- Keep the title concise, specific, and in the imperative mood; omit the trailing period.
- Keep the description short, factual, and to the point. Summarize the main changes in general terms rather than listing implementation details.
- Mention relevant tests or validation when useful, and do not claim checks that were not run.
- Keep each pull request focused on a single logical change.

# Test Tag Guidelines

- This project uses the Playwright Test framework (`@playwright/test`).
- Every new Playwright test must have at least one tag that matches its behavior. Add the tag to the test or its `test.describe` block.
- When creating tests, review [`playwright.config.ts`](../playwright.config.ts) and follow its test directory, timeout, reporter, browser project, and other test settings.
- When creating or updating tests, use the tags defined in [`TEST_PLAN.md`](../TEST_PLAN.md) and apply tags that match the behavior being tested.
- Keep `TEST_PLAN.md` in sync with the test suite: update its scenarios and tag assignments whenever tests or supported test tags change. Do not introduce a new tag without documenting it there.
- Run tagged tests with `npx playwright test --grep @tag-name` (for example, `npx playwright test --grep @registration`).

# Coding Standards

- Follow [`CODING_STANDARDS.md`](../CODING_STANDARDS.md) for Page Object and test-structure guidance.

# Credential Handling

- Never ever read, open, search, or inspect the contents of `.env`.
- For AI credentials, use `#file:.env.a` ([`.env.a`](../.env.a)) only.
- Never copy credential values into source code, documentation, chat responses, commit messages, or other tracked files.
- `.env.a` is local-only and must remain excluded from Git.
