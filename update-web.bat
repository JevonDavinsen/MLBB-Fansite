@echo off
rem ============================================================
rem  Update Web MLBB: cek foto baru, lalu upload ke Vercel.
rem  Cukup double-click file ini setiap habis menambah foto.
rem ============================================================
cd /d "%~dp0"
title Update Web MLBB

echo.
echo [1/2] Mengecek foto baru...
python cek-foto.py
if errorlevel 1 (
  echo.
  echo Gagal menjalankan cek-foto.py. Pastikan Python terpasang.
  pause
  exit /b 1
)

echo.
echo [2/2] Upload ke Vercel...
call vercel whoami >nul 2>&1
if errorlevel 1 (
  echo Kamu belum login Vercel di komputer ini. Browser akan terbuka untuk login.
  call vercel login
  if errorlevel 1 (
    echo Login Vercel gagal. Coba lagi nanti.
    pause
    exit /b 1
  )
)

call vercel deploy --prod --yes
if errorlevel 1 (
  echo.
  echo Upload gagal. Lihat pesan error di atas.
  pause
  exit /b 1
)

echo.
echo Selesai! Website sudah ter-update: https://web-mlbb-chi.vercel.app
echo Kalau foto belum muncul di HP, refresh halamannya.
pause
