# 🔧 Déploiement de Firebase Functions pour le Chatbot

Ce guide explique comment déployer une Firebase Function pour contourner les restrictions CORS de l'API Hugging Face.

## 📋 Prérequis

1. Firebase CLI installé (déjà fait si vous avez déployé le site)
2. Node.js installé (version 18 ou supérieure)
3. Compte Firebase avec le projet configuré

## 🚀 Étapes de déploiement

### 1. Activer Firebase Functions

1. Allez sur [Firebase Console](https://console.firebase.google.com/)
2. Sélectionnez votre projet `basket-5540f`
3. Allez dans **Functions** dans le menu de gauche
4. Cliquez sur **Commencer** si ce n'est pas encore activé
5. Acceptez les conditions (gratuit jusqu'à 2M invocations/mois)

### 2. Installer les dépendances

Ouvrez un terminal dans le dossier de votre site et exécutez :

```bash
cd functions
npm install
```

### 3. Déployer la fonction

```bash
firebase deploy --only functions
```

### 4. Récupérer l'URL de la fonction

Après le déploiement, Firebase vous donnera une URL comme :
```
https://us-central1-basket-5540f.cloudfunctions.net/chatbotProxy
```

### 5. Mettre à jour le code

Dans `index.html`, ligne ~270, remplacez :
```javascript
const FUNCTION_URL = 'https://us-central1-basket-5540f.cloudfunctions.net/chatbotProxy';
```

Par l'URL exacte que Firebase vous a donnée.

### 6. Redéployer le site

```bash
cd ..
firebase deploy --only hosting
```

## ⚠️ Notes importantes

- Les Firebase Functions sont **gratuites** jusqu'à 2 millions d'invocations/mois
- La première invocation peut prendre 10-30 secondes (cold start)
- Les invocations suivantes sont beaucoup plus rapides
- Assurez-vous que votre projet Firebase a le plan Blaze activé (gratuit avec limites)

## 🔄 Alternative rapide (sans Functions)

Si vous ne voulez pas déployer de Functions, vous pouvez :
1. Utiliser une API alternative qui supporte CORS (Together AI, Replicate, etc.)
2. Utiliser un service proxy CORS payant
3. Héberger votre propre proxy

---

**Une fois la fonction déployée, le chatbot fonctionnera sans problème CORS ! 🎉**
