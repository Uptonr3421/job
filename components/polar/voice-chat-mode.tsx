"use client"

import React from "react"
import Image from "next/image"
import { useEffect, useState, useCallback, useRef } from "react"
import { useConversation } from "@elevenlabs/react"
import { X, Mic, MicOff, Mail } from "lucide-react"
import { JoeAvatar, type JoeState, type JoeEmotion } from "@/components/joe/joe-avatar"
import { ContactCaptureModal } from "@/components/polar/contact-capture-modal"

interface VoiceChatModeProps {
  onClose: () => void
}

interface CapturedContact {
  name: string
  email: string
}

export function VoiceChatMode({ onClose }: VoiceChatModeProps) {
  const [joeState, setJoeState] = useState<JoeState>("idle")
  const [joeEmotion, setJoeEmotion] = useState<JoeEmotion>("neutral")
  const [isMuted, setIsMuted] = useState(false)
  const [error, setError] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [showContactModal, setShowContactModal] = useState(false)
  const [capturedContact, setCapturedContact] = useState<CapturedContact | null>(null)
  const contactResolverRef = useRef<((result: string) => void) | null>(null)
  const startTimeRef = useRef<number | null>(null)
  const maxDuration = 300000 // 5 minutes in ms

  const conversation = useConversation({
    clientTools: {
      // Job can trigger this to pop up a contact form
      showContactForm: async () => {
        return new Promise<string>((resolve) => {
          contactResolverRef.current = resolve
          setShowContactModal(true)
        })
      }
    },
    onConnect: () => {
      startTimeRef.current = Date.now()
      // MAX VOLUME
      setTimeout(() => conversation.setVolume({ volume: 2.0 }), 100)
    },
    onDisconnect: () => {
      console.log("[v0] Disconnected from ElevenLabs")
    },
    onMessage: (message) => {
      console.log("[v0] Message:", message)
      // Detect emotion from message content
      if (message.source === "ai") {
        const text = message.message?.toLowerCase() || ""
        if (text.includes("hah") || text.includes("haha") || text.includes("!")) {
          setJoeEmotion("happy")
        } else if (text.includes("?") || text.includes("curious") || text.includes("interesting")) {
          setJoeEmotion("curious")
        } else if (text.includes("claire") || text.includes("special") || text.includes("nice to meet")) {
          setJoeEmotion("warm")
        } else {
          setJoeEmotion("neutral")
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

  const { status, isSpeaking } = conversation
  
  // Update Job's visual state based on conversation status
  useEffect(() => {
    if (error) {
      setJoeState("idle")
    } else if (isSpeaking) {
      setJoeState("speaking")
      setIsProcessing(false)
    } else if (isProcessing) {
      setJoeState("thinking")
    } else if (status === "connected") {
      setJoeState("listening")
    } else {
      setJoeState("idle")
    }
  }, [status, isSpeaking, error, isProcessing])

  // Start conversation on mount
  useEffect(() => {
    const startConversation = async () => {
      try {
        console.log("[v0] Requesting microphone access...")
        await navigator.mediaDevices.getUserMedia({ audio: true })
        
        // Fetch signed URL for authorized access
        console.log("[v0] Fetching signed URL...")
        const response = await fetch("/api/elevenlabs/signed-url")
        const data = await response.json()
        
        if (!response.ok || !data.signedUrl) {
          console.error("[v0] Failed to get signed URL:", data)
          setError(true)
          return
        }
        
        console.log("[v0] Got signed URL, starting session...")
        await conversation.startSession({
          signedUrl: data.signedUrl
        })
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

  // Auto-end after 5 minutes
  useEffect(() => {
    const checkTime = setInterval(() => {
      if (startTimeRef.current && Date.now() - startTimeRef.current > maxDuration) {
        conversation.endSession()
        clearInterval(checkTime)
      }
    }, 1000)
    return () => clearInterval(checkTime)
  }, [conversation])

  const handleClose = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    conversation.endSession()
    onClose()
  }, [conversation, onClose])

  const toggleMute = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    const newMuted = !isMuted
    setIsMuted(newMuted)
    if (conversation) {
      if (newMuted) {
        conversation.setVolume({ volume: 0 })
      } else {
        conversation.setVolume({ volume: 2.0 })
      }
    }
  }, [isMuted, conversation])

  const handleEmail = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    window.open("mailto:upton@alignment-ai.io", "_blank")
  }, [])

  const handleContactSubmit = useCallback((data: CapturedContact) => {
    setCapturedContact(data)
    setShowContactModal(false)
    // Resolve the promise so Job knows the contact was captured
    if (contactResolverRef.current) {
      contactResolverRef.current(`Got it! ${data.name} at ${data.email}. I'll let Upton know.`)
      contactResolverRef.current = null
    }
  }, [])

  const handleContactClose = useCallback(() => {
    setShowContactModal(false)
    // Resolve with cancellation message
    if (contactResolverRef.current) {
      contactResolverRef.current("User closed the form without submitting.")
      contactResolverRef.current = null
    }
  }, [])

  // Error state
  if (error) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col min-h-screen min-h-dvh overflow-hidden">
        <Image src="/images/background.png" alt="" fill priority className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-black/15" />
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 max-w-xs">
            <p className="text-white/80 text-sm mb-2">Job's voice connection failed.</p>
            <p className="text-white/60 text-xs mb-4">The ElevenLabs agent ID is invalid or doesn't exist in your account.</p>
            <p className="text-white/60 text-xs mb-6">Create an agent at elevenlabs.io/app/conversational-ai and update ELEVENLABS_AGENT_ID</p>
            <a
              href="mailto:upton@alignment-ai.io"
              className="block w-full py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-sm font-medium mb-3 transition-all"
            >
              Email Upton
            </a>
            <button onClick={onClose} className="w-full py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white/70 text-sm transition-all">
              Close
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col min-h-screen min-h-dvh overflow-hidden">
      {/* Background - trees visible */}
      <Image
        src="/images/background.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/15" />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6">
        
        {/* Job - Burst of color in a monochrome world */}
        <JoeAvatar state={joeState} emotion={joeEmotion} size="lg" />

        {/* Status */}
        <p className="mt-6 text-white/40 text-xs">
          {status === "connecting" && "Connecting to Job..."}
          {status === "connected" && isSpeaking && "Job is speaking"}
          {status === "connected" && isProcessing && !isSpeaking && "Job is thinking..."}
          {status === "connected" && !isSpeaking && !isProcessing && "Listening..."}
        </p>

        {/* User transcript */}
        {transcript && (
          <p className="mt-4 text-white/60 text-sm text-center max-w-xs">{transcript}</p>
        )}
      </div>

      {/* Bottom controls */}
      <div className="relative z-10 pb-8 sm:pb-10 flex justify-center items-center gap-4">
        <button
          onClick={handleClose}
          className="w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-lg bg-white/[0.08] border border-white/[0.15] text-white/50 hover:text-white/80 hover:bg-white/[0.12] active:scale-95 transition-all"
          style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 16px rgba(0,0,0,0.2)" }}
        >
          <X className="w-4 h-4" />
        </button>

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

      {/* Contact Capture Modal - Job can trigger this */}
      <ContactCaptureModal
        isOpen={showContactModal}
        onClose={handleContactClose}
        onSubmit={handleContactSubmit}
        calendlyUrl="https://calendly.com/alignment-ai"
      />
    </div>
  )
}
