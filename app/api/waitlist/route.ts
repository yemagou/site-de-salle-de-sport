import { type NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"

// Ajouter à la liste d'attente
export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const { classId, date } = await request.json()

    if (!classId || !date) {
      return NextResponse.json({ error: "ID du cours et date requis" }, { status: 400 })
    }

    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'INSERT INTO waitlist (user_id, class_id, date, status) VALUES ($1, $2, $3, $4) RETURNING *',
    //   [user.userId, classId, date, 'waiting']
    // )

    // Simulation
    const waitlistEntry = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.userId,
      classId,
      date,
      status: "waiting",
      position: 3,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        message: "Ajouté à la liste d'attente",
        waitlist: waitlistEntry,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Waitlist error:", error)
    return NextResponse.json({ error: "Erreur lors de l'ajout à la liste d'attente" }, { status: 500 })
  }
})

// Récupérer la liste d'attente de l'utilisateur
export const GET = requireAuth(async (request: NextRequest, user) => {
  try {
    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'SELECT w.*, c.name as class_name FROM waitlist w JOIN classes c ON w.class_id = c.id WHERE w.user_id = $1 AND w.status = $2',
    //   [user.userId, 'waiting']
    // )

    // Simulation
    const waitlist = [
      {
        id: "1",
        classId: "yoga-1",
        className: "Yoga Matinal",
        date: "2025-01-15",
        time: "07:00",
        position: 2,
        status: "waiting",
      },
    ]

    return NextResponse.json({ waitlist }, { status: 200 })
  } catch (error) {
    console.error("[v0] Waitlist fetch error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération de la liste d'attente" }, { status: 500 })
  }
})
