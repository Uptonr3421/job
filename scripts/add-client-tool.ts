// Script to add showContactForm client tool to Job
const agentId = "agent_2201kfpya1qnfxc91vb8r4n6kne6"

const toolPayload = {
  name: "showContactForm",
  description: "Shows a contact form popup so the user can enter their name and email. Use this when someone wants to schedule a call, talk to Upton, or learn more about Alignment AI. Say something casual like 'let me pop up a quick box' before calling this.",
  type: "client",
  parameters: {
    type: "object",
    properties: {},
    required: []
  },
  expects_response: true,
  response_timeout_secs: 60
}

async function addTool() {
  const apiKey = process.env.ELEVENLABS_API_KEY
  
  if (!apiKey) {
    console.error("ELEVENLABS_API_KEY not found")
    return
  }

  console.log("Adding showContactForm client tool to Job...")
  
  // First, create the tool
  const createResponse = await fetch(`https://api.elevenlabs.io/v1/convai/agents/${agentId}/tools`, {
    method: "POST",
    headers: {
      "xi-api-key": apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(toolPayload)
  })

  const data = await createResponse.json()
  
  if (createResponse.ok) {
    console.log("SUCCESS - Tool added!")
    console.log(JSON.stringify(data, null, 2))
  } else {
    console.error("FAILED:", createResponse.status)
    console.error(JSON.stringify(data, null, 2))
  }
}

addTool()
