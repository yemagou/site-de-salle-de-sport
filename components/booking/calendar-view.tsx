"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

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

const DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"]
const MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
]

// Mock data for classes
const mockClasses: Record<string, ClassSession[]> = {
  "2025-01-13": [
    {
      id: "1",
      title: "Yoga Flow",
      time: "09:00",
      coach: "Sophie Martin",
      spots: 8,
      maxSpots: 15,
      duration: "60min",
      level: "Débutant",
    },
    {
      id: "2",
      title: "HIIT Intense",
      time: "18:00",
      coach: "Marie Dubois",
      spots: 3,
      maxSpots: 12,
      duration: "45min",
      level: "Avancé",
    },
  ],
  "2025-01-14": [
    {
      id: "3",
      title: "Musculation",
      time: "10:00",
      coach: "Thomas Bernard",
      spots: 5,
      maxSpots: 10,
      duration: "60min",
      level: "Intermédiaire",
    },
    {
      id: "4",
      title: "Pilates",
      time: "19:00",
      coach: "Sophie Martin",
      spots: 10,
      maxSpots: 15,
      duration: "50min",
      level: "Tous niveaux",
    },
  ],
  "2025-01-15": [
    {
      id: "5",
      title: "Cardio Boxing",
      time: "18:30",
      coach: "Marc Leroy",
      spots: 2,
      maxSpots: 12,
      duration: "45min",
      level: "Intermédiaire",
    },
  ],
}

export function CalendarView({ onSelectClass }: { onSelectClass: (classSession: ClassSession, date: string) => void }) {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 0, 13)) // January 13, 2025
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1

    return { daysInMonth, startingDayOfWeek }
  }

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate)

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    setSelectedDate(null)
  }

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    setSelectedDate(null)
  }

  const formatDate = (day: number) => {
    const year = currentDate.getFullYear()
    const month = String(currentDate.getMonth() + 1).padStart(2, "0")
    const dayStr = String(day).padStart(2, "0")
    return `${year}-${month}-${dayStr}`
  }

  const hasClasses = (day: number) => {
    const dateStr = formatDate(day)
    return mockClasses[dateStr] && mockClasses[dateStr].length > 0
  }

  const handleDateClick = (day: number) => {
    const dateStr = formatDate(day)
    setSelectedDate(dateStr)
  }

  const selectedClasses = selectedDate ? mockClasses[selectedDate] || [] : []

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>
                {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={previousMonth}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextMonth}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2">
              {DAYS.map((day) => (
                <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1
                const dateStr = formatDate(day)
                const isSelected = selectedDate === dateStr
                const hasClass = hasClasses(day)
                const isToday = day === 13 && currentDate.getMonth() === 0

                return (
                  <button
                    key={day}
                    onClick={() => handleDateClick(day)}
                    className={`
                      aspect-square p-2 rounded-lg text-sm font-medium transition-colors
                      ${isSelected ? "bg-primary text-primary-foreground" : "hover:bg-muted"}
                      ${isToday && !isSelected ? "border-2 border-primary" : ""}
                      ${hasClass && !isSelected ? "bg-primary/10" : ""}
                    `}
                  >
                    {day}
                  </button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      <div>
        <Card>
          <CardHeader>
            <CardTitle>{selectedDate ? "Cours disponibles" : "Sélectionnez une date"}</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedClasses.length > 0 ? (
              <div className="space-y-3">
                {selectedClasses.map((classSession) => (
                  <div key={classSession.id} className="p-4 border border-border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{classSession.title}</h3>
                        <p className="text-sm text-muted-foreground">{classSession.time}</p>
                      </div>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          classSession.spots <= 3 ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
                        }`}
                      >
                        {classSession.spots} places
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground space-y-1">
                      <p>Coach: {classSession.coach}</p>
                      <p>
                        {classSession.duration} • {classSession.level}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      className="w-full"
                      onClick={() => onSelectClass(classSession, selectedDate)}
                      disabled={classSession.spots === 0}
                    >
                      {classSession.spots === 0 ? "Complet" : "Réserver"}
                    </Button>
                  </div>
                ))}
              </div>
            ) : selectedDate ? (
              <p className="text-sm text-muted-foreground text-center py-8">Aucun cours disponible ce jour</p>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">
                Sélectionnez une date dans le calendrier pour voir les cours disponibles
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
