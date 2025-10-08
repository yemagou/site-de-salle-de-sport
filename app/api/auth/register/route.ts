import { type NextRequest, NextResponse } from "next/server"
import { hash } from "bcryptjs"

export async function POST(request: NextRequest) {
  try {
    const { email, password, firstName, lastName, phone } = await request.json()

    // Validation
    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json({ error: "Tous les champs sont requis" }, { status: 400 })
    }

    // Vérifier si l'email existe déjà
    // TODO: Implémenter avec votre base de données
    // const existingUser = await db.query('SELECT * FROM users WHERE email = $1', [email])
    // if (existingUser.rows.length > 0) {
    //   return NextResponse.json({ error: 'Cet email est déjà utilisé' }, { status: 409 })
    // }

    // Hasher le mot de passe
    const hashedPassword = await hash(password, 12)

    // Créer l'utilisateur
    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'INSERT INTO users (email, password, first_name, last_name, phone, role) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, email, first_name, last_name',
    //   [email, hashedPassword, firstName, lastName, phone, 'member']
    // )

    // Simulation pour le développement
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      firstName,
      lastName,
      phone,
      role: "member",
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json(
      {
        message: "Compte créé avec succès",
        user: newUser,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "Erreur lors de la création du compte" }, { status: 500 })
  }
}
