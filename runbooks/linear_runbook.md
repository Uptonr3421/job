# Linear API Runbook

This runbook provides guidance on using the Linear API with the project's secure setup.

## Overview

The project uses a Linear API key to interact with the Linear service. This key is securely stored in Google Secret Manager and should not be accessed directly. Instead, all interactions with the Linear API should be done through scripts and commands executed by our `run.sh` script.

## Prerequisites

Before you can interact with the Linear API, you must have:

1.  **Google Cloud SDK installed and authenticated:** See the main project `README.md` for instructions.
2.  **Permissions to access the `LINEAR_API_KEY` secret** in Google Secret Manager.

## Using the Linear API

The `run.sh` script automatically fetches the `LINEAR_API_KEY` and injects it as an environment variable (`$LINEAR_API_KEY`) into any command you execute with it.

### Example: Fetching Your User Info

You can test your access by running the following command. This uses `curl` to send a simple query to the Linear GraphQL API.

```bash
./runbooks/run.sh curl -X POST \
  -H "Content-Type: application/json" \
  -H "Authorization: $LINEAR_API_KEY" \
  --data '{ "query": "{ viewer { id name } }" }' \
  https://api.linear.app/graphql
```

If successful, you will see a JSON response with your Linear user ID and name.

## Further Reading

- For more information on what you can do with the API, see the official Linear GraphQL API documentation: https://developers.linear.app/docs/graphql/v1
