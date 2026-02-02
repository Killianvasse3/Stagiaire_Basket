// Configuration
const OLLAMA_API_URL = '/api/chat';  // Utilise le proxy du serveur
const MODEL_NAME = 'llama3.2';

// Éléments DOM
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');
const clearButton = document.getElementById('clearButton');
const statusDot = document.getElementById('statusDot');
const statusText = document.getElementById('statusText');

// Historique de conversation
let conversationHistory = [];

// Initialisation
document.addEventListener('DOMContentLoaded', () => {
    checkOllamaConnection();
    setupEventListeners();
    autoResizeTextarea();
});

// Configuration des événements
function setupEventListeners() {
    sendButton.addEventListener('click', sendMessage);
    clearButton.addEventListener('click', clearHistory);
    
    userInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    userInput.addEventListener('input', autoResizeTextarea);
}

// Redimensionnement automatique du textarea
function autoResizeTextarea() {
    userInput.style.height = 'auto';
    userInput.style.height = Math.min(userInput.scrollHeight, 150) + 'px';
}

// Vérifier la connexion à Ollama
async function checkOllamaConnection() {
    try {
        const response = await fetch('/api/tags', {
            method: 'GET',
        });
        
        if (response.ok) {
            updateStatus('ready', 'Prêt');
        } else {
            updateStatus('error', 'Erreur de connexion');
        }
    } catch (error) {
        updateStatus('error', 'Ollama non disponible');
        console.error('Erreur de connexion à Ollama:', error);
    }
}

// Mettre à jour le statut
function updateStatus(status, text) {
    statusDot.className = 'status-dot';
    if (status === 'ready') {
        statusDot.classList.add('ready');
    } else if (status === 'connecting') {
        statusDot.classList.add('connecting');
    } else if (status === 'error') {
        statusDot.classList.add('error');
    }
    statusText.textContent = text;
}

// Envoyer un message
async function sendMessage() {
    const message = userInput.value.trim();
    
    if (!message) {
        return;
    }

    // Désactiver l'input pendant l'envoi
    userInput.disabled = true;
    sendButton.disabled = true;

    // Ajouter le message de l'utilisateur
    addMessage('user', message);
    userInput.value = '';
    autoResizeTextarea();

    // Ajouter le message à l'historique
    conversationHistory.push({
        role: 'user',
        content: message
    });

    // Afficher l'indicateur de chargement
    const loadingMessage = addMessage('bot', '', true);

    // Mettre à jour le statut
    updateStatus('connecting', 'En cours...');

    try {
        // Envoyer la requête à Ollama
        const response = await fetch(OLLAMA_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: MODEL_NAME,
                messages: conversationHistory,
                stream: false
            })
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Supprimer le message de chargement
        loadingMessage.remove();

        // Ajouter la réponse du bot
        const botResponse = data.message.content;
        addMessage('bot', botResponse);

        // Ajouter la réponse à l'historique
        conversationHistory.push({
            role: 'assistant',
            content: botResponse
        });

        updateStatus('ready', 'Prêt');

    } catch (error) {
        // Supprimer le message de chargement
        loadingMessage.remove();

        // Afficher un message d'erreur
        addMessage('bot', `❌ Erreur: ${error.message}\n\nAssurez-vous qu'Ollama est en cours d'exécution et que le modèle ${MODEL_NAME} est installé.`, false, true);
        
        updateStatus('error', 'Erreur');
        console.error('Erreur lors de l\'envoi du message:', error);
    } finally {
        // Réactiver l'input
        userInput.disabled = false;
        sendButton.disabled = false;
        userInput.focus();
    }
}

// Ajouter un message à la conversation
function addMessage(role, content, isLoading = false, isError = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}-message`;
    
    if (isLoading) {
        messageDiv.classList.add('loading');
    }

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? '👤' : '🤖';

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    
    if (isLoading) {
        messageContent.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
    } else {
        if (isError) {
            messageContent.classList.add('error-message');
        }
        const paragraph = document.createElement('p');
        paragraph.textContent = content;
        messageContent.appendChild(paragraph);
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);

    // Faire défiler vers le bas
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageDiv;
}

// Effacer l'historique
function clearHistory() {
    if (confirm('Êtes-vous sûr de vouloir effacer toute la conversation ?')) {
        conversationHistory = [];
        chatMessages.innerHTML = `
            <div class="message bot-message">
                <div class="message-avatar">🤖</div>
                <div class="message-content">
                    <p>Bonjour ! Je suis Llama 3.2. Comment puis-je vous aider aujourd'hui ?</p>
                </div>
            </div>
        `;
    }
}
