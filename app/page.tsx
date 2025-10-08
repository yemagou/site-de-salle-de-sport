import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Calendar, Users, Trophy, Zap, Heart, Target } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
              Transformez Votre Corps, <span className="text-primary">Transformez Votre Vie</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground text-pretty">
              Rejoignez notre communauté fitness et atteignez vos objectifs avec des cours en ligne, un suivi
              personnalisé et une équipe de coachs professionnels.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" asChild className="text-base">
                <Link href="/auth/register">Commencer Gratuitement</Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-base bg-transparent">
                <Link href="/planning">Voir le Planning</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pourquoi Choisir FitPro ?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Une plateforme complète pour votre parcours fitness
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Réservation Facile</h3>
                <p className="text-muted-foreground">
                  Réservez vos cours en 3 clics. Planning en temps réel et notifications automatiques.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Communauté Active</h3>
                <p className="text-muted-foreground">
                  Rejoignez une communauté motivée. Forum, chat en direct et événements exclusifs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Coachs Certifiés</h3>
                <p className="text-muted-foreground">
                  Entraînez-vous avec des professionnels certifiés et bénéficiez d'un suivi personnalisé.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Cours Variés</h3>
                <p className="text-muted-foreground">
                  Yoga, HIIT, musculation, cardio... Plus de 50 cours différents chaque semaine.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Suivi Nutrition</h3>
                <p className="text-muted-foreground">
                  Consultations nutritionnelles en visio et plans alimentaires personnalisés.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Objectifs Personnalisés</h3>
                <p className="text-muted-foreground">
                  Définissez vos objectifs et suivez votre progression avec des statistiques détaillées.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-primary/80 border-0 text-primary-foreground">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Prêt à Commencer Votre Transformation ?</h2>
              <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
                Inscrivez-vous maintenant et profitez de 7 jours d'essai gratuit. Aucune carte bancaire requise.
              </p>
              <Button size="lg" variant="secondary" asChild className="text-base">
                <Link href="/auth/register">Essai Gratuit 7 Jours</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">FitPro</h3>
              <p className="text-sm text-muted-foreground">
                Votre partenaire fitness pour une vie plus saine et plus active.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liens Rapides</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/cours" className="text-muted-foreground hover:text-primary">
                    Cours
                  </Link>
                </li>
                <li>
                  <Link href="/planning" className="text-muted-foreground hover:text-primary">
                    Planning
                  </Link>
                </li>
                <li>
                  <Link href="/tarifs" className="text-muted-foreground hover:text-primary">
                    Tarifs
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/contact" className="text-muted-foreground hover:text-primary">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-muted-foreground hover:text-primary">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-muted-foreground hover:text-primary">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Légal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/mentions-legales" className="text-muted-foreground hover:text-primary">
                    Mentions Légales
                  </Link>
                </li>
                <li>
                  <Link href="/confidentialite" className="text-muted-foreground hover:text-primary">
                    Confidentialité
                  </Link>
                </li>
                <li>
                  <Link href="/cgv" className="text-muted-foreground hover:text-primary">
                    CGV
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2025 FitPro. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
