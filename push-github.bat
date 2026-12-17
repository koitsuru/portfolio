@echo off
setlocal enabledelayedexpansion
title Push Update Portofolio ke GitHub (koitsuru)
cd /d "%~dp0"

echo ========================================================
echo   PUSH UPDATE PORTOFOLIO KE GITHUB (koitsuru)
echo ========================================================
echo.

:: Cek apakah Git sudah terpasang di laptop ini
where git >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Git belum terpasang di laptop ini.
  echo Download dan install dulu di: https://git-scm.com/download/win
  pause
  exit /b 1
)

:: Auto-setup .git jika folder ini hasil Download ZIP (belum ada folder .git)
if not exist ".git" (
  echo [Setup Awal] Folder .git belum ada, menghubungkan otomatis ke GitHub...
  git init -b main
  git remote add origin https://github.com/koitsuru/portfolio.git
  git config credential.useHttpPath true
  git fetch origin main >nul 2>&1
  if not errorlevel 1 (
    git reset --soft origin/main >nul 2>&1
  )
)

:: Pastikan identitas commit & kredensial aman di laptop baru
git config credential.useHttpPath true
git config user.name >nul 2>&1
if errorlevel 1 git config user.name "koitsuru"
git config user.email >nul 2>&1
if errorlevel 1 git config user.email "koitsuru@users.noreply.github.com"

:: Pastikan remote origin mengarah ke koitsuru/portfolio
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

echo [3/3] Sinkronisasi dan mengirim ke GitHub (branch main)...
git pull --rebase --autostash origin main >nul 2>&1
git push -u origin main
if errorlevel 1 (
  echo.
  echo [ERROR] Push gagal. Pastikan koneksi internet aktif dan login GitHub
  echo pakai akun koitsuru saat popup login muncul.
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
