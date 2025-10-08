"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { CalendarView } from "@/components/booking/calendar-view"
import { BookingModal } from "@/components/booking/booking-modal"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface ClassSession {
  id: string
  title: string
  time: string
  coach: string
  spots: number
  maxSpots: number
  duration: string
  level: string
}

export default function PlanningPage() {
  const [selectedClass, setSelectedClass] = useState<ClassSession | null>(null)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)

  const handleSelectClass = (classSession: ClassSession, date: string) => {
    setSelectedClass(classSession)
    setSelectedDate(date)
    setIsBookingModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Planning des Cours</h1>
          <p className="text-muted-foreground">Réservez vos cours en quelques clics</p>
        </div>

        <Tabs defaultValue="calendar" className="space-y-6">
          <TabsList>
            <TabsTrigger value="calendar">Vue Calendrier</TabsTrigger>
            <TabsTrigger value="list">Vue Liste</TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="space-y-6">
            <CalendarView onSelectClass={handleSelectClass} />
          </TabsContent>

          <TabsContent value="list" className="space-y-4">
            <div className="grid gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">Yoga Flow</h3>
                      <p className="text-sm text-muted-foreground">Coach Sophie Martin</p>
                    </div>
                    <Badge>8 places</Badge>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Horaire</p>
                      <p className="font-medium">Lundi 13 Jan • 09:00 (60min)</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Niveau</p>
                      <p className="font-medium">Débutant</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">HIIT Intense</h3>
                      <p className="text-sm text-muted-foreground">Coach Marie Dubois</p>
                    </div>
                    <Badge variant="destructive">3 places</Badge>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Horaire</p>
                      <p className="font-medium">Lundi 13 Jan • 18:00 (45min)</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Niveau</p>
                      <p className="font-medium">Avancé</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">Musculation</h3>
                      <p className="text-sm text-muted-foreground">Coach Thomas Bernard</p>
                    </div>
                    <Badge>5 places</Badge>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Horaire</p>
                      <p className="font-medium">Mardi 14 Jan • 10:00 (60min)</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Niveau</p>
                      <p className="font-medium">Intermédiaire</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        classSession={selectedClass}
        date={selectedDate}
      />
    </div>
  )
}
