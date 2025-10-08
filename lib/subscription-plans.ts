export interface SubscriptionPlan {
  id: string
  name: string
  description: string
  priceMonthly: number
  priceYearly: number
  stripePriceIdMonthly?: string
  stripePriceIdYearly?: string
  features: string[]
  popular?: boolean
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "basic",
    name: "Basic",
    description: "Parfait pour débuter votre parcours fitness",
    priceMonthly: 15000, // 15,000 XAF
    priceYearly: 150000, // 150,000 XAF (2 mois gratuits)
    features: ["Accès à 10 cours par mois", "Réservation en ligne", "Accès au forum communauté", "Application mobile"],
  },
  {
    id: "premium",
    name: "Premium",
    description: "Le meilleur rapport qualité-prix",
    priceMonthly: 25000, // 25,000 XAF
    priceYearly: 250000, // 250,000 XAF (2 mois gratuits)
    popular: true,
    features: [
      "Cours illimités",
      "Réservation prioritaire",
      "Accès au contenu premium",
      "Consultation nutrition (1/mois)",
      "Suivi personnalisé",
      "Accès au chat en direct",
    ],
  },
  {
    id: "elite",
    name: "Elite",
    description: "Pour les plus exigeants",
    priceMonthly: 40000, // 40,000 XAF
    priceYearly: 400000, // 400,000 XAF (2 mois gratuits)
    features: [
      "Tous les avantages Premium",
      "Consultations nutrition illimitées",
      "Programme personnalisé",
      "Coaching 1-on-1 (2h/mois)",
      "Accès VIP aux événements",
      "Support prioritaire 24/7",
    ],
  },
]
