@echo off
setlocal
title ML Zero-to-Hero - HCMUT Learning Studio
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] Chua cai dat Node.js. Vui long tai Node.js LTS tai https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Dang cai dat thu vien lan dau...
  call npm install
  if errorlevel 1 (
    echo [LOI] Cai dat thu vien that bai.
    pause
    exit /b 1
  )
)

echo Dang khoi dong may chu hoc tap tai http://localhost:5173 ...
start "" "http://localhost:5173"
call npm run dev
pause
