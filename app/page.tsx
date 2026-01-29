"use client"

import Image from "next/image"
import { VoiceChatMode } from "@/components/polar/voice-chat-mode"

export default function AlignmentAIPage() {
  return (
    <main className="relative min-h-screen min-h-dvh flex flex-col items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/images/background.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Light overlay */}
      <div className="absolute inset-0 bg-black/15" />

      {/* Voice Chat full screen */}
      <VoiceChatMode onClose={() => {}} />
    </main>
  )
}
