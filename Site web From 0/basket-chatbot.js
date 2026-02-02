// Configuration du Chatbot Expert Basket avec API Hugging Face
// IMPORTANT: Remplacez 'VOTRE_CLE_API' par votre clé API Hugging Face
// Obtenez votre clé gratuite sur: https://huggingface.co/settings/tokens

console.log('🚀 Script basket-chatbot.js chargé');

const HUGGINGFACE_API_KEY = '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'; // ⚠️ À REMPLACER
const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/meta-llama/Llama-3.2-3B-Instruct';

console.log('✅ Variables initialisées');

// Prompt système pour faire du chatbot un expert en basket
const SYSTEM_PROMPT = `Tu es un expert en basket-ball avec une connaissance approfondie de :
- L'histoire de la NBA et du basket-ball en général
- Les statistiques des joueurs (points, rebonds, passes, etc.)
- Les joueurs légendaires (Michael Jordan, LeBron James, Kobe Bryant, etc.)
- Les équipes NBA et leurs histoires
- Les règles du basket-ball
- Les techniques et stratégies de jeu
- Les records et accomplissements
- Les saisons et championnats NBA

Réponds toujours de manière détaillée, précise et passionnée sur le basket-ball. Utilise des statistiques réelles quand tu les connais. Sois enthousiaste mais professionnel.`;

// Éléments DOM (seront initialisés après le chargement du DOM)
let chatbotContainer;
let chatbotHeader;
let chatbotToggle;
let chatbotWindow;
let chatbotMessages;
let chatbotInput;
let chatbotSend;
let chatbotOpenBtn;

// État du chatbot
let isMinimized = false;
let conversationHistory = [];

// Fonction d'initialisation
function initChatbot() {
    console.log('🔄 initChatbot appelé');
    
    // Initialiser les éléments DOM
    chatbotContainer = document.getElementById('chatbotContainer');
    chatbotHeader = document.getElementById('chatbotHeader');
    chatbotToggle = document.getElementById('chatbotToggle');
    chatbotWindow = document.getElementById('chatbotWindow');
    chatbotMessages = document.getElementById('chatbotMessages');
    chatbotInput = document.getElementById('chatbotInput');
    chatbotSend = document.getElementById('chatbotSend');
    chatbotOpenBtn = document.getElementById('chatbotOpenBtn');
    
    console.log('Éléments DOM chargés:', {
        chatbotContainer: !!chatbotContainer,
        chatbotInput: !!chatbotInput,
        chatbotSend: !!chatbotSend,
        chatbotMessages: !!chatbotMessages
    });
    
    if (!chatbotSend || !chatbotInput || !chatbotMessages) {
        console.error('❌ Éléments essentiels manquants, réessai dans 100ms...');
        setTimeout(initChatbot, 100);
        return;
    }
    
    setupChatbot();
    checkAPIKey();
}

// Initialisation - plusieurs méthodes pour s'assurer que ça fonctionne
console.log('📋 État du document:', document.readyState);

if (document.readyState === 'loading') {
    console.log('⏳ DOM en cours de chargement, attente de DOMContentLoaded...');
    document.addEventListener('DOMContentLoaded', function() {
        console.log('✅ DOMContentLoaded déclenché');
        initChatbot();
    });
} else {
    // DOM déjà chargé
    console.log('✅ DOM déjà chargé, initialisation immédiate');
    initChatbot();
}

// Fallback - essayer aussi après un court délai
setTimeout(function() {
    if (!chatbotSend || !chatbotInput) {
        console.log('🔄 Fallback: réinitialisation après 500ms');
        initChatbot();
    }
}, 500);

// Vérifier si la clé API est configurée
function checkAPIKey() {
    if (HUGGINGFACE_API_KEY === 'VOTRE_CLE_API' || !HUGGINGFACE_API_KEY) {
        console.warn('⚠️ Clé API Hugging Face non configurée. Le chatbot ne fonctionnera pas.');
        // Attendre que chatbotMessages soit disponible
        if (chatbotMessages) {
            addMessage('bot', '⚠️ Configuration requise : Veuillez configurer votre clé API Hugging Face dans le fichier basket-chatbot.js pour utiliser le chatbot.', false, true);
        }
    }
}

// Configuration du chatbot
function setupChatbot() {
    // Vérifier que les éléments existent
    if (!chatbotSend || !chatbotInput || !chatbotToggle || !chatbotOpenBtn) {
        console.error('❌ Éléments du chatbot non trouvés dans le DOM');
        console.error('Éléments manquants:', {
            chatbotSend: !chatbotSend,
            chatbotInput: !chatbotInput,
            chatbotToggle: !chatbotToggle,
            chatbotOpenBtn: !chatbotOpenBtn
        });
        return;
    }

    // Fermer complètement le chatbot
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            // Cacher complètement le chatbot
            if (chatbotContainer) chatbotContainer.style.display = 'none';
            // Afficher le bouton pour rouvrir
            if (chatbotOpenBtn) chatbotOpenBtn.style.display = 'flex';
        });
    }

    // Rouvrir le chatbot
    if (chatbotOpenBtn) {
        chatbotOpenBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            // Afficher le chatbot
            if (chatbotContainer) chatbotContainer.style.display = 'flex';
            // Cacher le bouton pour rouvrir
            chatbotOpenBtn.style.display = 'none';
        });
    }

    // Envoyer message - méthode directe
    if (chatbotSend) {
        chatbotSend.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('✅ Bouton envoyé cliqué (onclick)');
            sendMessage();
            return false;
        };
        
        // Aussi avec addEventListener pour être sûr
        chatbotSend.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('✅ Bouton envoyé cliqué (addEventListener)');
            sendMessage();
            return false;
        }, false);
    }
    
    // Envoyer avec Enter
    if (chatbotInput) {
        chatbotInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                console.log('✅ Entrée pressée');
                sendMessage();
            }
        });

        // Auto-resize textarea
        chatbotInput.addEventListener('input', () => {
            chatbotInput.style.height = 'auto';
            chatbotInput.style.height = Math.min(chatbotInput.scrollHeight, 120) + 'px';
        });
    }

    console.log('✅ Chatbot configuré avec succès');
    console.log('Bouton envoyé:', chatbotSend);
    console.log('Input:', chatbotInput);
}

