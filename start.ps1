$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "[LOI] Chua cai dat Node.js. Vui long tai Node.js LTS tai https://nodejs.org" -ForegroundColor Red
  exit 1
}

if (-not (Test-Path (Join-Path $PSScriptRoot "node_modules"))) {
  Write-Host "Dang cai dat thu vien lan dau..." -ForegroundColor Cyan
  npm install
}

Write-Host "Dang khoi dong ML Zero-to-Hero tai http://localhost:5173 ..." -ForegroundColor Green
Start-Process "http://localhost:5173"
npm run dev
