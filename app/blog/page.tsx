import { Navigation } from "@/components/navigation"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock } from "lucide-react"
import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Blog Fitness & Nutrition - FitPro | Conseils d'Experts",
  description:
    "Découvrez nos articles sur le fitness, la nutrition et le bien-être. Conseils d'experts, programmes d'entraînement et recettes healthy.",
  keywords: "fitness, musculation, nutrition, santé, bien-être, entraînement, sport",
  openGraph: {
    title: "Blog Fitness & Nutrition - FitPro",
    description: "Conseils d'experts en fitness et nutrition pour atteindre vos objectifs",
    type: "website",
  },
}

const blogPosts = [
  {
    id: "guide-debutant-musculation",
    title: "Guide Complet du Débutant en Musculation",
    excerpt:
      "Tout ce que vous devez savoir pour commencer la musculation : exercices de base, fréquence d'entraînement, nutrition et récupération.",
    image: "/blog-beginner-guide.jpg",
    category: "Musculation",
    author: {
      name: "Coach Thomas",
      avatar: "/coach-thomas.jpg",
    },
    readTime: "8 min",
    date: "15 Jan 2025",
    featured: true,
  },
  {
    id: "nutrition-prise-masse",
    title: "Nutrition pour la Prise de Masse Musculaire",
    excerpt:
      "Les principes nutritionnels essentiels pour optimiser votre prise de masse : macros, timing et suppléments.",
    image: "/blog-nutrition-mass.jpg",
    category: "Nutrition",
    author: {
      name: "Dr. Sophie Martin",
      avatar: "/dr-sophie.jpg",
    },
    readTime: "6 min",
    date: "12 Jan 2025",
  },
  {
    id: "hiit-vs-cardio-classique",
    title: "HIIT vs Cardio Classique : Lequel Choisir ?",
    excerpt:
      "Comparaison détaillée entre le HIIT et le cardio traditionnel pour vous aider à choisir selon vos objectifs.",
    image: "/blog-hiit-cardio.jpg",
    category: "Cardio",
    author: {
      name: "Coach Marie",
      avatar: "/coach-marie.jpg",
    },
    readTime: "5 min",
    date: "10 Jan 2025",
  },
  {
    id: "recuperation-musculaire",
    title: "L'Importance de la Récupération Musculaire",
    excerpt: "Découvrez pourquoi la récupération est aussi importante que l'entraînement et comment l'optimiser.",
    image: "/blog-recovery.jpg",
    category: "Bien-être",
    author: {
      name: "Coach Thomas",
      avatar: "/coach-thomas.jpg",
    },
    readTime: "7 min",
    date: "8 Jan 2025",
  },
  {
    id: "yoga-flexibilite",
    title: "Yoga pour Améliorer sa Flexibilité",
    excerpt: "Les meilleures postures de yoga pour gagner en souplesse et prévenir les blessures.",
    image: "/blog-yoga-flexibility.jpg",
    category: "Yoga",
    author: {
      name: "Coach Sophie",
      avatar: "/coach-sophie-yoga.jpg",
    },
    readTime: "6 min",
    date: "5 Jan 2025",
  },
  {
    id: "motivation-objectifs",
    title: "Comment Rester Motivé et Atteindre ses Objectifs",
    excerpt: "Stratégies psychologiques et pratiques pour maintenir votre motivation sur le long terme.",
    image: "/blog-motivation.jpg",
    category: "Motivation",
    author: {
      name: "Coach Marie",
      avatar: "/coach-marie.jpg",
    },
    readTime: "5 min",
    date: "3 Jan 2025",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-4">Blog Fitness & Nutrition</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Conseils d'experts, guides pratiques et astuces pour optimiser vos entraînements et votre nutrition
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {blogPosts
            .filter((post) => post.featured)
            .map((post) => (
              <Card key={post.id} className="lg:col-span-2 overflow-hidden hover:border-primary/50 transition-colors">
                <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-80 object-cover" />
                <CardHeader>
                  <div className="flex items-center gap-2 mb-3">
                    <Badge>{post.category}</Badge>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                  <CardTitle className="text-2xl mb-3">
                    <Link href={`/blog/${post.id}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback>
                        {post.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">{post.author.name}</p>
                      <p className="text-xs text-muted-foreground">Expert Fitness</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts
            .filter((post) => !post.featured)
            .map((post) => (
              <Card key={post.id} className="overflow-hidden hover:border-primary/50 transition-colors">
                <img src={post.image || "/placeholder.svg"} alt={post.title} className="w-full h-48 object-cover" />
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg mb-2">
                    <Link href={`/blog/${post.id}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{post.excerpt}</p>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-xs">
                        {post.author.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-xs font-medium">{post.author.name}</p>
                      <p className="text-xs text-muted-foreground">{post.date}</p>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
        </div>
      </div>
    </div>
  )
}
