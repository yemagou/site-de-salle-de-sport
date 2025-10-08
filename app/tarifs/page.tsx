"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { PricingCard } from "@/components/pricing/pricing-card"
import { CheckoutModal } from "@/components/pricing/checkout-modal"
import { SUBSCRIPTION_PLANS } from "@/lib/subscription-plans"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, Smartphone } from "lucide-react"

export default function TarifsPage() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly")
  const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null)
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId)
    setIsCheckoutOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Choisissez Votre Plan</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Commencez avec 7 jours d'essai gratuit. Annulez à tout moment.
          </p>

          <Tabs
            value={billingPeriod}
            onValueChange={(value) => setBillingPeriod(value as "monthly" | "yearly")}
            className="inline-block"
          >
            <TabsList>
              <TabsTrigger value="monthly">Mensuel</TabsTrigger>
              <TabsTrigger value="yearly">
                Annuel
                <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">-17%</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              billingPeriod={billingPeriod}
              onSelect={handleSelectPlan}
              isLoading={false}
            />
          ))}
        </div>

        {/* Payment Methods Section */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Moyens de Paiement</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Smartphone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Mobile Money</h3>
                    <p className="text-sm text-muted-foreground">
                      Payez facilement avec Orange Money, MTN Mobile Money ou Express Union Mobile
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <CreditCard className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">Carte Bancaire</h3>
                    <p className="text-sm text-muted-foreground">
                      Paiement sécurisé par Stripe. Visa, Mastercard et American Express acceptées
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-2xl font-bold text-center mb-8">Questions Fréquentes</h2>
          <div className="space-y-4">
            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Puis-je changer de plan à tout moment ?</h3>
                <p className="text-sm text-muted-foreground">
                  Oui, vous pouvez passer à un plan supérieur ou inférieur à tout moment depuis votre tableau de bord.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Comment fonctionne l'essai gratuit ?</h3>
                <p className="text-sm text-muted-foreground">
                  Profitez de 7 jours d'accès complet gratuit. Aucun paiement ne sera effectué avant la fin de la
                  période d'essai.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <h3 className="font-semibold mb-2">Puis-je annuler mon abonnement ?</h3>
                <p className="text-sm text-muted-foreground">
                  Oui, vous pouvez annuler à tout moment. Votre accès restera actif jusqu'à la fin de votre période de
                  facturation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        planId={selectedPlanId}
        billingPeriod={billingPeriod}
      />
    </div>
  )
}
