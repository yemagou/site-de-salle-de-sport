import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageSquare, AlertTriangle, CheckCircle, XCircle, Flag } from "lucide-react"
import Link from "next/link"

export default function ModerationDashboard() {
  const reportedPosts = [
    {
      id: 1,
      author: "User123",
      content: "Ce message contient du contenu potentiellement inapproprié...",
      category: "Forum",
      reason: "Langage inapproprié",
      reports: 3,
      date: "Il y a 2h",
      status: "pending",
    },
    {
      id: 2,
      author: "FitnessGuru",
      content: "Promotion de produits non autorisés...",
      category: "Chat",
      reason: "Spam/Publicité",
      reports: 5,
      date: "Il y a 4h",
      status: "pending",
    },
  ]

  const recentActions = [
    {
      id: 1,
      moderator: "Admin",
      action: "Post supprimé",
      target: "Message de User456",
      reason: "Violation des règles",
      date: "Il y a 1h",
    },
    {
      id: 2,
      moderator: "Admin",
      action: "Utilisateur averti",
      target: "SportFan99",
      reason: "Langage inapproprié",
      date: "Il y a 3h",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div>
            <Link href="/admin" className="text-sm text-muted-foreground hover:text-foreground mb-2 inline-block">
              ← Retour au tableau de bord
            </Link>
            <h1 className="text-3xl font-bold">Modération du Contenu</h1>
            <p className="text-muted-foreground mt-1">Gérez les signalements et modérez le contenu</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid gap-6 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">En Attente</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">8</div>
              <p className="text-xs text-muted-foreground mt-1">Signalements à traiter</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Approuvés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">45</div>
              <p className="text-xs text-muted-foreground mt-1">Ce mois</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Supprimés</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">12</div>
              <p className="text-xs text-muted-foreground mt-1">Ce mois</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Utilisateurs Bannis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground mt-1">Total</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="reports" className="space-y-6">
          <TabsList>
            <TabsTrigger value="reports">Signalements</TabsTrigger>
            <TabsTrigger value="actions">Actions Récentes</TabsTrigger>
          </TabsList>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Contenu Signalé</CardTitle>
                <CardDescription>Messages et posts nécessitant une modération</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reportedPosts.map((post) => (
                    <div key={post.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Flag className="h-4 w-4 text-orange-600" />
                          <Badge variant="outline">{post.category}</Badge>
                          <Badge variant="destructive">{post.reports} signalements</Badge>
                        </div>
                        <span className="text-sm text-muted-foreground">{post.date}</span>
                      </div>

                      <div className="mb-3">
                        <p className="text-sm font-medium mb-1">Auteur: {post.author}</p>
                        <p className="text-sm text-muted-foreground bg-accent p-3 rounded">{post.content}</p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-orange-600" />
                          <span className="text-sm">Raison: {post.reason}</span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Approuver
                          </Button>
                          <Button size="sm" variant="destructive">
                            <XCircle className="h-4 w-4 mr-1" />
                            Supprimer
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="actions">
            <Card>
              <CardHeader>
                <CardTitle>Historique des Actions</CardTitle>
                <CardDescription>Actions de modération récentes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActions.map((action) => (
                    <div key={action.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <MessageSquare className="h-5 w-5 text-muted-foreground mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium">{action.moderator}</span>
                          <Badge variant="outline">{action.action}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">Cible: {action.target}</p>
                        <p className="text-sm text-muted-foreground">Raison: {action.reason}</p>
                        <p className="text-xs text-muted-foreground mt-1">{action.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
