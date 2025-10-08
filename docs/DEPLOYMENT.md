# 🚀 Guide de Déploiement - FitPro

Ce guide vous accompagne dans le déploiement de votre plateforme FitPro en production.

## 📋 Prérequis

Avant de déployer, assurez-vous d'avoir :

- ✅ Un compte Vercel (recommandé) ou autre plateforme
- ✅ Une base de données PostgreSQL (Supabase, Neon, ou autre)
- ✅ Un compte Stripe configuré
- ✅ Toutes les variables d'environnement prêtes

## 🎯 Option 1 : Déploiement sur Vercel (Recommandé)

### Étape 1 : Préparer le Repository

\`\`\`bash
# Initialiser Git si ce n'est pas déjà fait
git init
git add .
git commit -m "Initial commit - FitPro platform"

# Créer un repo sur GitHub et pousser
git remote add origin https://github.com/votre-username/fitpro.git
git branch -M main
git push -u origin main
\`\`\`

### Étape 2 : Connecter à Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur "New Project"
3. Importez votre repository GitHub
4. Vercel détectera automatiquement Next.js

### Étape 3 : Configurer les Variables d'Environnement

Dans les paramètres du projet Vercel, ajoutez :

**Base de données (choisir une option)**
\`\`\`
DATABASE_URL=postgresql://...
\`\`\`

**Stripe**
\`\`\`
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
\`\`\`

**NextAuth**
\`\`\`
NEXTAUTH_URL=https://votre-domaine.com
NEXTAUTH_SECRET=votre-secret-production
\`\`\`

**Application**
\`\`\`
NEXT_PUBLIC_APP_URL=https://votre-domaine.com
NODE_ENV=production
\`\`\`

### Étape 4 : Déployer

\`\`\`bash
# Via CLI Vercel
npm i -g vercel
vercel --prod

# Ou simplement push sur GitHub
git push origin main
# Vercel déploiera automatiquement
\`\`\`

### Étape 5 : Configurer le Domaine

1. Dans Vercel, allez dans Settings > Domains
2. Ajoutez votre domaine personnalisé (ex: fitpro.cm)
3. Suivez les instructions DNS

## 🗄️ Configuration de la Base de Données

### Option A : Supabase

1. Créez un projet sur [supabase.com](https://supabase.com)
2. Copiez l'URL et les clés API
3. Exécutez les scripts SQL :
   - Allez dans SQL Editor
   - Collez le contenu de `scripts/01-create-tables.sql`
   - Exécutez
   - Répétez avec `scripts/02-seed-data.sql`

### Option B : Neon

1. Créez un projet sur [neon.tech](https://neon.tech)
2. Copiez la connection string
3. Utilisez un client PostgreSQL pour exécuter les scripts :

\`\`\`bash
psql "postgresql://..." -f scripts/01-create-tables.sql
psql "postgresql://..." -f scripts/02-seed-data.sql
\`\`\`

### Option C : PostgreSQL Local → Production

\`\`\`bash
# Dump de votre DB locale
pg_dump fitpro > backup.sql

# Restore sur production
psql "postgresql://production-url" < backup.sql
\`\`\`

## 💳 Configuration Stripe en Production

### 1. Passer en Mode Live

1. Dans le Dashboard Stripe, activez votre compte
2. Remplacez les clés test par les clés live
3. Configurez les webhooks

### 2. Configurer les Webhooks

URL du webhook : `https://votre-domaine.com/api/webhooks/stripe`

Événements à écouter :
- `checkout.session.completed`
- `customer.subscription.created`
- `customer.subscription.updated`
- `customer.subscription.deleted`
- `invoice.payment_succeeded`
- `invoice.payment_failed`

### 3. Créer les Produits et Prix

Dans Stripe Dashboard :
1. Products > Add Product
2. Créez 3 produits : Basic, Premium, Elite
3. Ajoutez les prix mensuels et annuels
4. Notez les Price IDs et mettez à jour `lib/subscription-plans.ts`

## 📧 Configuration des Notifications

