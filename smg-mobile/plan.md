# Plan — Story Makers Group Mobile

## Objectif et approche

Créer une application mobile en français qui donne un accès rapide aux principaux univers de STORY MAKERS GROUP depuis un téléphone. Le socle est le starter géré Expo Router / React Native / TypeScript / NativeWind déjà installé ; aucun paiement, compte ou catalogue transactionnel ne sera simulé. Les parcours de devis, d’inscription, de visionnage et d’achat renverront vers les pages officielles du site.

## Parcours et structure

- **Accueil (`app/(tabs)/index.tsx`)** : marque et phrase de positionnement, raccourcis d’action, sélection visuelle des univers prioritaires (Agence, Story TV, Formations, Marketplace), éléments éditoriaux tirés du site et accès aux contacts.
- **Services (`app/(tabs)/services.tsx`)** : répertoire filtrable et compact des univers du groupe, avec leurs intitulés et destinations officielles.
- **Découvrir (`app/(tabs)/discover.tsx`)** : mise en avant de formations et de produits numériques en cartes mobiles, avec les informations publiquement affichées sur le site et renvoi vers le catalogue officiel.
- **Contact (`app/(tabs)/contact.tsx`)** : appel, WhatsApp, e-mail, localisation et demande de devis via le site.
- **Navigation (`app/(tabs)/_layout.tsx`)** : barre d’onglets persistante, libellés explicites et cibles tactiles confortables. Les pages officielles sont ouvertes à l’extérieur via `Linking`.
- **Données (`constants/content.ts`)** : données éditoriales statiques et URLs externes, séparées de la présentation afin de faciliter leur mise à jour. Aucun service distant ni nouvelle table de base n’est nécessaire pour cette version.

## Design mobile

- **Mouvement** : design éditorial digital, à la fois média et services de proximité.
- **Principes** : hiérarchie immédiatement lisible, actions prioritaires accessibles au pouce, cartes courtes, contenu limité aux informations utiles sur mobile.
- **Couleurs** : reprendre le bleu nuit `#061A45`, les bleus `#0D3B96` et `#1C6BFF`, les fonds pâles et l’accent chaud du logo source. Le contraste doit rester fort pour une consultation en extérieur.
- **Disposition** : défilement vertical en sections courtes, carrousels horizontaux réservés aux rubriques, navigation basse fixe ; pas de menu de navigation de bureau transposé tel quel.
- **Motifs** : surfaces arrondies cohérentes avec le site et un repère bleu électrique pour les actions principales.
- **Interaction** : zones tactiles généreuses, retour visuel concis, liens externes signalés par l’action correspondante ; aucune étape de paiement simulée.
- **Typographie** : hiérarchie inspirée de Sora pour les titres et Inter pour le texte du site ; utiliser les polices système du starter afin de garder les écrans rapides et lisibles hors connexion.
- **Identité** : conserver le nom STORY MAKERS GROUP et la signature de l’icône avec la palette officielle ; préserver les identifiants d’application Expo fournis.

## Contraintes et livraison

Le projet est le starter Mobile Dev fixe et conserve son API/Metro, Expo Router et les identifiants existants. Les contenus et liens sont basés sur les pages publiques Accueil, Agence, Formations et Marketplace consultées le 29 novembre 2026. L’app est une interface native de découverte et de contact ; l’accès aux opérations dépendant du site et leur disponibilité réelle reste géré par le site officiel.