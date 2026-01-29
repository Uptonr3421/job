#!/bin/bash

# ==============================================================================
#
# run.sh - Secure Command Executor
#
# Description:
#   This script fetches secrets from Google Secret Manager and executes a 
#   provided command with the secrets injected as environment variables.
#   It is designed to prevent secrets from being exposed in your shell history
#   or in your source code.
#
# Usage:
#   ./run.sh <command>
#
# Example:
#   ./run.sh percy exec -- npm run test
#
# Prerequisites:
#   - Google Cloud SDK (`gcloud`) must be installed and authenticated.
#
# ==============================================================================

set -e # Exit immediately if a command exits with a non-zero status.
set -o pipefail # Return value of a pipeline is the value of the last command to exit with a non-zero status.

# --- Helper Functions ---

# Function to print an error message and exit
function error_exit {
  echo "ERROR: $1" >&2
  exit 1
}

# --- Secret Fetching ---

echo "--> Fetching secrets from Google Secret Manager..."

# Fetch the ElevenLabs API Key
export ELEVENLABS_API_KEY=$(gcloud secrets versions access latest --secret=ELEVENLABS_API_KEY)
[ -z "$ELEVENLABS_API_KEY" ] && error_exit "Failed to fetch ELEVENLABS_API_KEY. Is the secret set and do you have permissions?"

# Fetch the ElevenLabs Agent ID
export ELEVENLABS_AGENT_ID=$(gcloud secrets versions access latest --secret=ELEVENLABS_AGENT_ID)
[ -z "$ELEVENLABS_AGENT_ID" ] && error_exit "Failed to fetch ELEVENLABS_AGENT_ID. Is the secret set and do you have permissions?"

# Fetch Twilio Credentials
export TWILIO_ACCOUNT_SID=$(gcloud secrets versions access latest --secret=TWILIO_ACCOUNT_SID)
[ -z "$TWILIO_ACCOUNT_SID" ] && error_exit "Failed to fetch TWILIO_ACCOUNT_SID. Is the secret set and do you have permissions?"

export TWILIO_AUTH_TOKEN=$(gcloud secrets versions access latest --secret=TWILIO_AUTH_TOKEN)
[ -z "$TWILIO_AUTH_TOKEN" ] && error_exit "Failed to fetch TWILIO_AUTH_TOKEN. Is the secret set and do you have permissions?"

# Fetch Linear API Key
export LINEAR_API_KEY=$(gcloud secrets versions access latest --secret=LINEAR_API_KEY)
[ -z "$LINEAR_API_KEY" ] && error_exit "Failed to fetch LINEAR_API_KEY. Is the secret set and do you have permissions?"

# Fetch BrowserStack Automate Credentials
export BROWSERSTACK_USERNAME=$(gcloud secrets versions access latest --secret=BROWSERSTACK_USERNAME)
[ -z "$BROWSERSTACK_USERNAME" ] && error_exit "Failed to fetch BROWSERSTACK_USERNAME. Is the secret set and do you have permissions?"

export BROWSERSTACK_ACCESS_KEY=$(gcloud secrets versions access latest --secret=BROWSERSTACK_ACCESS_KEY)
[ -z "$BROWSERSTACK_ACCESS_KEY" ] && error_exit "Failed to fetch BROWSERSTACK_ACCESS_KEY. Is the secret set and do you have permissions?"

# Fetch BrowserStack Percy Token
# The Percy CLI uses the PERCY_TOKEN env var.
export PERCY_TOKEN=$(gcloud secrets versions access latest --secret=BROWSERSTACK_TOKEN)
[ -z "$PERCY_TOKEN" ] && error_exit "Failed to fetch BROWSERSTACK_TOKEN (for Percy). Is the secret set and do you have permissions?"

echo "--> Secrets fetched successfully."

# --- Command Execution ---

if [ -z "$1" ]; then
  error_exit "No command provided. Usage: ./run.sh <command>"
fi

echo "--> Executing command: $@"
echo ""

exec "$@"
