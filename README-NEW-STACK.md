# Financial Dashboard - Angular + FastAPI

Cette application a été transformée de Next.js/React vers Angular + Vite (frontend) et FastAPI (backend).

## Architecture

```
├── backend/          # API FastAPI
├── frontend/         # Application Angular avec Vite
├── *.csv            # Fichiers de données CSV
└── requirements.txt  # Dépendances Python
```

## Fonctionnalités

### Backend FastAPI
- **API RESTful** pour servir les données financières et économiques
- **Intégration CSV** automatique des fichiers de données
- **Endpoints disponibles:**
  - `/api/indicators?q=<query>` - Recherche d'indicateurs
  - `/api/financial/<symbol>` - Données financières par symbole
  - `/api/chart/<symbol>` - Données de graphique
  - `/api/companies` - Liste des entreprises
  - `/api/company/<ticker>` - Informations entreprise
  - `/api/search?q=<query>` - Recherche globale

### Frontend Angular
- **Angular 17** avec architecture standalone components
- **Vite** pour un développement rapide et moderne
- **Bootstrap 5** pour l'interface utilisateur
- **Trois modules principaux:**
  - **Explorer** - Recherche d'indicateurs économiques/financiers
  - **Monitor** - Création de widgets et dashboards
  - **Terminal** - Interface en ligne de commande

## Installation et démarrage

### Prérequis
- Python 3.8+
- Node.js 18+
- npm ou pnpm

### Backend (FastAPI)

1. Installer les dépendances Python:
```bash
pip install -r requirements.txt
```

2. Démarrer le serveur:
```bash
cd backend
python start.py
```

Le backend sera disponible sur `http://localhost:8000`

### Frontend (Angular + Vite)

1. Aller dans le dossier frontend:
```bash
cd frontend
```

2. Installer les dépendances:
```bash
npm install
```

3. Démarrer le serveur de développement:
```bash
npm run dev
# ou utiliser le script
chmod +x start-dev.sh
./start-dev.sh
```

Le frontend sera disponible sur `http://localhost:4200`

## Données CSV Intégrées

L'application utilise automatiquement ces fichiers CSV:
- `imf_indicators.csv` - Indicateurs du FMI
- `wb_indicators.csv` - Indicateurs de la Banque Mondiale
- `corp_info_*.csv` - Informations des entreprises
- `corp_analyst_*.csv` - Données d'analystes
- `corp_balance_sheet_*.csv` - Bilans
- `corp_cashflow_*.csv` - Flux de trésorerie
- `corp_income_statement_*.csv` - Comptes de résultat
- `corp_trading_metrics_*.csv` - Métriques de trading
- `corp_valuation_data_*.csv` - Données de valorisation
- `market_data_*.csv` - Données de marché

## API Documentation

Une fois le backend démarré, la documentation interactive est disponible sur:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Développement

### Structure du projet

**Backend:**
- `main.py` - Application FastAPI principale
- `start.py` - Script de démarrage

**Frontend:**
- `src/app/app.component.ts` - Composant principal
- `src/app/services/api.service.ts` - Service API
- `src/app/components/` - Composants de l'application
  - `explorer/` - Module de recherche
  - `monitor/` - Module de monitoring
  - `terminal/` - Module terminal

### Ajout de nouvelles fonctionnalités

1. **Nouveau endpoint backend:**
   - Ajouter la route dans `backend/main.py`
   - Définir le modèle Pydantic si nécessaire

2. **Nouvelle page frontend:**
   - Créer un composant dans `src/app/components/`
   - Ajouter la route dans `src/app/app.routes.ts`
   - Importer et utiliser le service API

### Scripts utiles

**Backend:**
```bash
# Démarrer en mode développement
cd backend && python start.py

# Voir les logs
cd backend && python -m uvicorn main:app --reload --log-level info
```

**Frontend:**
```bash
# Démarrage rapide
cd frontend && npm run dev

# Build production
cd frontend && npm run build

# Tests
cd frontend && npm run test
```

## Migration des anciennes fonctionnalités

✅ **Terminé:**
- Recherche d'indicateurs économiques
- Interface de navigation
- Widgets et dashboards (UI)
- Terminal basique
- Intégration des données CSV

🔄 **En cours:**
- Graphiques interactifs (Chart.js)
- Persistance des favoris
- Authentification utilisateur

🏗️ **À venir:**
- Notifications en temps réel
- Export de données
- Thèmes personnalisés

## Avantages de la nouvelle stack

- **Performance:** Vite + Angular 17 pour un développement ultra-rapide
- **Type Safety:** TypeScript côté frontend et backend
- **API moderne:** FastAPI avec génération automatique de documentation
- **Modulaire:** Architecture components standalone Angular
- **Maintenabilité:** Code plus propre et séparé frontend/backend
- **Évolutivité:** Architecture scalable pour futures fonctionnalités
