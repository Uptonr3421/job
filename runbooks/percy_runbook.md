# BrowserStack Percy Runbook

This runbook provides guidance on using BrowserStack Percy for visual regression testing.

## Overview

Percy is a visual testing platform that captures snapshots of your UI and compares them against a baseline to identify unintended visual changes. The project uses Percy to prevent visual bugs and ensure a consistent user experience.

The necessary Percy API token (`PERCY_TOKEN`) is stored in Google Secret Manager as `BROWSERSTACK_TOKEN`.

## Prerequisites

Before you can run visual tests with Percy, you must have:

1.  **Google Cloud SDK installed and authenticated:** See the main project `README.md` for instructions.
2.  **Permissions to access the `BROWSERSTACK_TOKEN` secret** in Google Secret Manager.
3.  **The Percy CLI installed:** `npm install --save-dev @percy/cli`
4.  **Your application and tests configured** with the Percy SDK for your specific framework (e.g., `@percy/cypress`, `@percy/playwright`).

## Using Percy

The `run.sh` script automatically fetches the Percy token (from the secret named `BROWSERSTACK_TOKEN`) and exports it as the `PERCY_TOKEN` environment variable. The Percy CLI (`percy`) will automatically use this token for authentication.

### Capturing Snapshots

You will typically wrap your existing test command with the `percy exec` command. This starts a local Percy server, runs your tests (which will now include `percySnapshot()` calls), and then finalizes and uploads the snapshots to your Percy project.

```bash
# Example with Cypress
./runbooks/run.sh percy exec -- npx cypress run

# Example with Playwright
./runbooks/run.sh percy exec -- npx playwright test
```

When these commands are run, you will see output from Percy indicating that snapshots are being captured and uploaded.

### Percy and End-to-End Testing

It is common practice to run Percy visual tests as part of your end-to-end test suite. No special configuration is needed. Simply ensure your E2E test files include calls to `cy.percySnapshot()` or `percySnapshot()` at the points where you want to capture a visual snapshot.

## Further Reading

- Percy Documentation: https://www.browserstack.com/docs/percy
- Percy CLI Command Reference: https://www.browserstack.com/docs/percy/cli/commands
- Your specific framework's Percy SDK documentation (e.g., `@percy/cypress`).
