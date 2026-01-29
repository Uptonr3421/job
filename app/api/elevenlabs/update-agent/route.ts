export async function POST() {
  const apiKey = process.env.ELEVENLABS_API_KEY
  const agentId = "agent_2201kfpya1qnfxc91vb8r4n6kne6"
  
  if (!apiKey) {
    return Response.json({ error: "Missing ELEVENLABS_API_KEY" }, { status: 500 })
  }

  const response = await fetch(
    `https://api.elevenlabs.io/v1/convai/agents/${agentId}`,
    {
      method: "PATCH",
      headers: {
        "xi-api-key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        conversation_config: {
          agent: {
            first_message: "Hey. What's your name?",
            language: "en",
          },
          tts: {
            stability: 0.5,
            similarity_boost: 0.8,
            style: 0.3
          },
        },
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
        },
      }),
    }
  )

  if (!response.ok) {
    const error = await response.text()
    console.error("[v0] Failed to update agent:", error)
    return Response.json({ error }, { status: response.status })
  }

  const data = await response.json()
  return Response.json({ success: true, agent: data })
}
