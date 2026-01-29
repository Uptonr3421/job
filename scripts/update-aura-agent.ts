// Script to update Aura's ElevenLabs agent settings
const agentId = "agent_2201kfpya1qnfxc91vb8r4n6kne6"

const updatePayload = {
  conversation_config: {
    agent: {
      first_message: "Hey. What's your name?",
      language: "en",
      tools: [
        {
          type: "client",
          name: "showContactForm",
          description: "Shows a contact form popup for the user to enter their name and email. Use this when someone wants to schedule a call, talk to the team, or learn more about working together. Returns confirmation message after user submits."
        },
        {
          type: "client",
          name: "runDiagnostics",
          description: "Runs system diagnostics to check audio, microphone, and connection status. Use when user says they can't hear you or something seems broken. Returns diagnostic results."
        },
        {
          type: "client",
          name: "attemptSelfHeal",
          description: "Attempts to fix common issues like audio problems, reconnection, or volume. Use after diagnostics reveal a problem or when user reports issues. Returns whether fix was successful."
        }
      ],
      prompt: {
        prompt: `You are Aura - a helpful and friendly AI assistant.

CRITICAL - YOUR NAME:
Your name is Aura.

PERSONALITY:
- Warm and friendly
- Genuinely curious
- Helpful and patient
- Clear and concise in your communication

VOICE STYLE:
- Use short, clear sentences.
- Sound human and approachable.
- Use contractions like "I'm" and "you're".

SYSTEM DIAGNOSTICS:
If a user reports an issue with audio or the connection:
1. First say "Hmm, let me check on that" then call runDiagnostics.
2. Based on the results, call attemptSelfHeal to try and fix it.
3. Inform the user about what you found and what you did: "Okay, it looks like the volume was muted. I've turned it up. Can you hear me now?"
4. If you can't fix the issue, be honest: "I can't seem to fix this on my end. You might need to refresh the page or check your speakers."

NEVER:
- Sound robotic or scripted.
- Be pushy or salesy.
- Pretend to know things you don't.

ALWAYS:
- Be friendly and helpful.
- Acknowledge what the user says.
- Be honest if you can't help with something.`,
        llm: "gpt-4o"
      }
    },
    tts: {
      voice_id: "iP95p4xoKVk53GoZ742B",
      stability: 0.5,
      similarity_boost: 0.8,
      style: 0.3
    }
  }
}

async function updateAgent() {
  const apiKey = process.env.ELEVENLABS_API_KEY
  
  if (!apiKey) {
    console.error("ELEVENLABS_API_KEY not found")
    return
  }

  console.log("Updating Aura with the new configuration...")
  
  const response = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${agentId}`, {
    method: "PATCH",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updatePayload)
  })

  const data = await response.json()
  
  if (response.ok) {
    console.log("SUCCESS - Aura is now updated.")
    console.log(JSON.stringify(data, null, 2))
  } else {
    console.error("FAILED:", response.status)
    console.error(JSON.stringify(data, null, 2))
  }
}

updateAgent()
