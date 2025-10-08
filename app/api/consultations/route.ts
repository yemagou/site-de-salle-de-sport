import { type NextRequest, NextResponse } from "next/server"
import { requireAuth } from "@/lib/auth"

// Réserver une consultation
export const POST = requireAuth(async (request: NextRequest, user) => {
  try {
    const { date, time, type, notes } = await request.json()

    if (!date || !time || !type) {
      return NextResponse.json({ error: "Date, heure et type requis" }, { status: 400 })
    }

    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'INSERT INTO consultations (user_id, date, time, type, notes, status) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    //   [user.userId, date, time, type, notes, 'pending']
    // )

    // TODO: Envoyer email de confirmation
    // await sendEmail({
    //   to: user.email,
    //   subject: 'Confirmation de consultation',
    //   template: 'consultation-confirmation',
    //   data: { date, time, type }
    // })

    // Simulation
    const consultation = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.userId,
      date,
      time,
      type,
      notes,
      status: "pending",
      meetingLink: null,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        message: "Consultation réservée avec succès",
        consultation,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Consultation booking error:", error)
    return NextResponse.json({ error: "Erreur lors de la réservation de la consultation" }, { status: 500 })
  }
})

// Récupérer les consultations de l'utilisateur
export const GET = requireAuth(async (request: NextRequest, user) => {
  try {
    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'SELECT * FROM consultations WHERE user_id = $1 ORDER BY date DESC, time DESC',
    //   [user.userId]
    // )

    // Simulation
    const consultations = [
      {
        id: "1",
        date: "2025-01-20",
        time: "14:00",
        type: "nutrition",
        status: "confirmed",
        nutritionist: "Dr. Marie Kouam",
        meetingLink: "https://meet.jit.si/fitpro-consultation-abc123",
      },
    ]

    return NextResponse.json({ consultations }, { status: 200 })
  } catch (error) {
    console.error("[v0] Consultations fetch error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des consultations" }, { status: 500 })
  }
})
