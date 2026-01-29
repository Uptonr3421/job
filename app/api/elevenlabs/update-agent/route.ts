import { ElevenLabsClient } from "elevenlabs";

export const dynamic = "force-dynamic";

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const AGENT_ID = process.env.ELEVENLABS_AGENT_ID;

if (!ELEVENLABS_API_KEY) {
  throw new Error("ELEVENLABS_API_KEY environment variable is not set.");
}

if (!AGENT_ID) {
  throw new Error("ELEVENLABS_AGENT_ID environment variable is not set.");
}

const elevenlabs = new ElevenLabsClient({
  apiKey: ELEVENLABS_API_KEY,
});

export async function POST(req: Request) {
  const { name, description, prompt, tools, model, temperature } = await req.json();

  console.log("[/api/elevenlabs/update-agent] Received request with AGENT_ID:", AGENT_ID);

  try {
    console.log("Updating agent with new settings...");
    const response = await elevenlabs.agents.update(AGENT_ID, {
      name,
      description,
      prompt,
      tools,
      model,
      temperature,
    });
    console.log("Agent updated successfully:", response);
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error updating agent:", error);
    return new Response(JSON.stringify({ error: "Failed to update agent" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
