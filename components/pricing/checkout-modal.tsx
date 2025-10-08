"use client"

import { useEffect, useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { EmbeddedCheckoutProvider, EmbeddedCheckout } from "@stripe/react-stripe-js"
import { loadStripe } from "@stripe/stripe-js"
import { createCheckoutSession } from "@/app/actions/stripe"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CheckoutModalProps {
  isOpen: boolean
  onClose: () => void
  planId: string | null
  billingPeriod: "monthly" | "yearly"
}

export function CheckoutModal({ isOpen, onClose, planId, billingPeriod }: CheckoutModalProps) {
  const [clientSecret, setClientSecret] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen && planId) {
      createCheckoutSession(planId, billingPeriod)
        .then((secret) => setClientSecret(secret))
        .catch((error) => {
          console.error("[v0] Error creating checkout session:", error)
          alert("Erreur lors de la création de la session de paiement")
        })
    } else {
      setClientSecret(null)
    }
  }, [isOpen, planId, billingPeriod])

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Finaliser votre abonnement</DialogTitle>
        </DialogHeader>
        {clientSecret && (
          <EmbeddedCheckoutProvider stripe={stripePromise} options={{ clientSecret }}>
            <EmbeddedCheckout />
          </EmbeddedCheckoutProvider>
        )}
      </DialogContent>
    </Dialog>
  )
}
