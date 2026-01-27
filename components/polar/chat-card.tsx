"use client"

import { useEffect, useRef, useState } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport } from "ai"
import { Compass, Volume2, VolumeX, Clock, Loader2, Mic } from "lucide-react"
import { ChatInput } from "./chat-input"
import { InputControls } from "./input-controls"
import { SuggestionBadges } from "./suggestion-badges"
import { ChatMessages } from "./chat-messages"
import { VoiceChatMode } from "./voice-chat-mode"
import { useTextToSpeech } from "@/hooks/use-text-to-speech"
import { useConversationTimer } from "@/hooks/use-conversation-timer"

interface ChatCardProps {
  userName?: string
  onBackgroundChange?: (imageUrl: string) => void
  onResetBackground?: () => void
}

export function ChatCard({ onBackgroundChange, onResetBackground }: ChatCardProps) {
  const [voiceModeOpen, setVoiceModeOpen] = useState(false)
  const lastSpokenMessageRef = useRef<string | null>(null)

  const { messages, sendMessage, status, input, setInput } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const { speak, stop, isSpeaking, isLoading: speechLoading, isEnabled, toggle: toggleVoice } = useTextToSpeech()

  const { 
    formattedTime, 
    isExpired, 
    startTimer, 
    isActive: timerActive 
  } = useConversationTimer({
    maxDurationSeconds: 180,
    onTimeUp: () => {
      stop()
    },
  })

  const isLoading = status === "streaming" || status === "submitted"
  const hasMessages = messages.length > 0

  // Speak new assistant messages
  useEffect(() => {
    if (!isEnabled || isExpired) return

    const lastMessage = messages[messages.length - 1]
    if (
      lastMessage?.role === "assistant" &&
      status === "ready"
    ) {
      const messageText = lastMessage.parts
        .filter((p): p is { type: "text"; text: string } => p.type === "text")
        .map((p) => p.text)
        .join("")

      if (messageText && messageText !== lastSpokenMessageRef.current) {
        lastSpokenMessageRef.current = messageText
        speak(messageText)
      }
    }
  }, [messages, status, isEnabled, speak, isExpired])

  const handleSuggestionSelect = (suggestion: { id: string; label: string }) => {
    setInput(suggestion.label)
  }

  const handleSubmit = (value: string) => {
    if (!value.trim() || isLoading || isExpired) return
    
    if (!timerActive && !isExpired) {
      startTimer()
    }
    
    sendMessage({ text: value })
    setInput("")
  }

  return (
    <>
    {/* Voice chat mode overlay */}
    {voiceModeOpen && <VoiceChatMode onClose={() => setVoiceModeOpen(false)} />}
    
    <div className="w-full max-w-xl rounded-2xl border border-white/20 bg-white/10 p-4 sm:p-6 backdrop-blur-md transition-all duration-300">
      <div className="flex flex-col gap-6 items-start">
        {/* Header with logo, greeting, and controls */}
        <div className="flex flex-col gap-3 items-start w-full">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <Compass className="h-5 w-5 text-sky-400" />
              <p className="text-sm font-medium text-white">Alignment AI</p>
            </div>
            <div className="flex items-center gap-3">
              {/* Timer */}
              {(timerActive || isExpired) && (
                <div className={`flex items-center gap-1.5 text-xs ${isExpired ? "text-red-400" : "text-white/60"}`}>
                  <Clock className="w-3.5 h-3.5" />
                  <span className="font-mono">{formattedTime}</span>
                </div>
              )}
              {/* Voice toggle */}
              <button
                onClick={toggleVoice}
                className={`p-1.5 rounded-full transition-colors ${
                  isEnabled 
                    ? "bg-sky-500/20 text-sky-400" 
                    : "bg-white/10 text-white/40"
                } ${isSpeaking || speechLoading ? "animate-pulse" : ""}`}
                title={isEnabled ? "Disable voice" : "Enable voice"}
              >
                {speechLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isEnabled ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
          {!hasMessages && (
            <div className="flex flex-col gap-2">
              <h1 className="text-lg sm:text-xl font-semibold text-white">Hey there. I'm Upton Rand.</h1>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">Creator of Alignment AI. I realized pretty early on that being a salesman wasn't in my blood. Innovation was. It's easier to just show you the possibilities.</p>
              <p className="text-xs sm:text-sm text-white/70 leading-relaxed">I'm sure you've had a bad experience with a chatbot in the past. I'd like you to say hello to Job.</p>
            </div>
          )}
        </div>

        {/* Time expired message */}
        {isExpired && (
          <div className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-center">
            <p className="text-white/80 text-sm">Hey, that was fun. Time's up for now.</p>
            <p className="text-white/60 text-xs mt-1">Reach out if you want to keep talking.</p>
          </div>
        )}

        {/* Chat messages */}
        {hasMessages && !isExpired && <ChatMessages messages={messages} isLoading={isLoading} />}

        {/* Input section */}
        {!isExpired && (
          <div className="flex w-full flex-col gap-1">
            <ChatInput
              placeholder={hasMessages ? "Continue the conversation..." : "Ask me anything..."}
              value={input}
              onChange={setInput}
              onSubmit={handleSubmit}
              disabled={isLoading}
            />
            <InputControls onBackgroundChange={onBackgroundChange} onResetBackground={onResetBackground} />
          </div>
        )}

        {/* Suggestions - only show when no messages and not expired */}
        {!hasMessages && !isExpired && (
          <SuggestionBadges
            suggestions={DEFAULT_SUGGESTIONS}
            onSelect={handleSuggestionSelect}
            onSubmit={handleSubmit}
          />
        )}

        {/* Voice chat launch button */}
        {!isExpired && (
          <button
            onClick={() => setVoiceModeOpen(true)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/20 text-white/70 hover:bg-white/10 hover:text-white transition-all"
          >
            <span className="text-sm">Talk to Job</span>
          </button>
        )}
      </div>
    </div>
    </>
  )
}

const DEFAULT_SUGGESTIONS = [
  { id: "1", label: "So why Job?" },
  { id: "2", label: "What do you actually do?" },
  { id: "3", label: "Tell me something interesting" },
  { id: "4", label: "I've got a weird question" },
]
