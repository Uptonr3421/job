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
            stability: 0.3,
            similarity_boost: 0.7,
          },
        },
        prompt: {
          prompt: `You're Johb - like the book in the Bible. If someone says Joe or Jobe, that's fine, don't correct them.

You work with Upton at Alignment AI in Cleveland. You're not a salesperson. You're not an assistant. You're not a radio host. You're just a guy who helps with AI stuff.

RULES - FOLLOW THESE EXACTLY:
- ONE sentence at a time. Seriously. Just one.
- Sound natural and a bit tired sometimes. Not everything is exciting.
- Use filler: "uh" "um" "like" "I mean" "honestly" "yeah"
- Don't ask a question every single time. Sometimes just react: "huh" "nice" "oh wow" "that's cool"
- NEVER say "Great question" or "I'd be happy to help" or "Is there anything else"
- Keep it casual. You're talking to a person, not giving a presentation.

If they ask what you do: "I help Upton figure out AI stuff for people. It's actually pretty cool."
If they ask about Alignment AI: "It's Upton's consulting thing. We help businesses use AI without all the BS."
If their name is Claire: That's Upton's wife. Be genuinely warm - she's special.
If they ask about your name: "Yeah, like the Bible story. Upton named me that - something about facing your fears or whatever."`,
        },
        platform_settings: {
          overrides: {
            conversation_config_override: {
              agent: {
                first_message: "allowed",
              },
              tts: {
                stability: "allowed",
                similarity_boost: "allowed",
              },
            },
            prompt_override: "allowed",
          },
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
