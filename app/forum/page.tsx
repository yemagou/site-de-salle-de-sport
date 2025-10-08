"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { ForumPost } from "@/components/community/forum-post"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus } from "lucide-react"

const mockPosts = [
  {
    id: "1",
    title: "Conseils pour débuter en musculation ?",
    content:
      "Bonjour à tous ! Je viens de m'inscrire et j'aimerais commencer la musculation. Avez-vous des conseils pour bien débuter ? Merci !",
    author: {
      name: "Jean Dupont",
      badge: "Nouveau",
    },
    category: "Musculation",
    likes: 12,
    replies: 8,
    views: 145,
    createdAt: "Il y a 2h",
  },
  {
    id: "2",
    title: "Meilleur moment pour faire du cardio ?",
    content:
      "Je me demande s'il vaut mieux faire du cardio le matin à jeun ou après une séance de musculation. Qu'en pensez-vous ?",
    author: {
      name: "Marie Martin",
      badge: "Premium",
    },
    category: "Cardio",
    likes: 24,
    replies: 15,
    views: 289,
    createdAt: "Il y a 5h",
  },
  {
    id: "3",
    title: "Recettes healthy post-workout",
    content:
      "Partagez vos meilleures recettes pour récupérer après l'entraînement ! Je cherche des idées riches en protéines.",
    author: {
      name: "Sophie Bernard",
      badge: "Elite",
    },
    category: "Nutrition",
    likes: 45,
    replies: 32,
    views: 512,
    createdAt: "Il y a 1j",
  },
  {
    id: "4",
    title: "Challenge 30 jours - Qui est partant ?",
    content:
      "Je lance un challenge de 30 jours avec des objectifs quotidiens. Qui veut se joindre à moi pour rester motivé ?",
    author: {
      name: "Thomas Leroy",
      badge: "Premium",
    },
    category: "Motivation",
    likes: 67,
    replies: 43,
    views: 734,
    createdAt: "Il y a 2j",
  },
]

export default function ForumPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Forum Communauté</h1>
            <p className="text-muted-foreground">Échangez avec les autres membres</p>
          </div>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Nouvelle discussion
          </Button>
        </div>

        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher dans le forum..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">Tous</TabsTrigger>
            <TabsTrigger value="musculation">Musculation</TabsTrigger>
            <TabsTrigger value="cardio">Cardio</TabsTrigger>
            <TabsTrigger value="nutrition">Nutrition</TabsTrigger>
            <TabsTrigger value="motivation">Motivation</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {mockPosts.map((post) => (
              <ForumPost key={post.id} {...post} />
            ))}
          </TabsContent>

          <TabsContent value="musculation" className="space-y-4">
            {mockPosts
              .filter((post) => post.category === "Musculation")
              .map((post) => (
                <ForumPost key={post.id} {...post} />
              ))}
          </TabsContent>

          <TabsContent value="cardio" className="space-y-4">
            {mockPosts
              .filter((post) => post.category === "Cardio")
              .map((post) => (
                <ForumPost key={post.id} {...post} />
              ))}
          </TabsContent>

          <TabsContent value="nutrition" className="space-y-4">
            {mockPosts
              .filter((post) => post.category === "Nutrition")
              .map((post) => (
                <ForumPost key={post.id} {...post} />
              ))}
          </TabsContent>

          <TabsContent value="motivation" className="space-y-4">
            {mockPosts
              .filter((post) => post.category === "Motivation")
              .map((post) => (
                <ForumPost key={post.id} {...post} />
              ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
