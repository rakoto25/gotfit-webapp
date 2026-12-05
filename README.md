# Gotfit Webapp

Webapp Next.js 16 de GotFit, pensée pour les clients, coachs, structures et
administrateurs.

## Prérequis

- Node.js 20 ou supérieur
- npm
- L'API Gotfit Laravel

## Installation locale

```bash
npm install
cp .env.example .env.local
npm run dev
```

Ouvrir `http://localhost:3000`.

## Configuration

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=000000000000-example.apps.googleusercontent.com
```

`NEXT_PUBLIC_GOOGLE_CLIENT_ID` doit contenir le même identifiant OAuth que
`GOOGLE_CLIENT_ID` dans Laravel.

## Expérience d'authentification

- Le bouton **S'inscrire** du header ouvre une page qui présente deux parcours.
- L'utilisateur peut remplir le formulaire classique ou choisir
  **Continuer avec Google**.
- Le choix **Client** ou **Coach** est disponible dans les deux parcours.
- L'inscription classique ouvre immédiatement la session après la création du
  compte.
- Les comptes existants peuvent utiliser Google si l'adresse email correspond.
- La connexion email/mot de passe existante reste disponible.

## Vérification

```bash
npm run test
npm run lint
npm run build
```

Les tests Vitest vérifient les appels API du forum, les canaux, réactions,
mentions et notifications. La compilation valide toutes les pages Next.js.

## Forum et visio

- `/forum-coachs` : canaux, recherche, tri, création et liste des discussions ;
- `/forum-coachs/[id]` : discussion, réactions et réponses imbriquées ;
- `/forum-coachs/notifications` : notifications internes ;
- `/admin/forum` : canaux et signalements pour la modération ;
- `/reservations` : le coach génère et copie le lien visio après confirmation
  du paiement ; le client ne peut rejoindre la salle qu'une fois ce lien créé ;
- `/visio` : quatre coachés et un coach au maximum.

Pour la production, utiliser `npm ci`, renseigner `.env.local`, puis lancer
`npm run build`. Le pied de page de la page d'accueil crédite
[L'Agence 39](https://lagence39.com).

## Support WhatsApp

Lorsque WhatsApp Business est activé dans l’administration et qu’un numéro de
support est configuré, la webapp affiche un bouton de contact global. Le numéro
et le message prérempli proviennent de `/api/public-config`; aucun identifiant
privé Meta n’est exposé au navigateur.
