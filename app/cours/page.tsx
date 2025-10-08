import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, TrendingUp } from "lucide-react"
import Link from "next/link"

const courses = [
  {
    id: "yoga",
    title: "Yoga Flow",
    description: "Enchaînements fluides pour améliorer flexibilité et équilibre. Parfait pour débuter ou se détendre.",
    duration: "60 min",
    level: "Débutant",
    intensity: "Faible",
    image: "/yoga-class.png",
  },
  {
    id: "hiit",
    title: "HIIT Intense",
    description: "Entraînement par intervalles à haute intensité pour brûler un maximum de calories en peu de temps.",
    duration: "45 min",
    level: "Avancé",
    intensity: "Élevée",
    image: "/hiit-workout-gym.jpg",
  },
  {
    id: "musculation",
    title: "Musculation",
    description: "Renforcement musculaire complet avec poids et machines. Programme adapté à votre niveau.",
    duration: "60 min",
    level: "Intermédiaire",
    intensity: "Moyenne",
    image: "/weight-training-gym.jpg",
  },
  {
    id: "pilates",
    title: "Pilates",
    description: "Renforcement du centre du corps et amélioration de la posture avec des mouvements contrôlés.",
    duration: "50 min",
    level: "Tous niveaux",
    intensity: "Moyenne",
    image: "/pilates-class.png",
  },
  {
    id: "boxing",
    title: "Cardio Boxing",
    description: "Combinaison de boxe et cardio pour un entraînement complet et défoulant.",
    duration: "45 min",
    level: "Intermédiaire",
    intensity: "Élevée",
    image: "/boxing-workout.jpg",
  },
  {
    id: "spinning",
    title: "Spinning",
    description: "Cours de vélo en salle avec musique motivante. Brûlez des calories tout en vous amusant.",
    duration: "45 min",
    level: "Tous niveaux",
    intensity: "Moyenne",
    image: "/spinning-bike-class.jpg",
  },
]

export default function CoursPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Nos Cours</h1>
          <p className="text-muted-foreground">Découvrez notre large gamme de cours adaptés à tous les niveaux</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Card key={course.id} className="overflow-hidden">
              <img src={course.image || "/placeholder.svg"} alt={course.title} className="w-full h-48 object-cover" />
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle>{course.title}</CardTitle>
                  <Badge variant={course.intensity === "Élevée" ? "default" : "secondary"}>{course.level}</Badge>
                </div>
                <p className="text-sm text-muted-foreground">{course.description}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="h-4 w-4" />
                    <span>{course.intensity}</span>
                  </div>
                </div>
                <Button className="w-full" asChild>
                  <Link href="/planning">Voir le planning</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