### Email (SendGrid)

\`\`\`env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASSWORD=votre-api-key-sendgrid
SMTP_FROM=noreply@fitpro.cm
\`\`\`

### SMS (Twilio)

\`\`\`env
TWILIO_ACCOUNT_SID=ACxxxxx
TWILIO_AUTH_TOKEN=xxxxx
TWILIO_PHONE_NUMBER=+237xxxxxxxx
\`\`\`

## 🎥 Configuration Vidéoconférence

### Option 1 : Jitsi Meet (Gratuit)

\`\`\`env
JITSI_DOMAIN=meet.jit.si
# Ou votre instance self-hosted
\`\`\`

### Option 2 : Twilio Video

\`\`\`env
TWILIO_API_KEY_SID=SKxxxxx
TWILIO_API_KEY_SECRET=xxxxx
\`\`\`

## 🔒 Sécurité en Production

### 1. Générer un Secret Fort

\`\`\`bash
# Pour NEXTAUTH_SECRET
openssl rand -base64 32
\`\`\`

### 2. Configurer CORS

Dans `lib/api-middleware.ts`, mettez à jour :

\`\`\`typescript
const allowedOrigins = [
  'https://fitpro.cm',
  'https://www.fitpro.cm'
]
\`\`\`

### 3. Rate Limiting (Optionnel mais Recommandé)

Utilisez Upstash Redis :

\`\`\`bash
npm install @upstash/redis
\`\`\`

\`\`\`env
UPSTASH_REDIS_REST_URL=https://...
UPSTASH_REDIS_REST_TOKEN=...
\`\`\`

## 📊 Monitoring et Analytics

### 1. Vercel Analytics (Inclus)

Déjà configuré avec `@vercel/analytics`

### 2. Sentry (Erreurs)

\`\`\`bash
npm install @sentry/nextjs
\`\`\`

\`\`\`env
SENTRY_DSN=https://...
\`\`\`

### 3. Google Analytics

\`\`\`env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
\`\`\`

## ✅ Checklist Avant le Lancement

- [ ] Base de données initialisée avec les scripts SQL
- [ ] Toutes les variables d'environnement configurées
- [ ] Stripe en mode live avec webhooks configurés
- [ ] Domaine personnalisé configuré et SSL actif
- [ ] Email/SMS notifications testées
- [ ] Compte admin créé dans la base de données
- [ ] Tests de bout en bout effectués
- [ ] Backup de la base de données configuré
- [ ] Monitoring et alertes configurés
- [ ] Documentation utilisateur prête

## 🔄 Mises à Jour Continues

### Workflow Git

\`\`\`bash
# Développement
git checkout -b feature/nouvelle-fonctionnalite
# ... développement ...
git commit -m "feat: nouvelle fonctionnalité"
git push origin feature/nouvelle-fonctionnalite

# Merge et déploiement automatique
git checkout main
git merge feature/nouvelle-fonctionnalite
git push origin main
# Vercel déploie automatiquement
\`\`\`

### Migrations de Base de Données

Pour les changements de schéma :

1. Créez un nouveau script : `scripts/03-migration-xxx.sql`
2. Testez en local
3. Exécutez en production pendant une fenêtre de maintenance
4. Vérifiez que tout fonctionne

## 🆘 Dépannage

### Erreur de Connexion DB

\`\`\`bash
# Vérifier la connection string
echo $DATABASE_URL

# Tester la connexion
psql $DATABASE_URL -c "SELECT 1"
\`\`\`

### Erreur Stripe

- Vérifiez que les webhooks sont configurés
- Vérifiez les clés API (test vs live)
- Consultez les logs Stripe Dashboard

### Erreur de Build

\`\`\`bash
# Nettoyer et rebuilder
rm -rf .next node_modules
npm install
npm run build
\`\`\`

## 📞 Support

Pour toute question :
- Documentation : `/docs`
- Issues GitHub : `https://github.com/votre-repo/issues`
- Email : support@fitpro.cm

---

**Bon déploiement ! 🚀**
