"use client"

import { useState, useRef, useCallback } from "react"

interface UseTextToSpeechOptions {
  onStart?: () => void
  onEnd?: () => void
  onError?: (error: Error) => void
}

export function useTextToSpeech(options: UseTextToSpeechOptions = {}) {
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isEnabled, setIsEnabled] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const stop = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
      abortControllerRef.current = null
    }
    
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.src = ""
      audioRef.current = null
    }
    
    setIsSpeaking(false)
    setIsLoading(false)
  }, [])

  const speak = useCallback(
    async (text: string) => {
      if (!isEnabled || !text.trim()) return

      stop()
      setError(null)
      setIsLoading(true)

      abortControllerRef.current = new AbortController()

      try {
        // Stream audio directly - don't wait for full download
        const audio = new Audio()
        audioRef.current = audio
        
        // Set source directly to API endpoint for streaming
        audio.src = `/api/speech?t=${encodeURIComponent(text)}`
        audio.preload = "none"

        audio.oncanplay = () => {
          setIsLoading(false)
          setIsSpeaking(true)
          options.onStart?.()
        }

        audio.onended = () => {
          setIsSpeaking(false)
          options.onEnd?.()
        }

        audio.onerror = () => {
          const err = new Error("Audio playback failed")
          setError(err)
          setIsSpeaking(false)
          setIsLoading(false)
          options.onError?.(err)
        }

        // Start playing immediately - will stream
        audio.load()
        await audio.play()
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return
        
        const error = err instanceof Error ? err : new Error("Voice service unavailable")
        setError(error)
        setIsLoading(false)
        options.onError?.(error)
      }
    },
    [isEnabled, stop, options]
  )

  const toggle = useCallback(() => {
    if (isSpeaking) {
      stop()
    }
    setIsEnabled((prev) => !prev)
  }, [isSpeaking, stop])

  return {
    speak,
    stop,
    toggle,
    isSpeaking,
    isLoading,
    isEnabled,
    error,
  }
}
