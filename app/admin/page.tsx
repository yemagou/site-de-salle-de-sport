import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Calendar, CreditCard, MessageSquare, TrendingUp, Activity } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const stats = [
    { title: "Membres Actifs", value: "1,234", change: "+12%", icon: Users, href: "/admin/members" },
    { title: "Réservations", value: "456", change: "+8%", icon: Calendar, href: "/admin/bookings" },
    { title: "Revenus Mensuels", value: "45,678 XAF", change: "+23%", icon: CreditCard, href: "/admin/payments" },
    { title: "Posts Forum", value: "89", change: "+5%", icon: MessageSquare, href: "/admin/moderation" },
  ]

  const recentActivity = [
    { user: "Marie Dubois", action: "Nouvelle inscription - Plan Premium", time: "Il y a 5 min" },
    { user: "Jean Martin", action: "Réservation - Yoga Matinal", time: "Il y a 12 min" },
    { user: "Sophie Laurent", action: "Paiement reçu - 15,000 XAF", time: "Il y a 23 min" },
    { user: "Pierre Kamga", action: "Nouveau post forum", time: "Il y a 1h" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Tableau de Bord Admin</h1>
          <p className="text-muted-foreground mt-1">Gérez votre plateforme fitness</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Link key={stat.title} href={stat.href}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <Icon className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-green-600 mt-1">
                      <TrendingUp className="inline h-3 w-3 mr-1" />
                      {stat.change} ce mois
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Actions Rapides</CardTitle>
              <CardDescription>Accès rapide aux fonctions principales</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link
                href="/admin/classes/new"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <Calendar className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Créer un Cours</p>
                  <p className="text-sm text-muted-foreground">Ajouter un nouveau cours au planning</p>
                </div>
              </Link>
              <Link
                href="/admin/members"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Gérer les Membres</p>
                  <p className="text-sm text-muted-foreground">Voir et modifier les profils membres</p>
                </div>
              </Link>
              <Link
                href="/admin/blog/new"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent transition-colors"
              >
                <Activity className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Publier un Article</p>
                  <p className="text-sm text-muted-foreground">Créer un nouvel article de blog</p>
                </div>
              </Link>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Activité Récente</CardTitle>
              <CardDescription>Dernières actions sur la plateforme</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{activity.user}</p>
                      <p className="text-sm text-muted-foreground">{activity.action}</p>
                      <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
