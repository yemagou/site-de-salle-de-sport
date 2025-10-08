import { type NextRequest, NextResponse } from "next/server"
import { sign } from "jsonwebtoken"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validation
    if (!email || !password) {
      return NextResponse.json({ error: "Email et mot de passe requis" }, { status: 400 })
    }

    // Récupérer l'utilisateur
    // TODO: Implémenter avec votre base de données
    // const result = await db.query('SELECT * FROM users WHERE email = $1', [email])
    // if (result.rows.length === 0) {
    //   return NextResponse.json({ error: 'Email ou mot de passe incorrect' }, { status: 401 })
    // }
    // const user = result.rows[0]

    // Simulation pour le développement
    const user = {
      id: "1",
      email: email,
      password: "$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYqNdZw.1Pu", // "password123"
      firstName: "John",
      lastName: "Doe",
      role: "member",
      subscription: "premium",
    }

    // Vérifier le mot de passe
    // const isValid = await compare(password, user.password)
    // if (!isValid) {
    //   return NextResponse.json({ error: 'Email ou mot de passe incorrect' }, { status: 401 })
    // }

    // Créer un token JWT
    const token = sign(
      { userId: user.id, email: user.email, role: user.role },
      process.env.NEXTAUTH_SECRET || "your-secret-key",
      { expiresIn: "7d" },
    )

    const response = NextResponse.json(
      {
        message: "Connexion réussie",
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          subscription: user.subscription,
        },
      },
      { status: 200 },
    )

    // Définir le cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 jours
    })

    return response
  } catch (error) {
    console.error("[v0] Login error:", error)
    return NextResponse.json({ error: "Erreur lors de la connexion" }, { status: 500 })
  }
}
