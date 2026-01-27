"use client"

import { useState, useEffect, useCallback, useRef } from "react"

interface UseConversationTimerOptions {
  maxDurationSeconds: number
  onTimeUp?: () => void
}

interface UseConversationTimerReturn {
  timeRemaining: number
  isActive: boolean
  isExpired: boolean
  startTimer: () => void
  resetTimer: () => void
  formattedTime: string
}

export function useConversationTimer(
  options: UseConversationTimerOptions
): UseConversationTimerReturn {
  const { maxDurationSeconds, onTimeUp } = options

  const [timeRemaining, setTimeRemaining] = useState(maxDurationSeconds)
  const [isActive, setIsActive] = useState(false)
  const [isExpired, setIsExpired] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const onTimeUpRef = useRef(onTimeUp)

  // Keep callback ref updated
  useEffect(() => {
    onTimeUpRef.current = onTimeUp
  }, [onTimeUp])

  useEffect(() => {
    if (isActive && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            setIsActive(false)
            setIsExpired(true)
            onTimeUpRef.current?.()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isActive, timeRemaining])

  const startTimer = useCallback(() => {
    if (!isExpired && !isActive) {
      setIsActive(true)
    }
  }, [isExpired, isActive])

  const resetTimer = useCallback(() => {
    setTimeRemaining(maxDurationSeconds)
    setIsActive(false)
    setIsExpired(false)
  }, [maxDurationSeconds])

  const formattedTime = (() => {
    const minutes = Math.floor(timeRemaining / 60)
    const seconds = timeRemaining % 60
    return `${minutes}:${seconds.toString().padStart(2, "0")}`
  })()

  return {
    timeRemaining,
    isActive,
    isExpired,
    startTimer,
    resetTimer,
    formattedTime,
  }
}
