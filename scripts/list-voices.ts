async function listVoices() {
  const apiKey = process.env.ELEVENLABS_API_KEY
  
  if (!apiKey) {
    console.error("ELEVENLABS_API_KEY not found")
    return
  }

  console.log("Fetching available voices...")
  
  const response = await fetch("https://api.elevenlabs.io/v1/voices", {
    headers: {
      "xi-api-key": apiKey
    }
  })

  const data = await response.json()
  
  if (response.ok) {
    console.log("AVAILABLE VOICES:")
    for (const voice of data.voices) {
      console.log(`- ${voice.name}: ${voice.voice_id} (${voice.labels?.accent || 'no accent'}, ${voice.labels?.gender || 'no gender'})`)
    }
  } else {
    console.error("FAILED:", response.status)
    console.error(JSON.stringify(data, null, 2))
  }
}

listVoices()
