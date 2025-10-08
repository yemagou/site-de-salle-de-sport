"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Lock, Play, FileText, Video } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

const premiumContent = [
  {
    id: "1",
    title: "Programme Complet de Prise de Masse",
    description: "12 semaines de programme détaillé avec exercices, nutrition et suivi",
    type: "Programme",
    duration: "12 semaines",
    locked: false,
    thumbnail: "/premium-mass-program.jpg",
  },
  {
    id: "2",
    title: "Masterclass HIIT Avancé",
    description: "Techniques avancées de HIIT pour maximiser la perte de graisse",
    type: "Vidéo",
    duration: "45 min",
    locked: false,
    thumbnail: "/premium-hiit-masterclass.jpg",
  },
  {
    id: "3",
    title: "Guide Nutrition Personnalisée",
    description: "Calculez vos macros et créez votre plan alimentaire sur mesure",
    type: "Guide",
    duration: "PDF 50 pages",
    locked: false,
    thumbnail: "/premium-nutrition-guide.jpg",
  },
  {
    id: "4",
    title: "Série Yoga Thérapeutique",
    description: "6 séances de yoga pour soulager les douleurs chroniques",
    type: "Série",
    duration: "6 vidéos",
    locked: true,
    thumbnail: "/premium-yoga-therapy.jpg",
  },
  {
    id: "5",
    title: "Programme Sèche Extrême",
    description: "8 semaines pour atteindre votre meilleur physique",
    type: "Programme",
    duration: "8 semaines",
    locked: true,
    thumbnail: "/premium-cutting-program.jpg",
  },
  {
    id: "6",
    title: "Recettes Fitness Gourmet",
    description: "50 recettes healthy et délicieuses avec macros détaillées",
    type: "eBook",
    duration: "PDF 80 pages",
    locked: true,
    thumbnail: "/premium-recipes.jpg",
  },
]

export default function PremiumPage() {
  const [userPlan] = useState("basic") // Mock user plan

  const getIcon = (type: string) => {
    switch (type) {
      case "Vidéo":
        return <Video className="h-5 w-5" />
      case "Programme":
      case "Série":
        return <Play className="h-5 w-5" />
      default:
        return <FileText className="h-5 w-5" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Contenu Premium</h1>
          <p className="text-muted-foreground">Accédez à des programmes exclusifs et du contenu avancé</p>
        </div>

        {userPlan === "basic" && (
          <Card className="mb-8 bg-gradient-to-r from-primary/10 to-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Débloquez tout le contenu premium</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Passez à Premium ou Elite pour accéder à tous les programmes, guides et masterclass
                  </p>
                  <Button asChild>
                    <Link href="/tarifs">Voir les plans</Link>
                  </Button>
                </div>
                <Lock className="h-12 w-12 text-primary/50" />
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumContent.map((content) => (
            <Card
              key={content.id}
              className={`overflow-hidden hover:border-primary/50 transition-colors ${
                content.locked ? "opacity-75" : ""
              }`}
            >
              <div className="relative">
                <img
                  src={content.thumbnail || "/placeholder.svg"}
                  alt={content.title}
                  className="w-full h-48 object-cover"
                />
                {content.locked && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <Lock className="h-12 w-12 text-white" />
                  </div>
                )}
                <Badge className="absolute top-3 left-3">{content.type}</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-lg">{content.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{content.description}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    {getIcon(content.type)}
                    <span>{content.duration}</span>
                  </div>
                  {content.locked ? (
                    <Button size="sm" variant="outline" asChild className="bg-transparent">
                      <Link href="/tarifs">Débloquer</Link>
                    </Button>
                  ) : (
                    <Button size="sm">Accéder</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
