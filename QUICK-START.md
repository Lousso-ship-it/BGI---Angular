# 🚀 Démarrage Rapide - Financial Dashboard

## Vue d'ensemble

L'application a été **complètement transformée** de Next.js/React vers **Angular + Vite** (frontend) et **FastAPI** (backend).

## 🎯 Démarrage en 1 commande

### Windows (PowerShell)
```powershell
.\start-all.ps1
```

### Linux/Mac (Bash)  
```bash
./start-all.sh
```

## 📋 Prérequis
- **Python 3.8+** 
- **Node.js 18+**
- **npm** ou **pnpm**

## 🌐 URLs d'accès

Une fois démarré, accédez à :
- **Application:** http://localhost:4200
- **API Backend:** http://localhost:8000  
- **Documentation API:** http://localhost:8000/docs

## 🧪 Test rapide de l'API

```bash
python test-api.py
```

## 📁 Structure du projet

```
├── backend/              # API FastAPI 
│   ├── main.py          # Application principale
│   └── start.py         # Script de démarrage
├── frontend/             # Application Angular
│   ├── src/app/         # Code source Angular
│   ├── package.json     # Dépendances Node.js
│   └── vite.config.ts   # Configuration Vite
├── *.csv                # Données CSV intégrées
├── requirements.txt     # Dépendances Python
└── start-all.*          # Scripts de démarrage
```

## 🔧 Développement manuel

### Backend seulement
```bash
cd backend
python start.py
```

### Frontend seulement  
```bash
cd frontend
npm install  # première fois
npm run dev
```

## 📊 Données disponibles

L'API utilise automatiquement ces fichiers CSV :
- **Indicateurs FMI** (`imf_indicators.csv`)
- **Indicateurs Banque Mondiale** (`wb_indicators.csv`) 
- **Données d'entreprises** (`corp_*.csv`)
- **Données de marché** (`market_data_*.csv`)

## 🎨 Fonctionnalités

### 🔍 Explorer
- Recherche d'indicateurs économiques/financiers
- Filtres par catégorie
- Système de favoris
- Indicateurs populaires

### 📊 Monitor  
- Création de widgets personnalisés
- Constructeur de tableaux de bord
- Support Python/API/CSV/Database
- Visualisations interactives

### 💻 Terminal
- Interface en ligne de commande
- Commandes financières intégrées
- Recherche rapide

## 🔗 Endpoints API principaux

- `GET /api/indicators?q=<query>` - Recherche d'indicateurs
- `GET /api/financial/<symbol>` - Données financières
- `GET /api/companies` - Liste des entreprises  
- `GET /api/search?q=<query>` - Recherche globale

## 🆘 Dépannage

**Problème de port :**
- Backend: Changez le port dans `backend/start.py`
- Frontend: Changez le port dans `frontend/vite.config.ts`

**Erreur de dépendances :**
```bash
# Python
pip install -r requirements.txt

# Node.js
cd frontend && npm install
```

**API non accessible :**
- Vérifiez que le backend est démarré
- Testez avec `python test-api.py`

## 📚 En savoir plus

Consultez le [README-NEW-STACK.md](README-NEW-STACK.md) pour une documentation complète.

---

🎉 **Votre application Financial Dashboard est prête !**
