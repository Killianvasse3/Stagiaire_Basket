# 🚀 Guide d'hébergement sur Firebase Hosting

Guide complet pour héberger votre site web de basket sur Firebase Hosting (sans le chatbot).

## 📋 Prérequis

1. **Compte Google** (gratuit)
2. **Node.js** installé
   - Téléchargez : https://nodejs.org/
   - Vérifiez : `node --version` et `npm --version` dans un terminal

## 🔧 Installation et Configuration

### Étape 1 : Installer Firebase CLI

Ouvrez PowerShell ou CMD et exécutez :

```bash
npm install -g firebase-tools
```

Attendez la fin de l'installation.

### Étape 2 : Se connecter à Firebase

```bash
firebase login
```

Cela ouvrira votre navigateur pour vous connecter avec votre compte Google. Acceptez les permissions.

### Étape 3 : Créer un projet Firebase

1. Allez sur https://console.firebase.google.com/
2. Cliquez sur **"Ajouter un projet"** ou **"Add project"**
3. Donnez un nom à votre projet (ex: "site-basket")
4. Désactivez Google Analytics (optionnel)
5. Cliquez sur **"Créer le projet"**

### Étape 4 : Initialiser Firebase dans votre dossier

1. Ouvrez un terminal dans le dossier de votre site :
   ```bash
   cd "c:\Users\zakaria\Desktop\Découverte\site web from 0"
   ```

2. Initialisez Firebase Hosting :
   ```bash
   firebase init hosting
   ```

3. Répondez aux questions :
   - **"Which Firebase features do you want to set up?"** → Sélectionnez `Hosting` avec la barre d'espace, puis Entrée
   - **"Please select an option:"** → Choisissez `Use an existing project`
   - **"Select a default Firebase project:"** → Sélectionnez le projet que vous venez de créer
   - **"What do you want to use as your public directory?"** → Tapez : `.` (point seul) puis Entrée
   - **"Configure as a single-page app (rewrite all urls to /index.html)?"** → Tapez : `N` puis Entrée
   - **"Set up automatic builds and deploys with GitHub?"** → Tapez : `N` puis Entrée
   - **"File firebase.json already exists. Overwrite?"** → Tapez : `N` puis Entrée (si le fichier existe déjà)

### Étape 5 : Vérifier la configuration

Le fichier `firebase.json` devrait être créé. Il est déjà configuré pour votre site.

### Étape 6 : Déployer votre site

```bash
firebase deploy --only hosting
```

Attendez la fin du déploiement. Firebase vous donnera une URL comme :
```
https://votre-projet-id.web.app
```

## ✅ Votre site est en ligne !

Vous pouvez maintenant accéder à votre site via l'URL fournie par Firebase.

## 🔄 Mettre à jour votre site

Chaque fois que vous modifiez votre site, redéployez avec :

```bash
firebase deploy --only hosting
```

## 📝 Commandes utiles

| Commande | Description |
|---------|-------------|
| `firebase login` | Se connecter à Firebase |
| `firebase logout` | Se déconnecter |
| `firebase projects:list` | Voir vos projets |
| `firebase use --add` | Changer de projet |
| `firebase deploy --only hosting` | Déployer le site |
| `firebase hosting:channel:deploy preview` | Créer un canal de preview |

## ⚙️ Configuration personnalisée

### Changer le nom de domaine personnalisé

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Sélectionnez votre projet
3. Allez dans **Hosting**
4. Cliquez sur **"Ajouter un domaine personnalisé"**
5. Suivez les instructions

### Voir les statistiques

Dans la console Firebase, section **Hosting**, vous pouvez voir :
- Le nombre de vues
- La bande passante utilisée
- L'historique des déploiements

## ⚠️ Notes importantes

1. **Le chatbot ne fonctionnera pas** sur Firebase car il nécessite Ollama en local
2. Le chatbot est désactivé dans la version hébergée (le script n'est pas chargé)
3. Firebase Hosting est **gratuit** avec :
   - 10 Go de stockage
   - 360 MB/jour de bande passante
   - SSL automatique (HTTPS)
   - CDN global

## 🆘 Dépannage

### Erreur "firebase: command not found"
```bash
npm install -g firebase-tools
```

### Erreur "You're not logged in"
```bash
firebase login
```

### Erreur lors du déploiement
- Vérifiez que vous êtes dans le bon dossier
- Vérifiez que `firebase.json` existe
- Vérifiez votre connexion internet

### Le site ne s'affiche pas correctement
- Vérifiez que tous les fichiers CSS et JS sont présents
- Vérifiez la console du navigateur pour les erreurs
- Assurez-vous que les chemins des fichiers sont corrects

## 🔗 Liens utiles

- [Console Firebase](https://console.firebase.google.com/)
- [Documentation Firebase Hosting](https://firebase.google.com/docs/hosting)
- [Firebase CLI Reference](https://firebase.google.com/docs/cli)

## 💡 Astuces

- Utilisez `firebase hosting:channel:deploy preview` pour tester avant de déployer en production
- Configurez un domaine personnalisé pour un nom plus professionnel
- Activez la compression dans Firebase pour améliorer les performances

---

**Bon déploiement ! 🎉**
