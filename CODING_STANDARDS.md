# Coding Standards

## Page Objects

- Give each Page Object responsibility for one page or reusable page component.
- Declare base classes intended only for inheritance as `abstract`.
- Keep locators and UI interactions in Page Objects. Use clear, purpose-based locator names and prefer stable `data-testid` selectors.
- Reuse existing test IDs. If an element has no test ID, add a descriptive `data-testid` rather than relying on brittle CSS or DOM-structure selectors.
- Keep methods focused on navigation and user interactions. Compose common interactions into reusable flows when useful.
- Do not put assertions or other verifications in Page Objects. Expose locators or return values so tests can verify outcomes.
- Keep all verifications in test files.

## Test Structure

- Structure each test using Arrange, Act, and Assert sections, in that order.
- Keep setup and preconditions in Arrange, the behavior under test in Act, and all outcome checks in Assert.
