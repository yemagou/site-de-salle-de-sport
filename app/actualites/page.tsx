import { Navigation } from "@/components/navigation"
import { NewsCard } from "@/components/community/news-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

const mockNews = [
  {
    id: "1",
    title: "Nouveaux cours de Yoga disponibles dès lundi !",
    excerpt:
      "Nous sommes ravis d'annoncer l'arrivée de nouveaux cours de Yoga Flow avec Coach Sophie. Inscrivez-vous dès maintenant pour profiter de cette nouvelle offre.",
    image: "/news-yoga.jpg",
    category: "Nouveautés",
    date: "15 Jan 2025",
    featured: true,
  },
  {
    id: "2",
    title: "Challenge Fitness de Février - Inscriptions ouvertes",
    excerpt:
      "Rejoignez notre challenge mensuel et gagnez des prix ! 30 jours d'entraînement intensif avec suivi personnalisé.",
    image: "/news-challenge.jpg",
    category: "Événements",
    date: "14 Jan 2025",
  },
  {
    id: "3",
    title: "Conseils nutrition : Les protéines végétales",
    excerpt:
      "Découvrez comment intégrer les protéines végétales dans votre alimentation pour optimiser vos performances sportives.",
    image: "/news-nutrition.jpg",
    category: "Nutrition",
    date: "12 Jan 2025",
  },
  {
    id: "4",
    title: "Témoignage : Marie a perdu 15kg en 6 mois",
    excerpt: "Découvrez le parcours inspirant de Marie, membre Premium, qui a transformé sa vie grâce à FitPro.",
    image: "/news-testimonial.jpg",
    category: "Témoignages",
    date: "10 Jan 2025",
  },
  {
    id: "5",
    title: "Nouveaux horaires pour les cours du soir",
    excerpt: "À partir du 20 janvier, nous ajoutons des créneaux supplémentaires pour les cours de 19h à 21h.",
    image: "/news-schedule.jpg",
    category: "Annonces",
    date: "8 Jan 2025",
  },
  {
    id: "6",
    title: "Atelier récupération musculaire ce samedi",
    excerpt: "Participez à notre atelier gratuit sur les techniques de récupération et d'étirement avec Coach Thomas.",
    image: "/news-workshop.jpg",
    category: "Événements",
    date: "5 Jan 2025",
  },
]

export default function ActualitesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Actualités</h1>
          <p className="text-muted-foreground">Restez informé des dernières nouvelles de FitPro</p>
        </div>

        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Rechercher une actualité..." className="pl-10" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockNews.map((news) => (
            <NewsCard key={news.id} {...news} />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button variant="outline" className="bg-transparent">
            Charger plus d'actualités
          </Button>
        </div>
      </div>
    </div>
  )
}
