# Guide d'hébergement sur Firebase Hosting

Ce guide vous explique comment héberger votre site web de basket sur Firebase Hosting.

## 📋 Prérequis

1. **Compte Google** (gratuit)
2. **Node.js** installé sur votre ordinateur
   - Téléchargez depuis : https://nodejs.org/
   - Vérifiez l'installation : `node --version` et `npm --version`

## 🚀 Étapes d'installation

### Étape 1 : Installer Firebase CLI

Ouvrez un terminal (PowerShell ou CMD) et exécutez :

```bash
npm install -g firebase-tools
```

### Étape 2 : Se connecter à Firebase

```bash
firebase login
```

Cela ouvrira votre navigateur pour vous connecter avec votre compte Google.

### Étape 3 : Initialiser Firebase dans votre projet

1. Naviguez vers le dossier de votre site :
   ```bash
   cd "c:\Users\zakaria\Desktop\Découverte\site web from 0"
   ```

2. Initialisez Firebase :
   ```bash
   firebase init hosting
   ```

3. Répondez aux questions :
   - **"What do you want to use as your public directory?"** → Tapez : `./` (point-slash)
   - **"Configure as a single-page app?"** → Tapez : `N` (Non)
   - **"Set up automatic builds and deploys with GitHub?"** → Tapez : `N` (Non)
   - **"File ./index.html already exists. Overwrite?"** → Tapez : `N` (Non)

### Étape 4 : Configurer firebase.json

Le fichier `firebase.json` devrait être créé. Vérifiez qu'il contient :

```json
{
  "hosting": {
    "public": "./",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**",
      "server.py",
      "demarrer.bat",
      "basket-chatbot.js"
    ],
    "rewrites": [
      {
        "source": "**",
        "destination": "/home.html"
      }
    ]
  }
}
```

### Étape 5 : Déployer votre site

```bash
firebase deploy --only hosting
```

### Étape 6 : Accéder à votre site

Après le déploiement, Firebase vous donnera une URL comme :
```
https://votre-projet-id.web.app
```

Vous pouvez aussi la trouver dans la [Console Firebase](https://console.firebase.google.com/)

## 🔧 Configuration personnalisée

### Changer le nom de votre projet Firebase

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Créez un nouveau projet ou sélectionnez-en un
3. Notez l'ID du projet
4. Dans votre terminal :
   ```bash
   firebase use --add
   ```
5. Sélectionnez votre projet

### Déployer uniquement les fichiers nécessaires

Le fichier `.firebaserc` et `firebase.json` sont créés automatiquement. Le chatbot est déjà exclu dans la configuration.

## 📝 Commandes utiles

- **Voir les projets Firebase** : `firebase projects:list`
- **Déployer** : `firebase deploy --only hosting`
- **Voir l'historique des déploiements** : `firebase hosting:channel:list`
- **Déployer sur un canal de preview** : `firebase hosting:channel:deploy preview`

## ⚠️ Notes importantes

1. **Le chatbot ne fonctionnera pas** sur Firebase car il nécessite Ollama en local
2. Le chatbot est désactivé dans la version hébergée (voir `home.html` sans le script)
3. Firebase Hosting est **gratuit** avec :
   - 10 Go de stockage
   - 360 MB/jour de bande passante
   - SSL automatique (HTTPS)

## 🆘 Dépannage

**Erreur "firebase: command not found"**
- Réinstallez Firebase CLI : `npm install -g firebase-tools`

**Erreur de permissions**
- Vérifiez que vous êtes connecté : `firebase login`

**Erreur lors du déploiement**
- Vérifiez que vous êtes dans le bon dossier
- Vérifiez que `firebase.json` existe

## 🔗 Liens utiles

- [Documentation Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Console Firebase](https://console.firebase.google.com/)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)
