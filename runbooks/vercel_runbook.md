# Vercel CLI Runbook

This runbook provides guidance on using the Vercel CLI (`vercel`) for deploying and managing your projects. Our `run.sh` script is designed to work seamlessly with Vercel for managing environment variables.

## Installation

If you don't have the Vercel CLI installed, you can install it with npm:

```bash
npm install -g vercel
```

## Logging In

To log in to your Vercel account, run:

```bash
vercel login
```

## Linking a Project

Navigate to your project's directory and link it to a Vercel project:

```bash
vercel link
```

## Environment Variables

We use our `run.sh` script to manage secrets. To add a secret to your Vercel project, you can use the following command structure. This pipes the secret value directly to the `vercel env add` command, so it never touches your shell history.

```bash
./runbooks/run.sh vercel env add <VARIABLE_NAME>
```

For example, to add your ElevenLabs API key as a production environment variable, you would run:

```bash
echo $ELEVENLABS_API_KEY | ./runbooks/run.sh vercel env add ELEVENLABS_API_KEY production
```

## Deploying

To deploy your project to preview, run:

```bash
vercel
```

To deploy to production, run:

```bash
vercel --prod
```
