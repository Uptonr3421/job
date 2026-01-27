"use client"

import type { UIMessage } from "ai"
import { Compass } from "lucide-react"
import { cn } from "@/lib/utils"
import { useEffect, useRef } from "react"

interface ChatMessagesProps {
  messages: UIMessage[]
  isLoading?: boolean
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  if (messages.length === 0) {
    return null
  }

  return (
    <div ref={scrollRef} className="flex flex-col gap-4 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
      {messages.map((message) => (
        <div
          key={message.id}
          className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}
        >
          {message.role === "assistant" && (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center">
              <Compass className="w-4 h-4 text-sky-400" />
            </div>
          )}
          <div
            className={cn(
              "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
              message.role === "user"
                ? "bg-white/20 text-white"
                : "bg-white/10 text-white/90 border border-white/10"
            )}
          >
            {message.parts.map((part, index) => {
              if (part.type === "text") {
                return (
                  <span key={index} className="whitespace-pre-wrap">
                    {part.text}
                  </span>
                )
              }
              return null
            })}
          </div>
          {message.role === "user" && (
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xs font-medium text-white">You</span>
            </div>
          )}
        </div>
      ))}
      {isLoading && messages[messages.length - 1]?.role === "user" && (
        <div className="flex gap-3 justify-start">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500/20 flex items-center justify-center">
            <Compass className="w-4 h-4 text-sky-400 animate-pulse" />
          </div>
          <div className="bg-white/10 text-white/90 border border-white/10 rounded-2xl px-4 py-2.5 text-sm">
            <span className="inline-flex gap-1">
              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 bg-white/60 rounded-full animate-bounce" />
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
