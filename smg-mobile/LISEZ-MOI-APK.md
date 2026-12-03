# Application mobile STORY MAKERS GROUP — obtenir l'APK

Ce dossier est votre projet Expo **tel que fourni** (architecture intacte). Seuls ont été ajoutés :
`.github/workflows/android-apk.yml` (construction automatique de l'APK) et ce fichier.

## Obtenir l'APK (sans rien installer sur votre ordinateur)
1. Créez un dépôt GitHub (privé) et envoyez-y **tout ce dossier** (y compris le dossier caché `.github`).
2. Sur GitHub : onglet **Actions** → **Build Android APK** → **Run workflow**.
3. Après ~10-15 minutes, ouvrez le run terminé → section **Artifacts** → téléchargez `storymakersgroup-apk`
   (zip contenant `storymakersgroup.apk`).
4. Remplacez le fichier `storymakersgroup.apk` à la racine du site (dépôt du site / Netlify) par celui-ci.
   Le **QR de la page Application** pointe déjà vers `https://storymakersgroup.cg/storymakersgroup.apk` : il n'y a
   donc **rien d'autre à changer**, le QR donnera le nouvel APK dès que le fichier est remplacé.

## Remarques honnêtes
- L'APK n'a **pas** pu être construit dans l'environnement où ce travail a été préparé (pas d'Android SDK, accès réseau
  limité) : le workflow n'a donc **pas été exécuté**. Il suit la procédure standard Expo (prebuild + Gradle). Si une
  étape échoue, copiez le message d'erreur du run GitHub et renvoyez-le-moi pour correction.
- L'APK produit est signé avec la clé de débogage Expo : il s'installe très bien (autoriser « sources inconnues »),
  mais pour une publication sur Google Play il faudra une clé de signature définitive.
- Variables d'environnement : l'application lit `EXPO_PUBLIC_API_BASE_URL` (adresse de son serveur). À définir dans
  GitHub → Settings → Secrets and variables → Actions → Variables, puis l'ajouter dans l'étape « Compiler l'APK »
  (`env:`) si votre application en a besoin. Ne mettez **jamais** de clé secrète dans le code.
