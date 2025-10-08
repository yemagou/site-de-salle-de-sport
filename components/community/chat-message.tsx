"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

interface ChatMessageProps {
  message: {
    id: string
    author: {
      name: string
      avatar?: string
    }
    content: string
    timestamp: string
    isCurrentUser?: boolean
  }
}

export function ChatMessage({ message }: ChatMessageProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className={`flex gap-3 ${message.isCurrentUser ? "flex-row-reverse" : ""}`}>
      <Avatar className="h-8 w-8">
        <AvatarImage src={message.author.avatar || "/placeholder.svg"} />
        <AvatarFallback className="text-xs">{getInitials(message.author.name)}</AvatarFallback>
      </Avatar>
      <div className={`flex-1 ${message.isCurrentUser ? "items-end" : "items-start"} flex flex-col`}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium">{message.author.name}</span>
          <span className="text-xs text-muted-foreground">{message.timestamp}</span>
        </div>
        <div
          className={`rounded-lg px-4 py-2 max-w-[80%] ${
            message.isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted"
          }`}
        >
          <p className="text-sm">{message.content}</p>
        </div>
      </div>
    </div>
  )
}
