"use server"

import { stripe } from "@/lib/stripe"
import { SUBSCRIPTION_PLANS } from "@/lib/subscription-plans"

export async function createCheckoutSession(planId: string, billingPeriod: "monthly" | "yearly") {
  const plan = SUBSCRIPTION_PLANS.find((p) => p.id === planId)
  if (!plan) {
    throw new Error(`Plan with id "${planId}" not found`)
  }

  const amount = billingPeriod === "monthly" ? plan.priceMonthly : plan.priceYearly

  // Create Checkout Sessions
  const session = await stripe.checkout.sessions.create({
    ui_mode: "embedded",
    redirect_on_completion: "never",
    line_items: [
      {
        price_data: {
          currency: "xaf", // Central African Franc (Cameroon)
          product_data: {
            name: `Abonnement ${plan.name} - ${billingPeriod === "monthly" ? "Mensuel" : "Annuel"}`,
            description: plan.description,
          },
          unit_amount: amount,
          recurring: {
            interval: billingPeriod === "monthly" ? "month" : "year",
          },
        },
        quantity: 1,
      },
    ],
    mode: "subscription",
  })

  return session.client_secret
}

export async function createPortalSession(customerId: string) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/dashboard`,
  })

  return session.url
}
