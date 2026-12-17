@echo off
setlocal enabledelayedexpansion
title Push Update Portofolio ke GitHub (koitsuru)
cd /d "%~dp0"

echo ========================================================
echo   PUSH UPDATE PORTOFOLIO KE GITHUB (koitsuru)
echo ========================================================
echo.

:: Pisahkan kredensial repo ini dari akun GitHub lain di PC
git config credential.useHttpPath true

:: Pastikan sudah terhubung ke repository GitHub (origin)
git remote get-url origin >nul 2>&1
if errorlevel 1 (
  git remote add origin https://github.com/koitsuru/portfolio.git
)

echo [1/3] Menambahkan semua perubahan (karya, media, data.json)...
git add -A

git diff --cached --quiet
if not errorlevel 1 (
  echo.
  echo Tidak ada perubahan baru untuk di-push.
  pause
  exit /b 0
)

for /f "tokens=1-3 delims=/ " %%a in ("%date%") do set TGL=%%c-%%b-%%a
for /f "tokens=1-2 delims=:." %%a in ("%time%") do set JAM=%%a:%%b
set JAM=!JAM: =0!

echo [2/3] Menyimpan commit: Update karya !TGL! !JAM!
git commit -m "Update karya !TGL! !JAM!"
if errorlevel 1 (
  echo [ERROR] Gagal membuat commit.
  pause
  exit /b 1
)

echo [3/3] Mengirim ke GitHub (branch main)...
git push -u origin main
if errorlevel 1 (
  echo.
  echo [ERROR] Push gagal. Pastikan repo https://github.com/koitsuru/portfolio sudah dibuat
  echo dan login GitHub pakai akun koitsuru saat popup muncul.
  pause
  exit /b 1
)

echo.
echo ========================================================
echo   BERHASIL! GitHub Pages akan otomatis ter-update:
echo   https://koitsuru.github.io/portfolio/
echo ========================================================
echo.
pause
