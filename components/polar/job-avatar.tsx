"use client"

import { forwardRef, useImperativeHandle, useRef } from "react"

export type JobState = "idle" | "listening" | "thinking" | "speaking"

export type JobAvatarHandle = {
  setState: (state: JobState) => void
  wakePulse: () => void
}

type Props = {
  className?: string
  state?: JobState
}

export const JobAvatar = forwardRef<JobAvatarHandle, Props>(function JobAvatar(
  { className, state = "idle" },
  ref
) {
  const avatarRef = useRef<HTMLDivElement | null>(null)

  const stateClassMap: Record<JobState, string> = {
    idle: "job-idle",
    listening: "job-listening",
    thinking: "job-thinking",
    speaking: "job-speaking",
  }

  function clearStateClasses(el: HTMLDivElement) {
    Object.values(stateClassMap).forEach((cls) => el.classList.remove(cls))
  }

  function setStateInternal(newState: JobState) {
    const el = avatarRef.current
    if (!el) return
    clearStateClasses(el)
    el.classList.add(stateClassMap[newState])
  }

  function wakePulseInternal() {
    const el = avatarRef.current
    if (!el) return
    el.classList.add("job-pulse")
    setTimeout(() => el.classList.remove("job-pulse"), 250)
  }

  useImperativeHandle(ref, () => ({
    setState: setStateInternal,
    wakePulse: wakePulseInternal,
  }))

  return (
    <div className={`job-container ${className || ""}`}>
      <div 
        className={`job-avatar ${stateClassMap[state]}`} 
        ref={avatarRef}
      >
        <div className="job-ring" />
        <div className="job-core" />
        <div className="job-waveform">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  )
})
