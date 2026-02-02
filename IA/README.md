# Interface de Chat avec Ollama - Llama 3.2

Interface web simple et élégante pour discuter avec le modèle Llama 3.2 via Ollama.

## 🚀 Démarrage rapide

### Prérequis
- Python 3.x installé (généralement déjà installé sur Windows)
- Ollama installé et en cours d'exécution
- Le modèle `llama3.2` installé dans Ollama

### Installation du modèle Ollama
Si vous n'avez pas encore installé le modèle, exécutez dans votre terminal :
```bash
ollama pull llama3.2
```

### Lancer le serveur

1. Ouvrez un terminal dans le dossier `IA`
2. Exécutez la commande :
   ```bash
   python server.py
   ```
   
   Ou si `python` ne fonctionne pas :
   ```bash
   python3 server.py
   ```

3. Le serveur démarrera sur `http://localhost:8000`

4. Ouvrez votre navigateur et allez sur : **http://localhost:8000**

5. Commencez à chatter avec Llama 3.2 ! 🤖

### Arrêter le serveur
Appuyez sur `Ctrl+C` dans le terminal où le serveur tourne.

## 📁 Structure des fichiers

- `index.html` - Interface utilisateur
- `style.css` - Styles et design
- `script.js` - Logique JavaScript pour la communication avec Ollama
- `server.py` - Serveur Python qui sert les fichiers et fait office de proxy

## ⚙️ Configuration

Le serveur utilise le port **8000** par défaut. Si ce port est déjà utilisé, vous pouvez modifier la variable `PORT` dans `server.py`.

L'URL d'Ollama est configurée sur `http://localhost:11434` (port par défaut d'Ollama). Si vous utilisez un autre port, modifiez la variable `OLLAMA_URL` dans `server.py`.

## 🎨 Fonctionnalités

- ✅ Interface moderne et responsive
- ✅ Historique de conversation
- ✅ Indicateur de statut de connexion
- ✅ Gestion des erreurs
- ✅ Animation de chargement
- ✅ Support mobile

## 🔧 Dépannage

**Erreur "Ollama non disponible"**
- Vérifiez qu'Ollama est bien en cours d'exécution
- Vérifiez que le modèle `llama3.2` est installé : `ollama list`

**Le serveur ne démarre pas**
- Vérifiez que Python est installé : `python --version`
- Vérifiez que le port 8000 n'est pas déjà utilisé

**Erreur de connexion**
- Assurez-vous qu'Ollama tourne sur le port 11434
- Vérifiez que le firewall ne bloque pas les connexions
