// ElevenLabs signed URL endpoint for Conversational AI
export async function GET() {
  const apiKey = process.env.ELEVENLABS_API_KEY
  const agentId = "agent_2201kfpya1qnfxc91vb8r4n6kne6"
  
  console.log("[v0] signed-url: checking credentials...")
  console.log("[v0] API Key present:", !!apiKey, "Agent ID:", agentId)
  
  if (!apiKey || !agentId) {
    console.log("[v0] Missing credentials - apiKey:", !!apiKey, "agentId:", !!agentId)
    return Response.json({ error: "Missing ELEVENLABS_API_KEY or ELEVENLABS_AGENT_ID" }, { status: 500 })
  }

  // Get signed URL for secure client-side connection
  const response = await fetch(
    `https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${agentId}`,
    {
      headers: {
        "xi-api-key": apiKey,
      },
    }
  )

  if (!response.ok) {
    const error = await response.text()
    return Response.json({ error }, { status: response.status })
  }

  const data = await response.json()
  return Response.json({ signedUrl: data.signed_url })
}
