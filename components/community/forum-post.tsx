"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, ThumbsUp, Eye } from "lucide-react"
import Link from "next/link"

interface ForumPostProps {
  id: string
  title: string
  content: string
  author: {
    name: string
    avatar?: string
    badge?: string
  }
  category: string
  likes: number
  replies: number
  views: number
  createdAt: string
}

export function ForumPost({ id, title, content, author, category, likes, replies, views, createdAt }: ForumPostProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Card className="hover:border-primary/50 transition-colors">
      <CardHeader>
        <div className="flex items-start gap-4">
          <Avatar>
            <AvatarImage src={author.avatar || "/placeholder.svg"} />
            <AvatarFallback>{getInitials(author.name)}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <Link href={`/forum/${id}`} className="font-semibold hover:text-primary transition-colors">
                {title}
              </Link>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
              <span>{author.name}</span>
              {author.badge && (
                <Badge variant="secondary" className="text-xs">
                  {author.badge}
                </Badge>
              )}
              <span>•</span>
              <span>{createdAt}</span>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{content}</p>
            <div className="flex items-center gap-2">
              <Badge variant="outline">{category}</Badge>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <button className="flex items-center gap-1 hover:text-primary transition-colors">
            <ThumbsUp className="h-4 w-4" />
            <span>{likes}</span>
          </button>
          <Link href={`/forum/${id}`} className="flex items-center gap-1 hover:text-primary transition-colors">
            <MessageSquare className="h-4 w-4" />
            <span>{replies} réponses</span>
          </Link>
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{views} vues</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
