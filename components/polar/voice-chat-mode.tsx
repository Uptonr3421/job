
"use client"

import React from "react"
import { useEffect, useState, useRef } from "react"
import { useConversation } from "@elevenlabs/react"
import { Mic, MicOff, Mail } from "lucide-react"
import { AuraAvatar, type AuraState, type AuraEmotion } from "@/components/aura/aura-avatar"
import { AuraOrb, type AuraOrbHandle } from "@/components/aura/aura-orb"
import { ContactCaptureModal } from "@/components/polar/contact-capture-modal"
import { ProductPuzzle } from "@/components/polar/ProductPuzzle"

interface CapturedContact {
  name: string
  email: string
}

export function VoiceChatMode() {
  const [auraState, setAuraState] = useState<AuraState>("idle")
  const [auraEmotion, setAuraEmotion] = useState<AuraEmotion>("neutral")
  const [isMuted, setIsMuted] = useState(false)
  const [error, setError] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)
  const [showProducts, setShowProducts] = useState(false)
  const orbRef = useRef<AuraOrbHandle>(null)
  const contactResolverRef = useRef<((result: string) => void) | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const maxDuration = 300000 // 5 minutes in ms

  const conversation = useConversation({
    clientTools: {
      showContactForm: async () => {
        return new Promise<string>((resolve) => {
          contactResolverRef.current = resolve
          setShowContactModal(true)
        })
      },
      showProducts: async () => {
        setShowProducts(true)
        return "Now showing the products."
      },
      hideProducts: async () => {
        setShowProducts(false)
        return "Hiding the products."
      }
    },
    onConnect: () => {
      startTimeRef.current = Date.now()
      setTimeout(() => conversation.setVolume({ volume: 2.0 }), 100)
    },
    onDisconnect: () => {
      console.log("[v0] Disconnected from ElevenLabs")
    },
    onMessage: (message) => {
      console.log("[v0] Message:", message)
      if (message.source === "ai") {
        const text = message.message?.toLowerCase() || ""
        if (text.includes("hah") || text.includes("haha") || text.includes("!")) {
          setAuraEmotion("happy")
        } else if (text.includes("?") || text.includes("curious") || text.includes("interesting")) {
          setAuraEmotion("curious")
        } else if (text.includes("claire") || text.includes("special") || text.includes("nice to meet")) {
          setAuraEmotion("warm")
        } else {
          setAuraEmotion("neutral")
        }
      }
      if (message.source === "user") {
        setTranscript(message.message || "")
        setIsProcessing(true)
      } else {
        setTranscript("")
        setIsProcessing(false)
      }
    },
    onError: (error) => {
      console.error("[v0] ElevenLabs error:", error)
      setError(true)
    },
  })

  const { status, isSpeaking, audioLevel } = conversation

  // Sync audio level with orb
  useEffect(() => {
    orbRef.current?.setAudioLevel(audioLevel || 0)
  }, [audioLevel])

  // Sync emotion with orb
  useEffect(() => {
    orbRef.current?.setEmotion(auraEmotion)
  }, [auraEmotion])

  useEffect(() => {
    if (error) {
      setAuraState("idle")
    } else if (isSpeaking) {
      setAuraState("speaking")
      setIsProcessing(false)
    } else if (isProcessing) {
      setAuraState("thinking")
    } else if (status === "connected") {
      setAuraState("listening")
    } else {
      setAuraState("idle")
    }
  }, [status, isSpeaking, error, isProcessing])

  useEffect(() => {
    const startConversation = async () => {
      try {
        console.log("[v0] Requesting microphone access...")
        await navigator.mediaDevices.getUserMedia({ audio: true })
        
        console.log("[v0] Fetching signed URL...")
        const response = await fetch("/api/elevenlabs/signed-url")
        const data = await response.json()
        
        if (!response.ok || !data.signedUrl) {
          console.error("[v0] Failed to get signed URL:", data)
          setError(true)
          return
        }
        
        console.log("[v0] Got signed URL, starting session...")
        await conversation.startSession({ signedUrl: data.signedUrl })
      } catch (err) {
        console.error("[v0] Failed to start conversation:", err)
        setError(true)
      }
    }

    startConversation()

    return () => {
      conversation.endSession()
    }
  }, [])

  useEffect(() => {
    const checkTime = setInterval(() => {
      if (startTimeRef.current && Date.now() - startTimeRef.current > maxDuration) {
        conversation.endSession()
        clearInterval(checkTime)
      }
    }, 1000)
    return () => clearInterval(checkTime)
  }, [conversation])

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation()
    const newMuted = !isMuted
    setIsMuted(newMuted)
    if (newMuted) {
      conversation.setVolume({ volume: 0 })
    } else {
      conversation.setVolume({ volume: 2.0 })
    }
  }

  const handleEmail = (e: React.MouseEvent) => {
    e.stopPropagation()
    window.open("mailto:upton@alignment-ai.io", "_blank")
  }

  const handleContactSubmit = (data: CapturedContact) => {
    setShowContactModal(false)
    if (contactResolverRef.current) {
      contactResolverRef.current(`Got it! ${data.name} at ${data.email}. I'll let Upton know.`)
      contactResolverRef.current = null
    }
  }

  const handleContactClose = () => {
    setShowContactModal(false)
    if (contactResolverRef.current) {
      contactResolverRef.current("User closed the form without submitting.")
      contactResolverRef.current = null
    }
  }

  if (error) {
    return (
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
        <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 max-w-xs">
          <p className="text-white/80 text-sm mb-2">Aura's voice connection failed.</p>
          <p className="text-white/60 text-xs mb-4">Check your internet connection or try again later.</p>
          <button
            onClick={() => window.location.reload()}
            className="block w-full py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-medium mb-3 transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative z-10 flex-1 flex flex-col items-center justify-between w-full">
      {showProducts ? (
        <ProductPuzzle />
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="relative w-64 h-64">
            <div className="absolute inset-0 flex items-center justify-center">
               <AuraOrb ref={orbRef} size={400} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
               <AuraAvatar state={auraState} emotion={auraEmotion} size="lg" />
            </div>
          </div>
          <p className="mt-6 text-white/40 text-xs">
            {status === "connecting" && "Connecting to Aura..."}
            {status === "connected" && isSpeaking && "Aura is speaking"}
            {status === "connected" && isProcessing && !isSpeaking && "Aura is thinking..."}
            {status === "connected" && !isSpeaking && !isProcessing && "Listening..."}
          </p>
          {transcript && (
            <p className="mt-4 text-white/60 text-sm text-center max-w-xs">{transcript}</p>
          )}
        </div>
      )}

      <div className="pb-8 sm:pb-10 flex justify-center items-center gap-4">
        <button
          onClick={toggleMute}
          className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-lg border active:scale-95 transition-all ${
            isMuted
              ? "bg-white/[0.15] border-white/[0.2] text-white/80"
              : "bg-white/[0.08] border-white/[0.15] text-white/50 hover:text-white/80 hover:bg-white/[0.12]"
          }`}
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 16px rgba(0,0,0,0.2)" }}
        >
          {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
        <button
          onClick={handleEmail}
          className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-lg bg-white/[0.08] border border-white/[0.15] text-white/50 hover:text-white/80 hover:bg-white/[0.12] active:scale-95 transition-all"
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 16px rgba(0,0,0,0.2)" }}
        >
          <Mail className="w-4 h-4" />
        </button>
      </div>

      <ContactCaptureModal
        isOpen={showContactModal}
        onClose={handleContactClose}
        onSubmit={handleContactSubmit}
        calendlyUrl="https://calendly.com/alignment-ai"
      />
    </div>
  )
}
