# 🔑 Configuration de l'API Hugging Face pour le Chatbot

Ce guide vous explique comment obtenir et configurer votre clé API Hugging Face pour activer le chatbot sur votre site hébergé.

## 📋 Étapes pour obtenir votre clé API

### 1. Créer un compte Hugging Face

1. Allez sur https://huggingface.co/join
2. Créez un compte gratuit (c'est gratuit !)
3. Vérifiez votre email

### 2. Obtenir votre clé API

1. Connectez-vous à votre compte Hugging Face
2. Allez sur https://huggingface.co/settings/tokens
3. Cliquez sur **"New token"**
4. Donnez un nom à votre token (ex: "chatbot-basket")
5. Sélectionnez le type : **"Read"** (lecture seule suffit)
6. Cliquez sur **"Generate token"**
7. **⚠️ IMPORTANT** : Copiez immédiatement votre token, vous ne pourrez plus le voir après !

### 3. Configurer la clé dans votre code

1. Ouvrez le fichier `basket-chatbot.js`
2. Trouvez la ligne :
   ```javascript
   const HUGGINGFACE_API_KEY = 'VOTRE_CLE_API';
   ```
3. Remplacez `'VOTRE_CLE_API'` par votre clé API entre guillemets :
   ```javascript
   const HUGGINGFACE_API_KEY = 'hf_votre_cle_api_ici';
   ```
4. Sauvegardez le fichier

### 4. Redéployer sur Firebase

```bash
firebase deploy --only hosting
```

## ⚠️ Sécurité importante

**NE PARTAGEZ JAMAIS VOTRE CLÉ API !**

- Ne commitez pas votre clé API dans Git
- Ne la partagez pas publiquement
- Si votre clé est compromise, supprimez-la et créez-en une nouvelle

### Option : Utiliser des variables d'environnement (avancé)

Pour plus de sécurité, vous pouvez utiliser Firebase Functions pour masquer votre clé API côté serveur. Contactez-moi si vous voulez cette solution.

## 🎯 Modèle utilisé

Le chatbot utilise le modèle **Llama-3.2-3B-Instruct** de Meta via l'API Hugging Face.

## 📊 Limitations du plan gratuit

- **Gratuit** : Jusqu'à 1000 requêtes/mois
- **Latence** : Le modèle peut prendre quelques secondes à démarrer lors de la première requête
- **Rate limiting** : Limite de requêtes par minute

## 🔧 Dépannage

### Erreur "Clé API invalide"
- Vérifiez que vous avez bien copié toute la clé
- Vérifiez qu'il n'y a pas d'espaces avant/après
- Vérifiez que les guillemets sont corrects

### Erreur "Model is currently loading"
- Le modèle est en train de démarrer (première requête)
- Attendez 10-20 secondes et réessayez
- C'est normal pour le plan gratuit

### Erreur "Rate limit exceeded"
- Vous avez dépassé la limite de requêtes
- Attendez quelques minutes avant de réessayer
- Considérez passer à un plan payant si vous avez beaucoup de trafic

## 💡 Alternatives

Si vous avez besoin de plus de requêtes ou de meilleures performances :

1. **Hugging Face Pro** : Plan payant avec plus de requêtes
2. **Replicate API** : Alternative payante mais simple
3. **Firebase Functions** : Créer votre propre backend (plus complexe)

## 🔗 Liens utiles

- [Hugging Face](https://huggingface.co/)
- [Documentation API](https://huggingface.co/docs/api-inference/index)
- [Modèle Llama 3.2](https://huggingface.co/meta-llama/Llama-3.2-3B-Instruct)

---

**Une fois configuré, votre chatbot fonctionnera sur votre site hébergé ! 🎉**
