"use client"

import { useState, useCallback } from "react"
import Image from "next/image"
import { IntroAnimation } from "@/components/polar/intro-animation"
import { VoiceChatMode } from "@/components/polar/voice-chat-mode"
import { FooterLinks } from "@/components/polar/footer-links"

export default function AlignmentAIPage() {
  const [showIntro, setShowIntro] = useState(true)
  const [mainContentVisible, setMainContentVisible] = useState(false)
  const [voiceModeOpen, setVoiceModeOpen] = useState(false)

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false)
    setTimeout(() => setMainContentVisible(true), 100)
  }, [])

  return (
    <>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}

      {voiceModeOpen && <VoiceChatMode onClose={() => setVoiceModeOpen(false)} />}

      <main
        className={`relative min-h-screen min-h-dvh flex flex-col items-center justify-center transition-opacity duration-1000 overflow-hidden ${
          mainContentVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Background image - proper Next.js Image for mobile */}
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

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center gap-6 px-6 text-center">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 sm:p-8 max-w-xs sm:max-w-sm">
            <h1 className="text-xl sm:text-2xl font-semibold text-white mb-1">I'm Job</h1>
            <p className="text-white/60 text-sm sm:text-base mb-5">Welcome to Alignment AI</p>
            
            <button
              onClick={() => setVoiceModeOpen(true)}
              className="w-full py-3 sm:py-4 rounded-xl bg-white/20 hover:bg-white/30 border border-white/30 text-white text-sm sm:text-base font-medium transition-all"
            >
              Start Talking
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 absolute bottom-6 sm:bottom-8 left-0 right-0 px-6">
          <FooterLinks />
        </div>
      </main>
    </>
  )
}
