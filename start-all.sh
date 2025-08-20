#!/bin/bash

# Script Bash pour démarrer l'application complète Angular + FastAPI

echo "🚀 Démarrage de l'application Financial Dashboard"
echo "=========================================="

# Vérifier que Python est installé
if command -v python3 &> /dev/null; then
    echo "✅ Python trouvé: $(python3 --version)"
elif command -v python &> /dev/null; then
    echo "✅ Python trouvé: $(python --version)"
else
    echo "❌ Python n'est pas installé ou non accessible"
    echo "Veuillez installer Python 3.8+ depuis https://python.org"
    exit 1
fi

# Vérifier que Node.js est installé
if command -v node &> /dev/null; then
    echo "✅ Node.js trouvé: $(node --version)"
else
    echo "❌ Node.js n'est pas installé ou non accessible"
    echo "Veuillez installer Node.js 18+ depuis https://nodejs.org"
    exit 1
fi

# Installer les dépendances Python si nécessaire
if [ ! -d "backend/__pycache__" ]; then
    echo "📦 Installation des dépendances Python..."
    pip install -r requirements.txt
    if [ $? -ne 0 ]; then
        echo "❌ Erreur lors de l'installation des dépendances Python"
        exit 1
    fi
fi

# Installer les dépendances Node.js si nécessaire
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installation des dépendances Node.js..."
    cd frontend
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ Erreur lors de l'installation des dépendances Node.js"
        exit 1
    fi
    cd ..
fi

echo ""
echo "🔧 Démarrage des serveurs..."

# Créer des fichiers de log
mkdir -p logs

# Démarrer le backend FastAPI en arrière-plan
echo "🐍 Démarrage du backend FastAPI sur http://localhost:8000..."
cd backend
python start.py > ../logs/backend.log 2>&1 &
BACKEND_PID=$!
cd ..

# Attendre un peu pour laisser le backend démarrer
sleep 3

# Démarrer le frontend Angular en arrière-plan
echo "🅰️  Démarrage du frontend Angular sur http://localhost:4200..."
cd frontend
npm run dev > ../logs/frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ Application démarrée avec succès !"
echo ""
echo "📱 Frontend: http://localhost:4200"
echo "🔌 Backend API: http://localhost:8000"
echo "📖 Documentation API: http://localhost:8000/docs"
echo ""
echo "📋 Logs:"
echo "   Backend: logs/backend.log"
echo "   Frontend: logs/frontend.log"
echo ""
echo "Pour arrêter l'application, appuyez sur Ctrl+C"

# Fonction pour arrêter proprement les serveurs
cleanup() {
    echo ""
    echo "🛑 Arrêt des serveurs..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "✅ Serveurs arrêtés"
    exit 0
}

# Capturer Ctrl+C pour arrêter proprement
trap cleanup SIGINT SIGTERM

# Attendre que l'utilisateur arrête l'application
echo "Les serveurs sont en cours d'exécution. Appuyez sur Ctrl+C pour arrêter."
wait
