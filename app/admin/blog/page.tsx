import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Edit, Trash2, Eye } from "lucide-react"
import Link from "next/link"

export default function BlogManagement() {
  const articles = [
    {
      id: 1,
      title: "Guide Complet du Débutant en Musculation",
      author: "Admin",
      category: "Musculation",
      status: "published",
      views: 1234,
      date: "5 Jan 2025",
      excerpt: "Tout ce que vous devez savoir pour commencer...",
    },
    {
      id: 2,
      title: "Nutrition pour la Prise de Masse",
      author: "Admin",
      category: "Nutrition",
      status: "published",
      views: 892,
      date: "3 Jan 2025",
      excerpt: "Les principes essentiels de l'alimentation...",
    },
    {
      id: 3,
      title: "HIIT vs Cardio Traditionnel",
      author: "Admin",
      category: "Cardio",
      status: "draft",
      views: 0,
      date: "7 Jan 2025",
      excerpt: "Comparaison détaillée des deux approches...",
    },
  ]

  const news = [
    {
      id: 1,
      title: "Nouveaux Horaires d'Ouverture",
      date: "6 Jan 2025",
      status: "published",
    },
    {
      id: 2,
      title: "Promotion Spéciale Janvier",
      date: "1 Jan 2025",
      status: "published",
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
              <h1 className="text-3xl font-bold">Gestion du Contenu</h1>
              <p className="text-muted-foreground mt-1">Gérez les articles de blog et actualités</p>
            </div>
            <Button>
              <FileText className="h-4 w-4 mr-2" />
              Nouvel Article
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Articles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground mt-1">Publiés</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Brouillons</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground mt-1">En attente</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Vues Totales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12.5K</div>
              <p className="text-xs text-muted-foreground mt-1">Ce mois</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Actualités</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">Publiées</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Blog Articles */}
          <Card>
            <CardHeader>
              <CardTitle>Articles de Blog</CardTitle>
              <CardDescription>Gérez vos articles de blog</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {articles.map((article) => (
                  <div key={article.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{article.title}</h3>
                          <Badge variant={article.status === "published" ? "default" : "secondary"}>
                            {article.status === "published" ? "Publié" : "Brouillon"}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{article.excerpt}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{article.category}</span>
                          <span>{article.date}</span>
                          <span className="flex items-center gap-1">
                            <Eye className="h-3 w-3" />
                            {article.views} vues
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Modifier
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3 mr-1" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* News */}
          <Card>
            <CardHeader>
              <CardTitle>Actualités</CardTitle>
              <CardDescription>Gérez les annonces et actualités</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {news.map((item) => (
                  <div key={item.id} className="p-4 border rounded-lg hover:bg-accent transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                      <Badge>{item.status === "published" ? "Publié" : "Brouillon"}</Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button variant="outline" size="sm">
                        <Edit className="h-3 w-3 mr-1" />
                        Modifier
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-3 w-3 mr-1" />
                        Supprimer
                      </Button>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent">
                  Créer une Actualité
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
