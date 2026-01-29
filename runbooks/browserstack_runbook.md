# BrowserStack Automate Runbook

This runbook provides guidance on running your automated end-to-end and functional tests on the BrowserStack infrastructure.

## Overview

The project uses BrowserStack Automate to run tests on a wide variety of browsers and devices. The necessary credentials (`BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY`) are securely stored in Google Secret Manager and should not be accessed directly.

## Prerequisites

Before you can run tests on BrowserStack, you must have:

1.  **Google Cloud SDK installed and authenticated:** See the main project `README.md` for instructions.
2.  **Permissions to access the secrets** in Google Secret Manager.
3.  **A test runner configured** to use BrowserStack (e.g., Cypress, Playwright, Selenium).

## Using BrowserStack Credentials

The `run.sh` script automatically fetches your `BROWSERSTACK_USERNAME` and `BROWSERSTACK_ACCESS_KEY` and injects them as environment variables into any command you execute.

Your test runner configuration file should be set up to read these environment variables. Most test runners will do this automatically if the variables are present in the environment where the test command is executed.

### Example Test Runner Configuration (e.g., `cypress.config.js` or `playwright.config.js`)

This is a conceptual example. The exact syntax will depend on your specific test runner.

```javascript
// playwright.config.js

module.exports = {
  // Other config ...

  // Configuration for BrowserStack
  projects: [
    {
      name: 'browserstack.chrome',
      use: {
        // Connect to BrowserStack
        connect: {
          wsEndpoint: `wss://cdp.browserstack.com/playwright?caps=` + 
                        `${encodeURIComponent(JSON.stringify({
                          'browser': 'chrome',
                          'os': 'osx', 
                          'os_version': 'catalina',
                          'name': 'My Playwright Test',
                          'build': 'My First Build',
                          // Credentials will be picked up from environment variables
                          'browserstack.user': process.env.BROWSERSTACK_USERNAME,
                          'browserstack.key': process.env.BROWSERSTACK_ACCESS_KEY
                        }))}`
        }
      }
    }
    // ... other projects
  ]
};
```

### Running Your Tests

To run your tests on BrowserStack, you will execute your normal test command using the `run.sh` script. This ensures that your test runner has access to the necessary credentials.

```bash
# Example for Playwright
./runbooks/run.sh npx playwright test --project=browserstack.chrome

# Example for Cypress
./runbooks/run.sh npx cypress run --browser chrome
```

## Further Reading

- BrowserStack Documentation: https://www.browserstack.com/docs
- Your specific test runner's documentation for BrowserStack integration.
