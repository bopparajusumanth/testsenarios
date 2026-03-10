# Playwright + Cucumber + Node.js Project

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run tests:
   ```bash
   npm test
   ```

## Structure
- `tests/` - Test files
  - `features/` - Cucumber feature files and step definitions
    - `steps/` - Step definitions
    - `support/` - Support files (hooks, world, etc.)
    - `data/` - Test data
  - `helpers/` - Utility functions
- `playwright.config.mjs` - Playwright configuration
- `cucumber.js` - Cucumber configuration

## Scripts
- `npm test` - Runs Playwright and Cucumber tests

## Example
Add your feature files in `tests/features/` and step definitions in `tests/features/steps/`.
