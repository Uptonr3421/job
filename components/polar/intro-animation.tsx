"use client"

import { useState, useEffect, useMemo } from "react"

interface IntroAnimationProps {
  onComplete: () => void
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<"blizzard" | "calming" | "clear" | "done">("blizzard")

  // Generate snowflakes with depth layers
  const snowflakes = useMemo(() => {
    const flakes = []
    for (let i = 0; i < 300; i++) {
      const layer = Math.floor(Math.random() * 3)
      flakes.push({
        id: i,
        size: layer === 2 ? Math.random() * 18 + 10 : layer === 1 ? Math.random() * 10 + 5 : Math.random() * 6 + 2,
        startX: Math.random() * 100,
        startY: Math.random() * 100,
        delay: Math.random() * 2,
        duration: layer === 2 ? 0.8 + Math.random() * 0.4 : layer === 1 ? 1.2 + Math.random() * 0.5 : 1.8 + Math.random() * 0.8,
        blur: layer === 2 ? 0 : layer === 1 ? 1 : 3,
        layer,
      })
    }
    return flakes
  }, [])

  useEffect(() => {
    const calmTimer = setTimeout(() => setPhase("calming"), 2000)
    const clearTimer = setTimeout(() => setPhase("clear"), 3500)
    const completeTimer = setTimeout(() => {
      setPhase("done")
      onComplete()
    }, 4500)

    return () => {
      clearTimeout(calmTimer)
      clearTimeout(clearTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  if (phase === "done") return null

  const isBlizzard = phase === "blizzard"
  const isCalming = phase === "calming"
  const isClearing = phase === "clear"

  const snowOpacity = isBlizzard ? 1 : isCalming ? 0.6 : 0.2
  const windOpacity = isBlizzard ? 0.8 : isCalming ? 0.3 : 0

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden bg-white transition-opacity duration-1000 ${
        isClearing ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Back layer */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: snowOpacity, zIndex: 1 }}
      >
        {snowflakes.filter(f => f.layer === 0).map((flake) => {
          const speed = isBlizzard ? flake.duration * 0.6 : flake.duration
          return (
            <div
              key={`back-${flake.id}`}
              className="absolute rounded-full bg-white snow-flake"
              style={{
                width: flake.size,
                height: flake.size,
                left: `${flake.startX}%`,
                top: `${flake.startY}%`,
                boxShadow: "0 0 4px 1px rgba(200, 215, 235, 0.7)",
                filter: `blur(${flake.blur}px)`,
                animationName: "snowDrift",
                animationDuration: `${speed}s`,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                animationDelay: `${flake.delay}s`,
              }}
            />
          )
        })}
      </div>

      {/* Text layer */}
      <div className="absolute inset-0 flex items-center justify-center px-6" style={{ zIndex: 5 }}>
        <h1 
          className={`text-xl sm:text-2xl md:text-4xl font-light text-center max-w-2xl leading-relaxed tracking-tight transition-all duration-1000 ${
            isBlizzard ? "text-black/60" : "text-black"
          }`}
          style={{
            textShadow: isBlizzard 
              ? "0 0 60px #fff, 0 0 100px #fff"
              : isCalming
              ? "0 0 30px rgba(255,255,255,0.6)"
              : "none",
          }}
        >
          AI shouldn't feel like getting lost in a snowstorm.
        </h1>
      </div>

      {/* Mid layer */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: snowOpacity, zIndex: 8 }}
      >
        {snowflakes.filter(f => f.layer === 1).map((flake) => {
          const speed = isBlizzard ? flake.duration * 0.6 : flake.duration
          return (
            <div
              key={`mid-${flake.id}`}
              className="absolute rounded-full bg-white"
              style={{
                width: flake.size,
                height: flake.size,
                left: `${flake.startX}%`,
                top: `${flake.startY}%`,
                boxShadow: "0 0 6px 2px rgba(195, 210, 230, 0.8)",
                filter: `blur(${flake.blur}px)`,
                animationName: "snowDrift",
                animationDuration: `${speed}s`,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                animationDelay: `${flake.delay}s`,
              }}
            />
          )
        })}
      </div>

      {/* Front layer - IN FRONT of text */}
      <div 
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: snowOpacity, zIndex: 10 }}
      >
        {snowflakes.filter(f => f.layer === 2).map((flake) => {
          const speed = isBlizzard ? flake.duration * 0.5 : flake.duration
          return (
            <div
              key={`front-${flake.id}`}
              className="absolute rounded-full bg-white"
              style={{
                width: flake.size,
                height: flake.size,
                left: `${flake.startX}%`,
                top: `${flake.startY}%`,
                boxShadow: isBlizzard
                  ? "0 0 10px 4px rgba(190, 205, 225, 0.95), 0 0 20px 6px rgba(175, 190, 215, 0.6)"
                  : "0 0 6px 2px rgba(195, 210, 230, 0.8)",
                animationName: "snowDrift",
                animationDuration: `${speed}s`,
                animationTimingFunction: "linear",
                animationIterationCount: "infinite",
                animationDelay: `${flake.delay}s`,
              }}
            />
          )
        })}
      </div>

      {/* Wind streaks */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={{ zIndex: 15, opacity: windOpacity }}
      >
        {[...Array(5)].map((_, i) => (
          <div
            key={`wind-${i}`}
            className="absolute h-px"
            style={{
              top: `${15 + i * 18}%`,
              left: "-100%",
              width: "150%",
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.9) 20%, rgba(240,245,255,0.95) 50%, rgba(255,255,255,0.9) 80%, transparent 100%)",
              animationName: "windStreak",
              animationDuration: `${0.6 + i * 0.15}s`,
              animationTimingFunction: "ease-in-out",
              animationIterationCount: "infinite",
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes snowDrift {
          0% {
            transform: translate(-30vw, -15vh);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          85% {
            opacity: 1;
          }
          100% {
            transform: translate(120vw, 40vh);
            opacity: 0;
          }
        }
        
        @keyframes windStreak {
          0% {
            transform: translateX(0);
            opacity: 0;
          }
          20% {
            opacity: 1;
          }
          80% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
