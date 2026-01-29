"use client"

import { useEffect, useRef, useImperativeHandle, forwardRef } from "react"
import "./aura-avatar.css"

export type AuraState = "idle" | "listening" | "thinking" | "speaking"
export type AuraEmotion = "neutral" | "happy" | "curious" | "warm"

export type AuraHandle = {
  setState: (state: AuraState) => void
  setEmotion: (emotion: AuraEmotion) => void
  wakePulse: () => void
}

type Props = {
  className?: string
  state?: AuraState
  emotion?: AuraEmotion
  size?: "sm" | "md" | "lg"
}

const stateClassMap: Record<AuraState, string> = {
  idle: "aura-idle",
  listening: "aura-listening",
  thinking: "aura-thinking",
  speaking: "aura-speaking",
}

const sizeMap = {
  sm: "scale-75",
  md: "",
  lg: "scale-125",
}

const emotionClassMap: Record<AuraEmotion, string> = {
  neutral: "",
  happy: "aura-emotion-happy",
  curious: "aura-emotion-curious",
  warm: "aura-emotion-warm",
}

export const AuraAvatar = forwardRef<AuraHandle, Props>(function AuraAvatar(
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

  function setStateInternal(newState: AuraState) {
    const el = avatarRef.current
    if (!el) return
    clearStateClasses(el)
    el.classList.add(stateClassMap[newState])
  }

  function setEmotionInternal(newEmotion: AuraEmotion) {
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
    el.classList.add("aura-pulse")
    setTimeout(() => el.classList.remove("aura-pulse"), 400)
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
    <div className={["aura-container", sizeMap[size], className].filter(Boolean).join(" ")}>
      <div className="aura-avatar aura-idle" ref={avatarRef}>
        {/* Outer glow */}
        <div className="aura-glow" />
        
        {/* Orbiting particle (listening) */}
        <div className="aura-particle" />
        
        {/* Main ring */}
        <div className="aura-ring" />
        
        {/* Middle ring */}
        <div className="aura-ring-mid" />
        
        {/* Inner core */}
        <div className="aura-core" />
        
        {/* Waveform bars (speaking) */}
        <div className="aura-waveform">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
})
