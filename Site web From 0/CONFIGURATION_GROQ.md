# 🚀 Configuration Groq API (100% Gratuit, Open Source)

Groq est une solution **complètement gratuite** et **open source** qui ne demande **PAS de carte de crédit**.

## 📝 Étapes de Configuration

### 1. Créer un compte Groq (Gratuit)

1. Allez sur **https://console.groq.com**
2. Cliquez sur **"Sign Up"** ou **"Get Started"**
3. Inscrivez-vous avec votre email ou GitHub
4. **Aucune carte de crédit n'est requise !** ✅

### 2. Obtenir votre clé API

1. Une fois connecté, allez dans **"API Keys"** dans le menu
2. Cliquez sur **"Create API Key"**
3. Donnez un nom à votre clé (ex: "Basket Chatbot")
4. **Copiez la clé API** (elle commence par `gsk_...`)

### 3. Configurer le chatbot

1. Ouvrez le fichier `index.html`
2. Trouvez la ligne avec `const GROQ_API_KEY = 'VOTRE_CLE_GROQ';`
3. Remplacez `'VOTRE_CLE_GROQ'` par votre clé API Groq :

```javascript
const GROQ_API_KEY = 'gsk_votre_cle_api_ici';
```

### 4. Déployer

```bash
firebase deploy --only hosting
```

## ✅ Avantages de Groq

- ✅ **100% Gratuit** - Pas de carte de crédit requise
- ✅ **Open Source** - Basé sur des modèles open source
- ✅ **Support CORS natif** - Fonctionne directement depuis le navigateur
- ✅ **Très rapide** - Inférence ultra-rapide (~500 tokens/seconde)
- ✅ **Llama 3.2** - Supporte le modèle Llama 3.2 3B Instruct
- ✅ **Limites généreuses** - Des milliers de tokens par minute

## 🔍 Modèles disponibles

Groq supporte plusieurs modèles Llama :
- `llama-3.2-3b-preview` (utilisé par défaut - Llama 3.2)
- `llama-3.2-1b-preview` (version plus petite)
- `llama-3.1-8b-instruct` (Llama 3.1, 8B)
- `llama-3.1-70b-instruct` (Llama 3.1, 70B)
- `llama-3.1-405b` (Llama 3.1, 405B - très puissant)

Pour changer de modèle, modifiez la ligne dans `index.html` :
```javascript
model: 'llama-3.2-3b-preview', // Changez ici
```

## ⚠️ Limites du plan gratuit

- Limites de taux par minute (généralement très généreuses)
- Consultez votre page de limites dans la console Groq pour voir vos quotas exacts

## 🆘 Aide

Si vous rencontrez des problèmes :
1. Vérifiez que votre clé API est correcte
2. Vérifiez vos limites sur https://console.groq.com
3. Consultez la documentation : https://console.groq.com/docs

---

**C'est tout ! Votre chatbot est maintenant 100% gratuit et open source ! 🎉**