// Formater les messages pour l'API Hugging Face
function formatMessagesForAPI() {
    // Hugging Face utilise un format de prompt différent
    let prompt = SYSTEM_PROMPT + '\n\n';
    
    // Ajouter l'historique de conversation
    conversationHistory.forEach(msg => {
        if (msg.role === 'user') {
            prompt += `Utilisateur: ${msg.content}\n`;
        } else if (msg.role === 'assistant') {
            prompt += `Assistant: ${msg.content}\n`;
        }
    });
    
    prompt += 'Assistant:';
    return prompt;
}

// Envoyer un message - rendre accessible globalement
window.sendMessage = async function sendMessage() {
    console.log('🚀 sendMessage appelé');
    
    // Réinitialiser les références si nécessaire
    if (!chatbotInput) {
        chatbotInput = document.getElementById('chatbotInput');
    }
    if (!chatbotSend) {
        chatbotSend = document.getElementById('chatbotSend');
    }
    if (!chatbotMessages) {
        chatbotMessages = document.getElementById('chatbotMessages');
    }
    
    if (!chatbotInput) {
        console.error('❌ chatbotInput non trouvé');
        alert('Erreur: champ de saisie non trouvé');
        return;
    }
    
    const message = chatbotInput.value.trim();
    console.log('📝 Message:', message);
    
    if (!message) {
        console.log('⚠️ Message vide, ignoré');
        return;
    }

    // Vérifier la clé API
    if (HUGGINGFACE_API_KEY === 'VOTRE_CLE_API' || !HUGGINGFACE_API_KEY) {
        addMessage('bot', '❌ Erreur : Clé API non configurée. Veuillez configurer votre clé API Hugging Face dans le fichier basket-chatbot.js', false, true);
        return;
    }

    // Désactiver l'input
    chatbotInput.disabled = true;
    chatbotSend.disabled = true;

    // Ajouter le message de l'utilisateur
    addMessage('user', message);
    chatbotInput.value = '';
    chatbotInput.style.height = 'auto';

    // Ajouter le message utilisateur à l'historique
    conversationHistory.push({
        role: 'user',
        content: message
    });

    // Afficher l'indicateur de chargement
    const loadingMessage = addMessage('bot', '', true);

    try {
        // Formater le prompt pour Hugging Face
        const prompt = formatMessagesForAPI();

        // Envoyer la requête à l'API Hugging Face
        const response = await fetch(HUGGINGFACE_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${HUGGINGFACE_API_KEY}`
            },
            body: JSON.stringify({
                inputs: prompt,
                parameters: {
                    max_new_tokens: 500,
                    temperature: 0.7,
                    top_p: 0.9,
                    return_full_text: false
                }
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Supprimer le message de chargement
        loadingMessage.remove();

        // Extraire la réponse (format peut varier selon l'API)
        let botResponse;
        if (Array.isArray(data) && data[0] && data[0].generated_text) {
            botResponse = data[0].generated_text.trim();
        } else if (data.generated_text) {
            botResponse = data.generated_text.trim();
        } else if (typeof data === 'string') {
            botResponse = data.trim();
        } else {
            botResponse = JSON.stringify(data);
        }

        // Nettoyer la réponse (enlever le préfixe "Assistant:" si présent)
        botResponse = botResponse.replace(/^Assistant:\s*/i, '').trim();

        if (!botResponse) {
            throw new Error('Réponse vide de l\'API');
        }

        // Ajouter la réponse du bot
        addMessage('bot', botResponse);

        // Ajouter la réponse à l'historique
        conversationHistory.push({
            role: 'assistant',
            content: botResponse
        });

    } catch (error) {
        // Supprimer le message de chargement
        loadingMessage.remove();

        // Afficher un message d'erreur
        let errorMessage = `❌ Erreur: ${error.message}`;
        
        if (error.message.includes('401') || error.message.includes('Unauthorized')) {
            errorMessage = '❌ Clé API invalide. Vérifiez votre clé API Hugging Face.';
        } else if (error.message.includes('503') || error.message.includes('model is currently loading')) {
            errorMessage = '⏳ Le modèle est en cours de chargement. Veuillez réessayer dans quelques secondes.';
        } else if (error.message.includes('429') || error.message.includes('rate limit')) {
            errorMessage = '⏳ Trop de requêtes. Veuillez patienter quelques instants.';
        }
        
        addMessage('bot', errorMessage, false, true);
        
        console.error('Erreur lors de l\'envoi du message:', error);
    } finally {
        // Réactiver l'input
        chatbotInput.disabled = false;
        chatbotSend.disabled = false;
        chatbotInput.focus();
    }
}

// Ajouter un message à la conversation
function addMessage(role, content, isLoading = false, isError = false) {
    if (!chatbotMessages) {
        console.error('chatbotMessages non disponible');
        return null;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}-message`;
    
    if (isLoading) {
        messageDiv.classList.add('loading');
    }

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? '👤' : '🏀';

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
    chatbotMessages.appendChild(messageDiv);

    // Faire défiler vers le bas
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

    return messageDiv;
}
