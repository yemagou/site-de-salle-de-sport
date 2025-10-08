import { type NextRequest, NextResponse } from "next/server"
import { verify } from "jsonwebtoken"

export async function GET(request: NextRequest) {
  try {
    // Vérifier l'authentification admin
    const token = request.cookies.get("auth-token")?.value

    if (!token) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 })
    }

    const decoded = verify(token, process.env.NEXTAUTH_SECRET || "your-secret-key") as any

    if (decoded.role !== "admin") {
      return NextResponse.json({ error: "Accès non autorisé" }, { status: 403 })
    }

    // Récupérer les statistiques
    // TODO: Implémenter avec votre base de données
    // const stats = await db.query(`
    //   SELECT
    //     (SELECT COUNT(*) FROM users WHERE role = 'member') as total_members,
    //     (SELECT COUNT(*) FROM bookings WHERE status = 'confirmed') as total_bookings,
    //     (SELECT SUM(amount) FROM payments WHERE status = 'completed') as total_revenue,
    //     (SELECT COUNT(*) FROM classes) as total_classes
    // `)

    // Simulation
    const stats = {
      totalMembers: 1247,
      activeMembers: 892,
      totalBookings: 3456,
      totalRevenue: 45678900, // XAF
      totalClasses: 24,
      newMembersThisMonth: 87,
      bookingsThisWeek: 234,
      revenueThisMonth: 8900000,
    }

    return NextResponse.json({ stats }, { status: 200 })
  } catch (error) {
    console.error("[v0] Stats fetch error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des statistiques" }, { status: 500 })
  }
}
