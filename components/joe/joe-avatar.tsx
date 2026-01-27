"use client"

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react"
import "./joe-avatar.css"

export type JoeState = "idle" | "listening" | "thinking" | "speaking"
export type JoeEmotion = "neutral" | "happy" | "curious" | "warm"

export type JoeHandle = {
  setState: (state: JoeState) => void
  setEmotion: (emotion: JoeEmotion) => void
  wakePulse: () => void
}

type Props = {
  className?: string
  state?: JoeState
  emotion?: JoeEmotion
  size?: "sm" | "md" | "lg"
}

const stateClassMap: Record<JoeState, string> = {
  idle: "joe-idle",
  listening: "joe-listening",
  thinking: "joe-thinking",
  speaking: "joe-speaking",
}

const sizeMap = {
  sm: "scale-75",
  md: "",
  lg: "scale-125",
}

const emotionClassMap: Record<JoeEmotion, string> = {
  neutral: "",
  happy: "joe-emotion-happy",
  curious: "joe-emotion-curious",
  warm: "joe-emotion-warm",
}

export const JoeAvatar = forwardRef<JoeHandle, Props>(function JoeAvatar(
  { className, state = "idle", emotion = "neutral", size = "md" },
  ref
) {
  const avatarRef = useRef<HTMLDivElement | null>(null)

  function clearStateClasses(el: HTMLDivElement) {
    Object.values(stateClassMap).forEach((cls) => el.classList.remove(cls))
  }

  function clearEmotionClasses(el: HTMLDivElement) {
    Object.values(emotionClassMap).forEach((cls) => cls && el.classList.remove(cls))
  }

  function setStateInternal(newState: JoeState) {
    const el = avatarRef.current
    if (!el) return
    clearStateClasses(el)
    el.classList.add(stateClassMap[newState])
  }

  function setEmotionInternal(newEmotion: JoeEmotion) {
    const el = avatarRef.current
    if (!el) return
    clearEmotionClasses(el)
    if (emotionClassMap[newEmotion]) {
      el.classList.add(emotionClassMap[newEmotion])
    }
  }

  function wakePulseInternal() {
    const el = avatarRef.current
    if (!el) return
    el.classList.add("joe-pulse")
    setTimeout(() => el.classList.remove("joe-pulse"), 400)
  }

  useImperativeHandle(ref, () => ({
    setState: setStateInternal,
    setEmotion: setEmotionInternal,
    wakePulse: wakePulseInternal,
  }))

  useEffect(() => {
    setStateInternal(state)
  }, [state])

  useEffect(() => {
    setEmotionInternal(emotion)
  }, [emotion])

  return (
    <div className={["joe-container", sizeMap[size], className].filter(Boolean).join(" ")}>
      <div className="joe-avatar joe-idle" ref={avatarRef}>
        {/* Outer glow */}
        <div className="joe-glow" />
        
        {/* Orbiting particle (listening) */}
        <div className="joe-particle" />
        
        {/* Main ring */}
        <div className="joe-ring" />
        
        {/* Middle ring */}
        <div className="joe-ring-mid" />
        
        {/* Inner core */}
        <div className="joe-core" />
        
        {/* Waveform bars (speaking) */}
        <div className="joe-waveform">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
})
