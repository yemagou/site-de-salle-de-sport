import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, MapPin } from "lucide-react"
import Link from "next/link"

export default function BookingsManagement() {
  const bookings = [
    {
      id: 1,
      className: "Yoga Matinal",
      instructor: "Sarah Johnson",
      date: "2025-01-10",
      time: "07:00",
      duration: "60 min",
      capacity: 15,
      booked: 12,
      location: "Salle A",
      status: "confirmed",
    },
    {
      id: 2,
      className: "HIIT Intense",
      instructor: "Mike Chen",
      date: "2025-01-10",
      time: "18:00",
      duration: "45 min",
      capacity: 20,
      booked: 20,
      location: "Salle B",
      status: "full",
    },
    {
      id: 3,
      className: "Pilates",
      instructor: "Emma Wilson",
      date: "2025-01-11",
      time: "10:00",
      duration: "60 min",
      capacity: 12,
      booked: 8,
      location: "Salle A",
      status: "confirmed",
    },
    {
      id: 4,
      className: "Musculation",
      instructor: "David Brown",
      date: "2025-01-11",
      time: "19:00",
      duration: "90 min",
      capacity: 10,
      booked: 3,
      location: "Salle C",
      status: "low",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "full":
        return <Badge variant="destructive">Complet</Badge>
      case "low":
        return <Badge variant="secondary">Peu de réservations</Badge>
      default:
        return <Badge>Confirmé</Badge>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground mb-2 inline-block">
                ← Retour au tableau de bord
              </Link>
              <h1 className="text-3xl font-bold">Gestion des Réservations</h1>
              <p className="text-muted-foreground mt-1">Suivez et gérez toutes les réservations</p>
            </div>
            <Button>Voir le Planning</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Réservations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">456</div>
              <p className="text-xs text-muted-foreground mt-1">Ce mois</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Taux de Remplissage</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground mt-1">Moyenne</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Cours Complets</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground mt-1">Cette semaine</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Liste d'Attente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground mt-1">Personnes en attente</p>
            </CardContent>
          </Card>
        </div>

        {/* Bookings List */}
        <Card>
          <CardHeader>
            <CardTitle>Réservations à Venir</CardTitle>
            <CardDescription>Cours programmés avec détails des réservations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{booking.className}</h3>
                        {getStatusBadge(booking.status)}
                      </div>
                      <p className="text-sm text-muted-foreground">Instructeur: {booking.instructor}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      Gérer
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {new Date(booking.date).toLocaleDateString("fr-FR", {
                          weekday: "short",
                          day: "numeric",
                          month: "short",
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {booking.time} ({booking.duration})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>
                        {booking.booked}/{booking.capacity} places
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{booking.location}</span>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className="h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary transition-all"
                        style={{ width: `${(booking.booked / booking.capacity) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
