"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import type { SubscriptionPlan } from "@/lib/subscription-plans"

interface PricingCardProps {
  plan: SubscriptionPlan
  billingPeriod: "monthly" | "yearly"
  onSelect: (planId: string) => void
  isLoading?: boolean
}

export function PricingCard({ plan, billingPeriod, onSelect, isLoading }: PricingCardProps) {
  const price = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceYearly
  const formattedPrice = new Intl.NumberFormat("fr-FR").format(price)

  return (
    <Card className={`relative ${plan.popular ? "border-primary shadow-lg" : ""}`}>
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <span className="bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            Plus Populaire
          </span>
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-2xl">{plan.name}</CardTitle>
        <CardDescription>{plan.description}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold">{formattedPrice}</span>
          <span className="text-muted-foreground ml-2">XAF / {billingPeriod === "monthly" ? "mois" : "an"}</span>
        </div>
      </CardHeader>
      <CardContent>
        <Button
          className="w-full mb-6"
          variant={plan.popular ? "default" : "outline"}
          onClick={() => onSelect(plan.id)}
          disabled={isLoading}
        >
          {isLoading ? "Chargement..." : "Choisir ce plan"}
        </Button>
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
