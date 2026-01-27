"use client"

import React, { useState, useEffect } from "react"
import { X, Sparkles, Calendar, ArrowRight } from "lucide-react"

interface ContactCaptureModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: { name: string; email: string }) => void
  calendlyUrl?: string
}

export function ContactCaptureModal({ isOpen, onClose, onSubmit, calendlyUrl = "https://calendly.com/alignment-ai" }: ContactCaptureModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [step, setStep] = useState<"info" | "calendar">("info")
  const [showCalendly, setShowCalendly] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setStep("info")
      setName("")
      setEmail("")
      setShowCalendly(false)
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    
    setIsSubmitting(true)
    // Brief pause for effect
    await new Promise(r => setTimeout(r, 300))
    setIsSubmitting(false)
    setStep("calendar")
    setShowCalendly(true)
    onSubmit({ name: name.trim(), email: email.trim() })
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-300" 
        onClick={onClose} 
      />
      
      {/* Flyout Modal - slides up from bottom on mobile, center on desktop */}
      <div 
        className="relative w-full sm:max-w-md bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-2xl border border-white/10 rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden"
        style={{
          animation: "slideUp 0.3s ease-out forwards",
          boxShadow: "0 -10px 60px rgba(59, 130, 246, 0.15), 0 0 100px rgba(139, 92, 246, 0.1), inset 0 1px 0 rgba(255,255,255,0.1)"
        }}
      >
        {/* Animated gradient border effect */}
        <div className="absolute inset-0 rounded-t-3xl sm:rounded-2xl opacity-50 pointer-events-none">
          <div 
            className="absolute inset-0 rounded-t-3xl sm:rounded-2xl"
            style={{
              background: "linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.3), rgba(139, 92, 246, 0.3), transparent)",
              backgroundSize: "200% 100%",
              animation: "shimmer 2s linear infinite"
            }}
          />
        </div>

        {/* Header with glow */}
        <div className="relative px-6 pt-6 pb-4 border-b border-white/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center">
                {step === "info" ? (
                  <Sparkles className="w-5 h-5 text-blue-400" />
                ) : (
                  <Calendar className="w-5 h-5 text-purple-400" />
                )}
              </div>
              <div>
                <h3 className="text-white font-semibold text-lg">
                  {step === "info" ? "Job's got you" : "Pick a time"}
                </h3>
                <p className="text-white/50 text-sm">
                  {step === "info" ? "Quick info for Upton" : "Upton's calendar is open"}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/40 hover:text-white/80 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative p-6">
          {step === "info" ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-3">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-white/10 transition-all text-base"
                    autoFocus
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 focus:bg-white/10 transition-all text-base"
                  />
                </div>
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting || !name.trim() || !email.trim()}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed rounded-xl text-white font-medium transition-all flex items-center justify-center gap-2 group"
                style={{ boxShadow: "0 4px 20px rgba(59, 130, 246, 0.3)" }}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Connecting...
                  </span>
                ) : (
                  <>
                    Continue to Schedule
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>
              
              <p className="text-center text-white/30 text-xs">
                Upton typically responds within 24 hours
              </p>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Success message */}
              <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-green-300 text-sm">
                  Got it, <span className="font-medium">{name}</span>! I'll let Upton know.
                </p>
              </div>
              
              {/* Calendly embed placeholder - replace with actual Calendly */}
              {showCalendly && (
                <div 
                  className="rounded-xl overflow-hidden border border-white/10 bg-white"
                  style={{ height: "400px" }}
                >
                  <iframe
                    src={`${calendlyUrl}?hide_gdpr_banner=1&background_color=0f172a&text_color=ffffff&primary_color=3b82f6`}
                    width="100%"
                    height="100%"
                    frameBorder="0"
                    title="Schedule with Upton"
                  />
                </div>
              )}
              
              <button
                onClick={onClose}
                className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-white/70 text-sm transition-all"
              >
                I'll schedule later
              </button>
            </div>
          )}
        </div>

        {/* Powered by badge */}
        <div className="px-6 pb-4 flex justify-center">
          <div className="flex items-center gap-1.5 text-white/20 text-xs">
            <Sparkles className="w-3 h-3" />
            <span>Powered by Job</span>
          </div>
        </div>
      </div>

      {/* Keyframe animations */}
      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
    </div>
  )
}
