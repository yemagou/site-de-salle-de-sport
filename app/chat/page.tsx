"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ChatMessage } from "@/components/community/chat-message"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, Users } from "lucide-react"

const mockMessages = [
  {
    id: "1",
    author: { name: "Coach Marie", avatar: "/coach-marie.jpg" },
    content: "Bonjour à tous ! N'oubliez pas le cours de HIIT à 18h aujourd'hui 💪",
    timestamp: "10:30",
    isCurrentUser: false,
  },
  {
    id: "2",
    author: { name: "Thomas", avatar: "/user-thomas.jpg" },
    content: "Super ! J'ai hâte d'y être",
    timestamp: "10:32",
    isCurrentUser: false,
  },
  {
    id: "3",
    author: { name: "Vous", avatar: "/user-you.jpg" },
    content: "Je serai là aussi ! Quel est le niveau requis ?",
    timestamp: "10:35",
    isCurrentUser: true,
  },
  {
    id: "4",
    author: { name: "Coach Marie", avatar: "/coach-marie.jpg" },
    content: "C'est un cours tous niveaux, mais assez intense. Venez avec de l'eau et une serviette !",
    timestamp: "10:37",
    isCurrentUser: false,
  },
]

const mockOnlineUsers = [
  { name: "Coach Marie", status: "En ligne", avatar: "/coach-marie.jpg" },
  { name: "Thomas", status: "En ligne", avatar: "/user-thomas.jpg" },
  { name: "Sophie", status: "En ligne", avatar: "/user-sophie.jpg" },
  { name: "Jean", status: "Absent", avatar: "/user-jean.jpg" },
]

export default function ChatPage() {
  const [message, setMessage] = useState("")

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!message.trim()) return

    // TODO: Implement real-time chat with Socket.IO or Pusher
    console.log("[v0] Sending message:", message)
    setMessage("")
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Chat Communauté</h1>
          <p className="text-muted-foreground">Discutez en temps réel avec les membres et coachs</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="border-b">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Chat Général
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                {mockMessages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
              </CardContent>
              <div className="border-t p-4">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                  <Input
                    placeholder="Écrivez votre message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                  <Button type="submit" size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </div>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Membres en ligne</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockOnlineUsers.map((user, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background ${
                          user.status === "En ligne" ? "bg-green-500" : "bg-gray-400"
                        }`}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.status}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
