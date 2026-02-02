#!/usr/bin/env python3
"""
Serveur simple pour le site web de basket
Sert les fichiers statiques et fait office de proxy pour l'API Ollama
"""

import http.server
import socketserver
import urllib.request
import urllib.parse
import json
import os
from pathlib import Path

PORT = 8080
OLLAMA_URL = "http://localhost:11434"

class OllamaProxyHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=os.path.dirname(os.path.abspath(__file__)), **kwargs)
    
    def do_GET(self):
        # Si c'est une requête vers l'API Ollama, faire le proxy
        if self.path.startswith('/api/'):
            self.proxy_to_ollama()
        else:
            # Sinon, servir les fichiers statiques normalement
            super().do_GET()
    
    def do_POST(self):
        # Si c'est une requête vers l'API Ollama, faire le proxy
        if self.path.startswith('/api/'):
            self.proxy_to_ollama()
        else:
            super().do_POST()
    
    def proxy_to_ollama(self):
        """Fait office de proxy pour les requêtes vers Ollama"""
        try:
            # Construire l'URL complète vers Ollama
            ollama_path = self.path
            url = f"{OLLAMA_URL}{ollama_path}"
            
            # Lire le corps de la requête si c'est un POST
            data = None
            if self.command == 'POST':
                content_length = int(self.headers.get('Content-Length', 0))
                if content_length > 0:
                    data = self.rfile.read(content_length)
            
            # Créer la requête vers Ollama
            req = urllib.request.Request(url, data=data)
            
            # Copier les en-têtes importants
            for header in ['Content-Type']:
                if header in self.headers:
                    req.add_header(header, self.headers[header])
            
            # Faire la requête vers Ollama
            with urllib.request.urlopen(req) as response:
                # Lire la réponse
                response_data = response.read()
                
                # Envoyer la réponse au client
                self.send_response(response.status)
                
                # Copier les en-têtes de réponse
                for header, value in response.headers.items():
                    if header.lower() not in ['connection', 'transfer-encoding']:
                        self.send_header(header, value)
                
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                self.end_headers()
                self.wfile.write(response_data)
                
        except urllib.error.URLError as e:
            # Erreur de connexion à Ollama
            self.send_response(502)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            error_response = json.dumps({
                'error': 'Impossible de se connecter à Ollama',
                'message': str(e)
            })
            self.wfile.write(error_response.encode())
        except Exception as e:
            # Autre erreur
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            error_response = json.dumps({
                'error': 'Erreur serveur',
                'message': str(e)
            })
            self.wfile.write(error_response.encode())
    
    def do_OPTIONS(self):
        """Gérer les requêtes OPTIONS pour CORS"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def log_message(self, format, *args):
        """Personnaliser les messages de log"""
        print(f"[{self.address_string()}] {format % args}")

if __name__ == "__main__":
    with socketserver.TCPServer(("", PORT), OllamaProxyHandler) as httpd:
        print(f"🚀 Serveur démarré sur http://localhost:{PORT}")
        print(f"📁 Servant les fichiers depuis: {os.path.dirname(os.path.abspath(__file__))}")
        print(f"🔗 Proxy Ollama vers: {OLLAMA_URL}")
        print(f"\n💡 Ouvrez votre navigateur sur: http://localhost:{PORT}/home.html")
        print("   Appuyez sur Ctrl+C pour arrêter le serveur\n")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Serveur arrêté")
