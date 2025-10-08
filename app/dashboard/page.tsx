"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, TrendingUp, Users, Award, CreditCard } from "lucide-react"
import Link from "next/link"
import { createPortalSession } from "@/app/actions/stripe"
import { useState } from "react"

export default function DashboardPage() {
  const [isLoadingPortal, setIsLoadingPortal] = useState(false)

  const handleManageSubscription = async () => {
    setIsLoadingPortal(true)
    try {
      // TODO: Get actual customer ID from user session
      const mockCustomerId = "cus_mock123"
      const portalUrl = await createPortalSession(mockCustomerId)
      window.location.href = portalUrl
    } catch (error) {
      console.error("[v0] Error opening portal:", error)
      alert("Erreur lors de l'ouverture du portail de gestion")
      setIsLoadingPortal(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Tableau de Bord</h1>
          <p className="text-muted-foreground">Bienvenue sur votre espace membre FitPro</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Cours ce mois</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+3 vs mois dernier</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Progression</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">85%</div>
              <p className="text-xs text-muted-foreground">Objectif atteint</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Communauté</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">248</div>
              <p className="text-xs text-muted-foreground">Membres actifs</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Récompenses</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">7</div>
              <p className="text-xs text-muted-foreground">Badges obtenus</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Prochains Cours</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h3 className="font-semibold">HIIT Intense</h3>
                      <p className="text-sm text-muted-foreground">Aujourd'hui à 18:00 • Coach Marie</p>
                    </div>
                    <Button size="sm">Rejoindre</Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Yoga Flow</h3>
                      <p className="text-sm text-muted-foreground">Demain à 10:00 • Coach Sophie</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Détails
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div>
                      <h3 className="font-semibold">Musculation</h3>
                      <p className="text-sm text-muted-foreground">Demain à 19:00 • Coach Thomas</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Détails
                    </Button>
                  </div>
                </div>
                <Button variant="link" className="w-full mt-4" asChild>
                  <Link href="/planning">Voir tout le planning →</Link>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Activité Récente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Calendar className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Cours complété</p>
                      <p className="text-xs text-muted-foreground">HIIT Intense - Il y a 2 heures</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Award className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Nouveau badge débloqué</p>
                      <p className="text-xs text-muted-foreground">Warrior - 10 cours HIIT complétés</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <Users className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Nouveau message</p>
                      <p className="text-xs text-muted-foreground">Coach Marie a répondu à votre question</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <CardTitle>Mon Abonnement</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Plan actuel</p>
                    <p className="text-lg font-semibold">Premium</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Renouvellement</p>
                    <p className="text-lg font-semibold">15 Mars 2025</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Montant</p>
                    <p className="text-lg font-semibold">25,000 XAF / mois</p>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={handleManageSubscription}
                    disabled={isLoadingPortal}
                  >
                    {isLoadingPortal ? "Chargement..." : "Gérer l'abonnement"}
                  </Button>
                  <Button variant="link" className="w-full p-0" asChild>
                    <Link href="/tarifs">Changer de plan →</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Objectifs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Cours par semaine</span>
                      <span className="text-sm text-muted-foreground">3/4</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "75%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Calories brûlées</span>
                      <span className="text-sm text-muted-foreground">1200/1500</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "80%" }} />
                    </div>
                  </div>
                  <Button variant="link" className="w-full p-0">
                    Modifier mes objectifs →
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
