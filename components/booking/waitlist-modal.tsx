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
import { Bell, CheckCircle2 } from "lucide-react"

interface WaitlistModalProps {
  isOpen: boolean
  onClose: () => void
  classTitle: string
  date: string
}

export function WaitlistModal({ isOpen, onClose, classTitle, date }: WaitlistModalProps) {
  const [step, setStep] = useState<"confirm" | "success">("confirm")
  const [notifyBySMS, setNotifyBySMS] = useState(true)
  const [notifyByEmail, setNotifyByEmail] = useState(true)
  const [isLoading, setIsLoading] = useState(false)

  const handleJoinWaitlist = async () => {
    setIsLoading(true)

    // TODO: Implement waitlist API call
    console.log("[v0] Joining waitlist:", {
      classTitle,
      date,
      notifyBySMS,
      notifyByEmail,
    })

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setStep("success")
    }, 1000)
  }

  const handleClose = () => {
    setStep("confirm")
    setNotifyBySMS(true)
    setNotifyByEmail(true)
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        {step === "confirm" ? (
          <>
            <DialogHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <DialogTitle className="text-center">Rejoindre la liste d'attente</DialogTitle>
              <DialogDescription className="text-center">
                Ce cours est complet. Rejoignez la liste d'attente pour être notifié si une place se libère.
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 space-y-4">
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">{classTitle}</p>
                <p className="text-sm text-muted-foreground">{date}</p>
              </div>

              <div className="space-y-3">
                <p className="text-sm font-medium">Notifications</p>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="sms"
                    checked={notifyBySMS}
                    onCheckedChange={(checked) => setNotifyBySMS(checked as boolean)}
                  />
                  <label htmlFor="sms" className="text-sm leading-none cursor-pointer">
                    Notifier par SMS
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="email"
                    checked={notifyByEmail}
                    onCheckedChange={(checked) => setNotifyByEmail(checked as boolean)}
                  />
                  <label htmlFor="email" className="text-sm leading-none cursor-pointer">
                    Notifier par Email
                  </label>
                </div>
              </div>
            </div>

            <DialogFooter className="flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={handleClose} className="w-full sm:w-auto bg-transparent">
                Annuler
              </Button>
              <Button
                onClick={handleJoinWaitlist}
                disabled={isLoading || (!notifyBySMS && !notifyByEmail)}
                className="w-full sm:w-auto"
              >
                {isLoading ? "Inscription..." : "Rejoindre la liste"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <DialogHeader>
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-6 w-6 text-primary" />
              </div>
              <DialogTitle className="text-center">Inscription confirmée !</DialogTitle>
              <DialogDescription className="text-center">
                Vous êtes maintenant sur la liste d'attente pour ce cours
              </DialogDescription>
            </DialogHeader>

            <div className="py-4 text-center">
              <p className="text-sm text-muted-foreground">
                Nous vous notifierons immédiatement si une place se libère.
              </p>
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
