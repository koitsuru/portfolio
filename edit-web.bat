@echo off
title Editor Web Portofolio (Lokal)
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js belum terpasang di laptop ini.
  echo Download dan install dulu di: https://nodejs.org/
  pause
  exit /b 1
)

echo ========================================================
echo   MEMBUKA EDITOR WEB PORTOFOLIO LOKAL
echo ========================================================
echo.
echo   1. Browser akan terbuka di http://127.0.0.1:4173/?admin=1
echo   2. Masukkan PIN pemilik (default: 2424)
echo   3. Semua upload video, foto, kategori, dan Spotify
echo      otomatis tersimpan ke folder media/ dan data.json!
echo   4. Selesai edit? Tutup jendela ini lalu double-click
echo      push-github.bat untuk update web live!
echo.

start "" "http://127.0.0.1:4173/?admin=1"
node local-editor.js
pause
