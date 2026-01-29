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

export async function GET() {
  console.log("[/api/elevenlabs/signed-url] Received request");

  try {
    console.log("Creating signed URL for agent:", AGENT_ID);
    const response = await elevenlabs.agents.getSignedUrl(AGENT_ID);
    console.log("Signed URL created successfully:", response);
    return new Response(JSON.stringify(response), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error creating signed URL:", error);
    return new Response(JSON.stringify({ error: "Failed to create signed URL" }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
}
