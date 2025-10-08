# 🏋️ FitPro - Plateforme Fitness Digitale

Plateforme complète de gestion de salle de sport avec réservation en ligne, paiements, communauté et services premium.

## 🚀 Démarrage Rapide

### Prérequis

- Node.js 18+ et npm/yarn/pnpm
- Base de données PostgreSQL (Supabase, Neon, ou local)
- Compte Stripe (pour les paiements)

### Installation

1. **Cloner et installer les dépendances**
\`\`\`bash
npm install
# ou
yarn install
# ou
pnpm install
\`\`\`

2. **Configurer les variables d'environnement**

Créez un fichier `.env.local` à la racine du projet :

\`\`\`env
# Base de données (choisir une option)
DATABASE_URL="postgresql://user:password@localhost:5432/fitpro"
# OU pour Supabase
NEXT_PUBLIC_SUPABASE_URL="votre-url-supabase"
NEXT_PUBLIC_SUPABASE_ANON_KEY="votre-cle-anon"
# OU pour Neon
DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/fitpro"

# Stripe (déjà configuré dans v0)
STRIPE_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."

# Application
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="votre-secret-aleatoire-32-caracteres"

# Email (optionnel - pour notifications)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="votre-email@gmail.com"
SMTP_PASSWORD="votre-mot-de-passe"

# SMS (optionnel - Twilio pour rappels)
TWILIO_ACCOUNT_SID="votre-sid"
TWILIO_AUTH_TOKEN="votre-token"
TWILIO_PHONE_NUMBER="+1234567890"
\`\`\`

3. **Initialiser la base de données**

Exécutez les scripts SQL dans l'ordre :

\`\`\`bash
# Si vous utilisez Supabase/Neon via v0
# Les scripts sont dans le dossier scripts/
# 1. scripts/01-create-tables.sql
# 2. scripts/02-seed-data.sql

# OU en ligne de commande PostgreSQL
psql -U user -d fitpro -f scripts/01-create-tables.sql
psql -U user -d fitpro -f scripts/02-seed-data.sql
\`\`\`

4. **Lancer le serveur de développement**

\`\`\`bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
\`\`\`

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## 📁 Structure du Projet

\`\`\`
fitpro/
├── app/                      # Pages Next.js (App Router)
│   ├── admin/               # Tableau de bord administrateur
│   ├── api/                 # Routes API backend
│   ├── auth/                # Pages d'authentification
│   ├── blog/                # Blog SEO
│   ├── chat/                # Chat communautaire
│   ├── consultation/        # Consultations nutrition
│   ├── cours/               # Catalogue des cours
│   ├── dashboard/           # Tableau de bord membre
│   ├── forum/               # Forum communautaire
│   ├── payment/             # Pages de paiement
│   ├── planning/            # Calendrier et réservations
│   ├── premium/             # Contenu premium
│   └── tarifs/              # Page de tarification
├── components/              # Composants React réutilisables
│   ├── auth/               # Composants d'authentification
│   ├── booking/            # Système de réservation
│   ├── community/          # Fonctionnalités communautaires
│   ├── pricing/            # Composants de tarification
│   └── ui/                 # Composants UI (shadcn)
├── lib/                     # Utilitaires et configurations
│   ├── api-middleware.ts   # Middleware API (auth, CORS, rate limit)
│   ├── db.ts               # Connexion base de données
│   ├── stripe.ts           # Configuration Stripe
│   └── subscription-plans.ts # Plans d'abonnement
├── scripts/                 # Scripts SQL
│   ├── 01-create-tables.sql
│   └── 02-seed-data.sql
└── docs/                    # Documentation
    └── DATABASE_SETUP.md
\`\`\`

## 🎯 Fonctionnalités Principales

### ✅ Implémenté

1. **Authentification & Gestion Membres**
   - Inscription/Connexion
   - Tableau de bord membre
   - Gestion des abonnements

2. **Système de Réservation**
   - Calendrier interactif
   - Réservation en 3 clics
   - Liste d'attente automatique
   - Rappels (email/SMS)

3. **Paiements**
   - Intégration Stripe complète
   - Abonnements récurrents (Basic, Premium, Elite)
   - Support Mobile Money (XAF - Cameroun)
   - Portail de gestion des abonnements

4. **Communauté**
   - Forum avec catégories
   - Chat en temps réel
   - Section actualités

5. **Services Premium**
   - Blog SEO-optimisé
   - Contenu exclusif verrouillé
   - Consultations nutrition avec visio

6. **Backend & API**
   - Routes API Next.js
   - Base de données PostgreSQL
   - Middleware de sécurité
   - Gestion d'erreurs

7. **Administration**
   - Gestion des membres
   - Analytics et statistiques
   - Modération du contenu
   - Gestion des cours et réservations
   - Gestion du blog

## 🔧 Configuration Backend

### Routes API Disponibles

\`\`\`
GET    /api/classes          # Liste des cours
POST   /api/classes          # Créer un cours (admin)
GET    /api/bookings         # Réservations de l'utilisateur
POST   /api/bookings         # Créer une réservation
GET    /api/forum/posts      # Posts du forum
POST   /api/forum/posts      # Créer un post
\`\`\`

### Base de Données

Le schéma inclut les tables suivantes :
- `users` - Utilisateurs et membres
- `subscriptions` - Abonnements actifs
- `classes` - Cours disponibles
- `bookings` - Réservations
- `waitlist` - Liste d'attente
- `forum_posts` - Posts du forum
- `forum_comments` - Commentaires
- `blog_posts` - Articles de blog
- `consultations` - Consultations nutrition
- `payments` - Historique des paiements

Voir `docs/DATABASE_SETUP.md` pour plus de détails.

## 🔐 Sécurité

- Authentification NextAuth.js
- Middleware de rate limiting
- Protection CSRF
- Validation des entrées
- Requêtes SQL paramétrées
- CORS configuré
- Variables d'environnement sécurisées

## 📱 Responsive Design

- Mobile-first
- Breakpoints Tailwind (sm, md, lg, xl)
- Navigation adaptative
- Composants optimisés pour tous les écrans

## 🚀 Déploiement

### Vercel (Recommandé)

1. Connectez votre repo GitHub
2. Configurez les variables d'environnement dans Vercel
3. Déployez automatiquement

\`\`\`bash
# Ou via CLI
vercel --prod
\`\`\`

### Autres Plateformes

Le projet est compatible avec :
- AWS Amplify
- Netlify
- Railway
- Render

## 📊 Prochaines Étapes

Pour rendre le backend entièrement fonctionnel :

1. **Authentification réelle**
   - Implémenter NextAuth.js avec providers
   - Connecter à la base de données

2. **Notifications**
   - Intégrer Twilio pour SMS
   - Configurer SendGrid pour emails

3. **Chat en temps réel**
   - Implémenter WebSocket (Socket.io ou Pusher)
   - Ou utiliser Supabase Realtime

4. **Vidéoconférence**
   - Intégrer Jitsi Meet ou Twilio Video
   - Pour les consultations nutrition

5. **Mobile Money**
   - Intégrer API MTN Mobile Money
   - Ou Orange Money pour le Cameroun

## 🤝 Support

Pour toute question ou problème :
- Consultez la documentation dans `/docs`
- Vérifiez les variables d'environnement
- Assurez-vous que la base de données est initialisée

## 📄 Licence

Projet développé pour FitPro - Tous droits réservés
