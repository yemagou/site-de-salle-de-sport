import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"
import Link from "next/link"

interface NewsCardProps {
  id: string
  title: string
  excerpt: string
  image?: string
  category: string
  date: string
  featured?: boolean
}

export function NewsCard({ id, title, excerpt, image, category, date, featured }: NewsCardProps) {
  return (
    <Card className={`overflow-hidden hover:border-primary/50 transition-colors ${featured ? "md:col-span-2" : ""}`}>
      {image && (
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className={`w-full object-cover ${featured ? "h-64" : "h-48"}`}
        />
      )}
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Badge>{category}</Badge>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{date}</span>
          </div>
        </div>
        <CardTitle className={featured ? "text-2xl" : "text-lg"}>
          <Link href={`/actualites/${id}`} className="hover:text-primary transition-colors">
            {title}
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground line-clamp-3">{excerpt}</p>
      </CardContent>
    </Card>
  )
}
