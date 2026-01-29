# GitHub CLI Runbook

This runbook provides best practices for using the GitHub CLI (`gh`) and managing secrets within your GitHub repository.

## Installation

Follow the official installation instructions for your operating system: https://github.com/cli/cli#installation

## Authentication

To authenticate with your GitHub account, run:

```bash
gh auth login
```

## Repository Secrets

We recommend storing all secrets in Google Secret Manager. However, if you need to use secrets in GitHub Actions, you can securely add them to your repository using the `gh secret set` command in conjunction with our `run.sh` script.

This method pipes the secret value directly to the `gh` command, so it never touches your shell history.

```bash
./runbooks/run.sh gh secret set <SECRET_NAME>
```

For example, to set your `ELEVENLABS_API_KEY` as a repository secret, run:

```bash
echo $ELEVENLABS_API_KEY | ./runbooks/run.sh gh secret set ELEVENLABS_API_KEY
```

## GitHub Actions

When using secrets in GitHub Actions, you can access them using the `secrets` context. For example:

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Use secret
        run: echo "The secret is ${{ secrets.ELEVENLABS_API_KEY }}"
```

## Further Reading

- `gh` command-line reference: https://cli.github.com/manual/
- GitHub Actions documentation: https://docs.github.com/en/actions
