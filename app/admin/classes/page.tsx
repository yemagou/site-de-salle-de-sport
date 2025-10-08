import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, Users, Edit, Trash2 } from "lucide-react"
import Link from "next/link"

export default function ClassesManagement() {
  const classes = [
    {
      id: 1,
      name: "Yoga Matinal",
      instructor: "Sarah Johnson",
      category: "Yoga",
      level: "Débutant",
      duration: "60 min",
      capacity: 15,
      schedule: "Lun, Mer, Ven - 07:00",
      status: "active",
    },
    {
      id: 2,
      name: "HIIT Intense",
      instructor: "Mike Chen",
      category: "Cardio",
      level: "Avancé",
      duration: "45 min",
      capacity: 20,
      schedule: "Mar, Jeu - 18:00",
      status: "active",
    },
    {
      id: 3,
      name: "Pilates Doux",
      instructor: "Emma Wilson",
      category: "Pilates",
      level: "Intermédiaire",
      duration: "60 min",
      capacity: 12,
      schedule: "Lun, Mer - 10:00",
      status: "active",
    },
    {
      id: 4,
      name: "Musculation",
      instructor: "David Brown",
      category: "Force",
      level: "Tous niveaux",
      duration: "90 min",
      capacity: 10,
      schedule: "Lun, Mer, Ven - 19:00",
      status: "inactive",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground mb-2 inline-block">
                ← Retour au tableau de bord
              </Link>
              <h1 className="text-3xl font-bold">Gestion des Cours</h1>
              <p className="text-muted-foreground mt-1">Créez et gérez les cours disponibles</p>
            </div>
            <Button>
              <Calendar className="h-4 w-4 mr-2" />
              Créer un Cours
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Cours</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground mt-1">Cours actifs</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Instructeurs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">Instructeurs actifs</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Catégories</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6</div>
              <p className="text-xs text-muted-foreground mt-1">Types de cours</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Taux Moyen</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground mt-1">Remplissage</p>
            </CardContent>
          </Card>
        </div>

        {/* Classes List */}
        <Card>
          <CardHeader>
            <CardTitle>Tous les Cours</CardTitle>
            <CardDescription>Liste complète des cours disponibles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {classes.map((classItem) => (
                <div key={classItem.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">{classItem.name}</h3>
                        <Badge variant={classItem.status === "active" ? "default" : "secondary"}>
                          {classItem.status === "active" ? "Actif" : "Inactif"}
                        </Badge>
                        <Badge variant="outline">{classItem.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Instructeur: {classItem.instructor}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="icon">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{classItem.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{classItem.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{classItem.capacity} places max</span>
                    </div>
                    <div>
                      <Badge variant="secondary">{classItem.level}</Badge>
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
