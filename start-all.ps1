# Script PowerShell pour demarrer l application complete Angular + FastAPI

Write-Host 'Demarrage de l application Financial Dashboard' -ForegroundColor Cyan
Write-Host '==========================================' -ForegroundColor Cyan

# Verifier que Python est installe
try {
    $pythonVersion = python --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Python trouve: $pythonVersion" -ForegroundColor Green
    } else {
        throw "Python non trouve"
    }
} catch {
    Write-Host 'Python n est pas installe ou non accessible' -ForegroundColor Red
    Write-Host 'Veuillez installer Python 3.8+ depuis https://python.org' -ForegroundColor Yellow
    exit 1
}

# Verifier que Node.js est installe
try {
    $nodeVersion = node --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "Node.js trouve: $nodeVersion" -ForegroundColor Green
    } else {
        throw "Node.js non trouve"
    }
} catch {
    Write-Host 'Node.js n est pas installe ou non accessible' -ForegroundColor Red
    Write-Host 'Veuillez installer Node.js 18+ depuis https://nodejs.org' -ForegroundColor Yellow
    exit 1
}

# Installer les dependances Python si necessaire
if (-not (Test-Path "backend/__pycache__")) {
    Write-Host 'Installation des dependances Python...' -ForegroundColor Yellow
    python -m pip install --upgrade pip
    pip install --only-binary=:all: -r requirements.txt
    if ($LASTEXITCODE -ne 0) {
        Write-Host 'Erreur lors de l installation des dependances Python' -ForegroundColor Red
        exit 1
    }
}

# Installer les dependances Node.js si necessaire
if (-not (Test-Path "frontend/node_modules")) {
    Write-Host 'Installation des dependances Node.js...' -ForegroundColor Yellow
    Set-Location frontend
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host 'Erreur lors de l installation des dependances Node.js' -ForegroundColor Red
        exit 1
    }
    Set-Location ..
}

Write-Host '' 
Write-Host 'Demarrage des serveurs...' -ForegroundColor Cyan

# Demarrer le backend FastAPI en arriere-plan
Write-Host 'Demarrage du backend FastAPI sur http://localhost:8000...' -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python start.py" -WindowStyle Minimized

# Attendre un peu pour laisser le backend demarrer
Start-Sleep -Seconds 3

# Demarrer le frontend Angular
Write-Host 'Demarrage du frontend Angular sur http://localhost:4200...' -ForegroundColor Blue
Set-Location frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"

Write-Host '' 
Write-Host 'Application demarree avec succes !' -ForegroundColor Green
Write-Host '' 
Write-Host 'Frontend: http://localhost:4200' -ForegroundColor Cyan
Write-Host 'Backend API: http://localhost:8000' -ForegroundColor Cyan  
Write-Host 'Documentation API: http://localhost:8000/docs' -ForegroundColor Cyan
Write-Host '' 
Write-Host 'Pour arreter l application, fermez les deux fenetres PowerShell.' -ForegroundColor Yellow

# Garder le script ouvert
Read-Host 'Appuyez sur Entree pour fermer ce script'