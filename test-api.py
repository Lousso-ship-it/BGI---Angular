#!/usr/bin/env python3
"""
Script de test pour l'API FastAPI
"""

import requests
import json
import sys

def test_api():
    base_url = "http://localhost:8000"
    
    print("🧪 Test de l'API FastAPI")
    print("=" * 40)
    
    # Test 1: Vérifier que l'API est accessible
    print("\n1. Test de la connexion à l'API...")
    try:
        response = requests.get(f"{base_url}/")
        if response.status_code == 200:
            print("✅ API accessible")
            print(f"   Réponse: {response.json()}")
        else:
            print(f"❌ API non accessible (code {response.status_code})")
            return False
    except requests.ConnectionError:
        print("❌ Impossible de se connecter à l'API")
        print("   Assurez-vous que le backend FastAPI est démarré")
        return False
    
    # Test 2: Recherche d'indicateurs
    print("\n2. Test de la recherche d'indicateurs...")
    try:
        response = requests.get(f"{base_url}/api/indicators?q=PIB")
        if response.status_code == 200:
            results = response.json()
            print(f"✅ Recherche réussie: {len(results)} résultats trouvés")
            if results:
                print(f"   Premier résultat: {results[0]['title']}")
        else:
            print(f"❌ Erreur dans la recherche (code {response.status_code})")
    except Exception as e:
        print(f"❌ Erreur: {e}")
    
    # Test 3: Données d'entreprises
    print("\n3. Test des données d'entreprises...")
    try:
        response = requests.get(f"{base_url}/api/companies?limit=5")
        if response.status_code == 200:
            companies = response.json()
            print(f"✅ Entreprises récupérées: {len(companies)}")
            if companies:
                print(f"   Première entreprise: {companies[0]['ticker']} - {companies[0].get('company_name', 'N/A')}")
        else:
            print(f"❌ Erreur dans la récupération des entreprises (code {response.status_code})")
    except Exception as e:
        print(f"❌ Erreur: {e}")
    
    # Test 4: Données financières (si disponibles)
    print("\n4. Test des données financières...")
    try:
        # Essayer avec AAPL
        response = requests.get(f"{base_url}/api/financial/AAPL")
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Données financières AAPL récupérées")
            print(f"   Prix: ${data.get('price', 'N/A')}")
        elif response.status_code == 404:
            print("⚠️  Symbole AAPL non trouvé dans les données")
        else:
            print(f"❌ Erreur (code {response.status_code})")
    except Exception as e:
        print(f"❌ Erreur: {e}")
    
    # Test 5: Recherche globale
    print("\n5. Test de la recherche globale...")
    try:
        response = requests.get(f"{base_url}/api/search?q=inflation")
        if response.status_code == 200:
            results = response.json()
            print("✅ Recherche globale réussie")
            print(f"   Indicateurs: {len(results.get('indicators', []))}")
            print(f"   Entreprises: {len(results.get('companies', []))}")
            print(f"   Symboles: {len(results.get('symbols', []))}")
        else:
            print(f"❌ Erreur dans la recherche globale (code {response.status_code})")
    except Exception as e:
        print(f"❌ Erreur: {e}")
    
    print("\n" + "=" * 40)
    print("✅ Tests terminés")
    print("\n📖 Documentation complète disponible sur: http://localhost:8000/docs")
    
    return True

if __name__ == "__main__":
    success = test_api()
    sys.exit(0 if success else 1)
