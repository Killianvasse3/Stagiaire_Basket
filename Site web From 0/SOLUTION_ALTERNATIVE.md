# 🔄 Solutions Alternatives pour le Chatbot (sans Firebase Functions)

**✅ Solution actuelle : Groq API** (100% gratuit, open source, pas de carte de crédit)

Si vous souhaitez utiliser une autre solution, voici des alternatives :

## Option 1 : Utiliser Groq (Actuellement utilisé - Recommandé)

✅ **Déjà configuré dans votre code !**

Groq est gratuit, open source, et ne demande pas de carte de crédit. Voir `CONFIGURATION_GROQ.md` pour les instructions.

## Option 2 : Utiliser Together AI

Together AI offre une API gratuite avec support CORS pour Llama 3.2.

### Configuration :

1. Créez un compte sur https://together.ai
2. Obtenez votre clé API gratuite
3. Modifiez le code dans `index.html` :

```javascript
const TOGETHER_API_KEY = 'votre_cle_api';
const TOGETHER_API_URL = 'https://api.together.xyz/inference';

// Dans sendMessage, remplacez par :
const response = await fetch(TOGETHER_API_URL, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${TOGETHER_API_KEY}`
    },
    body: JSON.stringify({
        model: 'meta-llama/Llama-3.2-3B-Instruct',
        prompt: prompt,
        max_tokens: 500,
        temperature: 0.7
    })
});
```

## Option 3 : Utiliser Hugging Face (avec proxy)

Groq offre un accès gratuit et rapide à Llama 3.2 avec support CORS.

1. Créez un compte sur https://console.groq.com
2. Obtenez votre clé API
3. Utilisez l'endpoint : `https://api.groq.com/openai/v1/chat/completions`

## Option 4 : Créer un Proxy Simple (Node.js/Express)

Créez un serveur proxy simple avec Express :

```javascript
// server-proxy.js
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/chat', async (req, res) => {
  const response = await fetch('https://api-inference.huggingface.co/models/meta-llama/Llama-3.2-3B-Instruct', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${req.body.apiKey}`
    },
    body: JSON.stringify(req.body.data)
  });
  
  const data = await response.json();
  res.json(data);
});

app.listen(3000);
```

Déployez sur Heroku, Railway, ou Render (gratuit).

## Option 5 : Utiliser Replicate API

Replicate offre une API avec support CORS.

1. Créez un compte sur https://replicate.com
2. Utilisez leur API pour Llama 3.2

---

**✅ Solution actuelle : Groq API** - Déjà configuré et prêt à l'emploi ! Consultez `CONFIGURATION_GROQ.md` pour obtenir votre clé API gratuite.
