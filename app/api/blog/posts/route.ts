import { type NextRequest, NextResponse } from "next/server"
import { requireAdmin } from "@/lib/auth"

// Récupérer tous les articles (public)
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const limit = Number.parseInt(searchParams.get("limit") || "10")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    // TODO: Implémenter avec votre base de données
    // let query = 'SELECT * FROM blog_posts WHERE published = true'
    // if (category) query += ' AND category = $1'
    // query += ' ORDER BY published_at DESC LIMIT $2 OFFSET $3'

    // Simulation
    const posts = [
      {
        id: "1",
        title: "Guide Complet du Débutant en Musculation",
        slug: "guide-debutant-musculation",
        excerpt: "Tout ce que vous devez savoir pour commencer la musculation...",
        category: "Entraînement",
        author: "Coach Pierre",
        publishedAt: "2025-01-05",
        readTime: 8,
        image: "/blog-beginner-guide.jpg",
      },
    ]

    return NextResponse.json({ posts, total: 15 }, { status: 200 })
  } catch (error) {
    console.error("[v0] Blog posts fetch error:", error)
    return NextResponse.json({ error: "Erreur lors de la récupération des articles" }, { status: 500 })
  }
}

// Créer un article (admin uniquement)
export const POST = requireAdmin(async (request: NextRequest, user) => {
  try {
    const { title, content, excerpt, category, tags, image, published } = await request.json()

    if (!title || !content) {
      return NextResponse.json({ error: "Titre et contenu requis" }, { status: 400 })
    }

    // Générer le slug
    const slug = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")

    // TODO: Implémenter avec votre base de données
    // const result = await db.query(
    //   'INSERT INTO blog_posts (title, slug, content, excerpt, category, tags, image, author_id, published) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *',
    //   [title, slug, content, excerpt, category, tags, image, user.userId, published]
    // )

    // Simulation
    const post = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      slug,
      content,
      excerpt,
      category,
      tags,
      image,
      authorId: user.userId,
      published,
      createdAt: new Date().toISOString(),
    }

    return NextResponse.json({ message: "Article créé avec succès", post }, { status: 201 })
  } catch (error) {
    console.error("[v0] Blog post creation error:", error)
    return NextResponse.json({ error: "Erreur lors de la création de l'article" }, { status: 500 })
  }
})
