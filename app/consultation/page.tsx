"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Video, Clock, CheckCircle2 } from "lucide-react"
import { useState } from "react"

const nutritionists = [
  {
    id: "1",
    name: "Dr. Sophie Martin",
    title: "Nutritionniste Diplômée",
    specialties: ["Perte de poids", "Prise de masse", "Nutrition sportive"],
    avatar: "/dr-sophie.jpg",
    rating: 4.9,
    consultations: 250,
    available: true,
  },
  {
    id: "2",
    name: "Dr. Marc Dubois",
    title: "Diététicien Sportif",
    specialties: ["Performance", "Végétarien/Vegan", "Compléments"],
    avatar: "/dr-marc.jpg",
    rating: 4.8,
    consultations: 180,
    available: true,
  },
  {
    id: "3",
    name: "Dr. Claire Bernard",
    title: "Nutritionniste Santé",
    specialties: ["Santé digestive", "Allergies", "Équilibre hormonal"],
    avatar: "/dr-claire.jpg",
    rating: 4.9,
    consultations: 320,
    available: false,
  },
]

const upcomingConsultations = [
  {
    id: "1",
    nutritionist: "Dr. Sophie Martin",
    date: "Lundi 20 Jan",
    time: "14:00",
    type: "Suivi mensuel",
  },
]

export default function ConsultationPage() {
  const [selectedNutritionist, setSelectedNutritionist] = useState<string | null>(null)

  const handleBookConsultation = (nutritionistId: string) => {
    setSelectedNutritionist(nutritionistId)
    // TODO: Open booking modal or redirect to booking page
    console.log("[v0] Booking consultation with:", nutritionistId)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Consultations Nutrition</h1>
          <p className="text-muted-foreground">Bénéficiez de conseils personnalisés de nos experts en nutrition</p>
        </div>

        {upcomingConsultations.length > 0 && (
          <Card className="mb-8 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-primary" />
                Prochaines Consultations
              </CardTitle>
            </CardHeader>
            <CardContent>
              {upcomingConsultations.map((consultation) => (
                <div key={consultation.id} className="flex items-center justify-between p-4 bg-background rounded-lg">
                  <div>
                    <p className="font-semibold">{consultation.nutritionist}</p>
                    <p className="text-sm text-muted-foreground">
                      {consultation.date} à {consultation.time} • {consultation.type}
                    </p>
                  </div>
                  <Button size="sm">
                    <Video className="h-4 w-4 mr-2" />
                    Rejoindre
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Nos Nutritionnistes</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nutritionists.map((nutritionist) => (
              <Card key={nutritionist.id}>
                <CardHeader>
                  <div className="flex items-start gap-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={nutritionist.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {nutritionist.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-1">{nutritionist.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{nutritionist.title}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-semibold">{nutritionist.rating}</span>
                          <span className="text-yellow-500">★</span>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          ({nutritionist.consultations} consultations)
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Spécialités :</p>
                    <div className="flex flex-wrap gap-2">
                      {nutritionist.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button
                    className="w-full"
                    onClick={() => handleBookConsultation(nutritionist.id)}
                    disabled={!nutritionist.available}
                  >
                    {nutritionist.available ? "Réserver une consultation" : "Non disponible"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Comment ça marche ?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex gap-4">
                <div className="rounded-full bg-primary/10 p-3 h-fit">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">1. Réservez</h3>
                  <p className="text-sm text-muted-foreground">
                    Choisissez votre nutritionniste et un créneau qui vous convient
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="rounded-full bg-primary/10 p-3 h-fit">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">2. Consultez</h3>
                  <p className="text-sm text-muted-foreground">Consultation en visio sécurisée de 30 à 60 minutes</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="rounded-full bg-primary/10 p-3 h-fit">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-2">3. Suivez</h3>
                  <p className="text-sm text-muted-foreground">Recevez votre plan personnalisé et un suivi régulier</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="mt-8 bg-muted/30">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <Clock className="h-6 w-6 text-primary shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-2">Inclus dans votre abonnement</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Plan Basic : 1 consultation offerte à l'inscription</li>
                  <li>• Plan Premium : 1 consultation par mois incluse</li>
                  <li>• Plan Elite : Consultations illimitées</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
