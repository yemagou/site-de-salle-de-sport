import { type NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"

// Récupérer les messages
export const GET = requireAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url)
    const channelId = searchParams.get("channelId") || "general"
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'SELECT m.*, u.first_name, u.last_name, u.avatar FROM messages m JOIN users u ON m.user_id = u.id WHERE m.channel_id = $1 ORDER BY m.created_at DESC LIMIT $2',
    //   [channelId, limit]
    // )

    // Simulation
    const messages = [
      {
        id: "1",
        userId: "1",
        userName: "Sophie Martin",
        avatar: null,
        content: "Bonjour à tous ! Quelqu'un pour une session HIIT demain matin ?",
        channelId: "general",
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "2",
        userId: "2",
        userName: "Marc Dubois",
        avatar: null,
        content: "Moi je suis partant ! À quelle heure ?",
        channelId: "general",
        createdAt: new Date(Date.now() - 1800000).toISOString(),
      },
    ]

    return NextResponse.json({ messages }, { status: 200 })
  } catch (error) {
    console.error("[v0] Messages fetch error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des messages" }, { status: 500 })
  }
})

// Envoyer un message
export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const { content, channelId } = await request.json()

    if (!content || !channelId) {
      return NextResponse.json({ error: "Contenu et canal requis" }, { status: 400 })
    }

    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'INSERT INTO messages (user_id, channel_id, content) VALUES ($1, $2, $3) RETURNING *',
    //   [user.userId, channelId, content]
    // )

    // TODO: Envoyer via WebSocket pour temps réel
    // io.to(channelId).emit('new-message', message)

    // Simulation
    const message = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.userId,
      userName: "Vous",
      content,
      channelId,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json({ message: "Message envoyé", data: message }, { status: 201 })
  } catch (error) {
    console.error("[v0] Message send error:", error)
    return NextResponse.json({ error: "Erreur lors de l'envoi du message" }, { status: 500 })
  }
})
