# ElevenLabs API Guide

This guide provides instructions for interacting with the ElevenLabs API to manage and update your conversational AI agents.

## Endpoints

The base URL for the ElevenLabs API is `https://api.elevenlabs.io/v1`.

### Update Agent

To update an existing agent, send a `PUT` request to the following endpoint:

```
PUT /convai/agents/{agent_id}
```

**Parameters:**

*   `agent_id` (string, required): The ID of the agent to update.

**Headers:**

*   `Content-Type`: `application/json`
*   `xi-api-key`: Your ElevenLabs API key.

**Body:**

The body of the request should be a JSON object containing the updated agent configuration. See the [official ElevenLabs documentation](https://elevenlabs.io/docs/api-reference/quick-start/agents) for a complete list of available parameters.
