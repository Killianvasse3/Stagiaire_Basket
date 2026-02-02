const functions = require('firebase-functions');
const fetch = require('node-fetch');

// Proxy pour l'API Hugging Face (contourne CORS)
exports.chatbotProxy = functions.https.onRequest(async (req, res) => {
  // Configurer CORS
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Gérer les requêtes OPTIONS (preflight)
  if (req.method === 'OPTIONS') {
    res.status(204).send('');
    return;
  }

  // Vérifier que c'est une requête POST
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/meta-llama/Llama-3.2-3B-Instruct';
    const apiKey = req.body.apiKey || (req.headers.authorization && req.headers.authorization.replace('Bearer ', ''));

    if (!apiKey) {
      res.status(401).json({ error: 'API key required' });
      return;
    }

    const requestData = req.body.data || req.body;

    // Faire la requête vers Hugging Face
    const response = await fetch(HUGGINGFACE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestData)
    });

    const data = await response.json();
    res.status(response.status).json(data);

  } catch (error) {
    console.error('Erreur proxy:', error);
    res.status(500).json({ error: error.message });
  }
});
