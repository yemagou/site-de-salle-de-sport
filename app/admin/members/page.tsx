import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, MoreVertical, Mail, Phone, Calendar } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Link from "next/link"

export default function MembersManagement() {
  const members = [
    {
      id: 1,
      name: "Marie Dubois",
      email: "marie.dubois@email.com",
      phone: "+237 6 XX XX XX XX",
      plan: "Premium",
      status: "active",
      joinDate: "15 Jan 2025",
      lastVisit: "Aujourd'hui",
    },
    {
      id: 2,
      name: "Jean Martin",
      email: "jean.martin@email.com",
      phone: "+237 6 XX XX XX XX",
      plan: "Basic",
      status: "active",
      joinDate: "10 Jan 2025",
      lastVisit: "Hier",
    },
    {
      id: 3,
      name: "Sophie Laurent",
      email: "sophie.laurent@email.com",
      phone: "+237 6 XX XX XX XX",
      plan: "Elite",
      status: "active",
      joinDate: "5 Jan 2025",
      lastVisit: "Aujourd'hui",
    },
    {
      id: 4,
      name: "Pierre Kamga",
      email: "pierre.kamga@email.com",
      phone: "+237 6 XX XX XX XX",
      plan: "Premium",
      status: "inactive",
      joinDate: "1 Déc 2024",
      lastVisit: "Il y a 5 jours",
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
              <h1 className="text-3xl font-bold">Gestion des Membres</h1>
              <p className="text-muted-foreground mt-1">Gérez les profils et abonnements</p>
            </div>
            <Button>Ajouter un Membre</Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Rechercher par nom, email..." className="pl-10" />
              </div>
              <Button variant="outline">Filtrer</Button>
              <Button variant="outline">Exporter</Button>
            </div>
          </CardContent>
        </Card>

        {/* Members List */}
        <Card>
          <CardHeader>
            <CardTitle>Tous les Membres ({members.length})</CardTitle>
            <CardDescription>Liste complète des membres inscrits</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{member.name}</h3>
                        <Badge variant={member.status === "active" ? "default" : "secondary"}>
                          {member.status === "active" ? "Actif" : "Inactif"}
                        </Badge>
                        <Badge variant="outline">{member.plan}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {member.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {member.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Inscrit le {member.joinDate}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">Dernière visite: {member.lastVisit}</p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>Voir le profil</DropdownMenuItem>
                      <DropdownMenuItem>Modifier</DropdownMenuItem>
                      <DropdownMenuItem>Gérer l'abonnement</DropdownMenuItem>
                      <DropdownMenuItem>Envoyer un email</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">Suspendre</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
