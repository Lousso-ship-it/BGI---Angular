#!/bin/bash

# Script de démarrage pour le développement Angular + Vite

echo "🚀 Démarrage du serveur de développement Angular..."

# Installer les dépendances si node_modules n'existe pas
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
fi

# Démarrer le serveur de développement avec Vite
echo "🔥 Démarrage du serveur Vite sur http://localhost:4200"
npm run dev
