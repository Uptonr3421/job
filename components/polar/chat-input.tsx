"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { Mic, MicOff, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useSpeechRecognition } from "@/hooks/use-speech-recognition"

interface ChatInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  onSubmit?: (value: string) => void
  disabled?: boolean
}

export function ChatInput({
  placeholder = "Ask me anything...",
  value: externalValue,
  onChange: externalOnChange,
  onSubmit,
  disabled,
}: ChatInputProps) {
  const value = externalValue ?? ""
  const inputRef = useRef<HTMLInputElement>(null)

  const {
    isListening,
    isSupported,
    interimTranscript,
    toggleListening,
    stopListening,
  } = useSpeechRecognition({
    onResult: (transcript) => {
      // Append the final transcript to the current value
      const newValue = value ? `${value} ${transcript}` : transcript
      externalOnChange?.(newValue.trim())
    },
    continuous: true,
    interimResults: true,
  })

  // Show interim results in real-time
  const displayValue = isListening && interimTranscript 
    ? (value ? `${value} ${interimTranscript}` : interimTranscript)
    : value

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim() && onSubmit && !disabled) {
      // Stop listening if we're recording
      if (isListening) {
        stopListening()
      }
      onSubmit(value)
      externalOnChange?.("")
    }
  }

  // Auto-focus input when not listening
  useEffect(() => {
    if (!isListening && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isListening])

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <input
            ref={inputRef}
            type="text"
            value={displayValue}
            onChange={(e) => externalOnChange?.(e.target.value)}
            placeholder={isListening ? "Listening..." : placeholder}
            disabled={disabled}
            className="w-full border-0 bg-white/10 pl-4 pr-12 py-3 text-white placeholder:text-white/50 backdrop-blur-sm focus:outline-none focus:ring-1 focus:ring-white/30 rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
          />
          
          {/* Send button inside input */}
          {value.trim() && !isListening && (
            <Button
              type="submit"
              variant="ghost"
              size="icon"
              disabled={disabled || !value.trim()}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-sky-400 hover:bg-white/10 hover:text-sky-300"
            >
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          )}
        </div>

        {/* Microphone button */}
        {isSupported && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={toggleListening}
            disabled={disabled}
            className={`h-10 w-10 rounded-full transition-all duration-300 ${
              isListening 
                ? "bg-red-500/80 text-white hover:bg-red-500 animate-pulse ring-2 ring-red-400/50" 
                : "bg-white/10 text-white/60 hover:bg-white/20 hover:text-white"
            }`}
            aria-label={isListening ? "Stop listening" : "Start voice input"}
          >
            {isListening ? (
              <MicOff className="h-5 w-5" />
            ) : (
              <Mic className="h-5 w-5" />
            )}
          </Button>
        )}
      </div>

      {/* Voice status indicator */}
      {isListening && (
        <div className="flex items-center justify-center gap-2 mt-2 text-xs text-white/60">
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            Listening... tap mic or press Enter to send
          </span>
        </div>
      )}
    </form>
  )
}
