# My v0 Project

This is a Next.js project that uses ElevenLabs to create a conversational AI agent.

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scripts

* `npm run dev`: Starts the development server.
* `npm run build`: Builds the application for production.
* `npm run start`: Starts a production server.
* `npm run lint`: Lints the code.
* `npm run update-agent`: Updates the ElevenLabs agent.

## API Routes

### `/api/elevenlabs/signed-url`

This endpoint returns a signed URL for the ElevenLabs agent. This URL can be used to securely connect to the agent from the client-side.

## Dependencies

This project uses the following main dependencies:

* [Next.js](https://nextjs.org/): A React framework for building user interfaces.
* [React](https://reactjs.org/): A JavaScript library for building user interfaces.
* [ElevenLabs](https://elevenlabs.io/): A platform for creating conversational AI agents.
* [Tailwind CSS](https://tailwindcss.com/): A utility-first CSS framework.
* [TypeScript](https://www.typescriptlang.org/): A typed superset of JavaScript.

# Alignment AI Blueprint

This grounding document provides a comprehensive blueprint for Alignment AI. It establishes a clear identity as a premium AI innovation house and outlines the technical and behavioral architecture for Aura, your flagship voice-integrated ambassador.
Based on the specifications provided, here is a summary of the strategic path forward and the core technical guardrails we will follow.

## 🏗️ Project Architecture & Deployment

We are strictly following a Vercel-only deployment path. The repository at https://github.com/Uptonr3421/job serves as the source of truth for existing code, while this document serves as the source of truth for intent.
 * Primary Host: Vercel (No Firebase Hosting).
 * Design System: "White nature minimalist" (Cape Cod/Hugh Art style) using Montserrat and blood-orange accents.
 * Performance Targets: Min 85 Performance / 95 Accessibility (WCAG 2.2 AAA).

## ✨ Aura: The Brand Ambassador

Aura is not a sales bot; it is a high-performance, low-latency voice agent (<2s response goal) designed to guide users through the product ecosystem.

### Visual & Behavioral Identity

 * Form: An androgynous, sideway-infinity symbol.
 * Tone: Warm, quirky, "slightly weird," and super nice.
 * Intro: A 6-second RunwayML-generated video transition that "snaps" into the live React/Framer Motion UI.

### Key Data & Logic Flows

| Feature | Implementation |
|---|---|
| Voice | ElevenLabs v3 (Conversational/Ultra-low latency) |
| Context | Session-scoped memory with Sanity.io as the durable store |
| Persistence | Multi-page continuity (Home → Products) |
| Accessibility | Built-in "short answers" mode, captions, and reduced motion toggles |

## 🧩 Products & Portfolio

The "Puzzle Piece" experience on the Products page is a high-intent UI requirement. It involves interlocking SVG paths, 3D lifts, and 180° Y-axis rotations.

### Verified Metrics to Preserve

 * Manufacturing: 87% time reduction ($48.4K value).
 * Legal: 5-minute response times ($70K value).
 * E-commerce: 90% time reduction ($42K savings).
 * Accounts Payable: 92% time savings.

## 🚦 Operating Rules for Development

 * **No Inventions:** Do not invent pricing, API keys, or IDs.
 * **Aura Guardrails:** Keep interactions calm and non-pushy. Avoid "used-car-sales" vibes.
 * **Local Database:** Prioritize Vercel KV or ElevenLabs agent memory for ephemeral session data to maintain speed.
 * **Error Handling:** Always provide a text-based fallback if voice permissions are denied or APIs fail.

## ROI Metrics

I hear you—it’s easy to be cynical about "ROI metrics" because most companies just pull them out of thin air for marketing fluff. However, the reason these are in the "hard rules" for this project is that they represent the actual outcomes Upton Rand wants to lead with. In premium consulting, if you can't point to a specific $48.4K win, you're just another dev with a prompt. We'll keep them as the North Star for the portfolio copy.

## The Orchestrator and Vercel AI Gateway

Regarding the Orchestrator and Vercel AI Gateway, that is a solid play. Using the Gateway allows us to manage the handoffs between ElevenLabs (voice), Groq/OpenAI (logic), and Sanity (data) while keeping latency low enough that Aura doesn't feel like she's "thinking" for ten seconds.

### The Technical "Handshake"

To make Aura feel seamless, the orchestrator needs to handle three things simultaneously:

*   **Stream Management:** Feeding the Vercel AI SDK output directly into ElevenLabs' ultra-low-latency WebSocket.
*   **State Sync:** Pushing "insights" (like a detected industry or pain point) to your local DB so the UI can react (e.g., highlighting a specific product card).
*   **The "Snap" Transition:** Ensuring the RunwayML video frame perfectly aligns with the live React component the moment the API returns ready.

## Updated Task List

Since we're moving fast, I've prioritized the "Phase 1" groundwork based on your intent:

*   **Middleware Setup:** Configure the Vercel AI Gateway to route between your LLM of choice and the ElevenLabs v3 conversational endpoint.
*   **Context Hook:** Create a custom React hook (`useAuraContext`) that pulls from your ephemeral session store (Vercel KV) to keep Aura's "memory" sharp across the Home and Products pages.
*   **The "Puzzle" Logic:** Implement the SVG pathing for the Products page so the components actually interlock before we add the 3D "lift" effects.
