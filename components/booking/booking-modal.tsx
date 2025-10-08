"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Calendar, Clock, User, MapPin, CheckCircle2 } from "lucide-react"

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

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  classSession: ClassSession | null
  date: string | null
}

export function BookingModal({ isOpen, onClose, classSession, date }: BookingModalProps) {
  const [step, setStep] = useState<"confirm" | "success">("confirm")
  const [addToCalendar, setAddToCalendar] = useState(false)
  const [enableReminder, setEnableReminder] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  if (!classSession || !date) return null

  const handleConfirmBooking = async () => {
    setIsLoading(true)

    // TODO: Implement booking API call
    console.log("[v0] Booking class:", {
      classId: classSession.id,
      date,
      addToCalendar,
      enableReminder,
    })

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setStep("success")
    }, 1000)
  }

  const handleClose = () => {
    setStep("confirm")
    setAddToCalendar(false)
    setEnableReminder(true)
    onClose()
  }

  const formatDate = (dateStr: string) => {
    const [year, month, day] = dateStr.split("-")
    const date = new Date(Number(year), Number(month) - 1, Number(day))
    return date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" })
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {step === "confirm" ? (
          <>
            <DialogHeader>
              <DialogTitle>Confirmer la réservation</DialogTitle>
              <DialogDescription>Vérifiez les détails de votre cours avant de confirmer</DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Date</p>
                    <p className="text-sm text-muted-foreground capitalize">{formatDate(date)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Horaire</p>
                    <p className="text-sm text-muted-foreground">
                      {classSession.time} ({classSession.duration})
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Coach</p>
                    <p className="text-sm text-muted-foreground">{classSession.coach}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">Niveau</p>
                    <p className="text-sm text-muted-foreground">{classSession.level}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 space-y-3 border-t border-border">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="calendar"
                    checked={addToCalendar}
                    onCheckedChange={(checked) => setAddToCalendar(checked as boolean)}
                  />
                  <label htmlFor="calendar" className="text-sm leading-none cursor-pointer">
                    Ajouter à mon calendrier
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="reminder"
                    checked={enableReminder}
                    onCheckedChange={(checked) => setEnableReminder(checked as boolean)}
                  />
                  <label htmlFor="reminder" className="text-sm leading-none cursor-pointer">
                    Recevoir un rappel 1h avant
                  </label>
                </div>
              </div>
            </div>

            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={handleClose} className="w-full sm:w-auto bg-transparent">
                Annuler
              </Button>
              <Button onClick={handleConfirmBooking} disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? "Réservation..." : "Confirmer la réservation"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <DialogTitle className="text-center">Réservation confirmée !</DialogTitle>
              <DialogDescription className="text-center">
                Votre place pour <strong>{classSession.title}</strong> est réservée
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 space-y-3 text-center">
              <p className="text-sm text-muted-foreground">
                Vous recevrez un email de confirmation avec tous les détails.
              </p>
              {enableReminder && (
                <p className="text-sm text-muted-foreground">
                  Un rappel vous sera envoyé 1 heure avant le début du cours.
                </p>
              )}
            </div>

            <DialogFooter>
              <Button onClick={handleClose} className="w-full">
                Fermer
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
