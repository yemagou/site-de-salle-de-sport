import { type NextRequest, NextResponse } from "next/server"
import { verify } from "jsonwebtoken"

export async function GET(request: NextRequest) {
  try {
    // Récupérer le token
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
    }

    // Vérifier le token
    const decoded = verify(token, process.env.NEXTAUTH_SECRET || "your-secret-key") as any

    // Récupérer le profil utilisateur
    // TODO: Implémenter avec votre base de données
    // const result = await db.query('SELECT * FROM users WHERE id = $1', [decoded.userId])
    // const user = result.rows[0]

    // Simulation
    const user = {
      id: decoded.userId,
      email: decoded.email,
      firstName: "John",
      lastName: "Doe",
      phone: "+237 6 XX XX XX XX",
      role: decoded.role,
      subscription: "premium",
      memberSince: "2024-01-15",
      avatar: null,
    }

    return NextResponse.json({ user }, { status: 200 })
  } catch (error) {
    console.error("[v0] Profile fetch error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération du profil" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
    }

    const decoded = verify(token, process.env.NEXTAUTH_SECRET || "your-secret-key") as any
    const { firstName, lastName, phone } = await request.json()

    // Mettre à jour le profil
    // TODO: Implémenter avec votre base de données
    // await db.query(
    //   'UPDATE users SET first_name = $1, last_name = $2, phone = $3 WHERE id = $4',
    //   [firstName, lastName, phone, decoded.userId]
    // )

    return NextResponse.json({ message: "Profil mis à jour avec succès" }, { status: 200 })
  } catch (error) {
    console.error("[v0] Profile update error:", error)
    return NextResponse.json({ error: "Erreur lors de la mise à jour du profil" }, { status: 500 })
  }
}
