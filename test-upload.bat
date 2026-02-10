@echo off
echo ========================================
echo    Test Upload Foto Langsung
echo ========================================
echo.

REM Cek apakah Python terinstall
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Python tidak terinstall atau tidak ada di PATH
    echo Silakan install Python terlebih dahulu
    pause
    exit /b 1
)

REM Cek apakah requests library terinstall
python -c "import requests" >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Library 'requests' tidak terinstall
    echo Menginstall library requests...
    pip install requests
    if %errorlevel% neq 0 (
        echo ERROR: Gagal menginstall library requests
        pause
        exit /b 1
    )
)

echo Python dan library requests sudah siap!
echo.
echo Menjalankan test upload...
echo.

REM Jalankan test upload
python test-upload.py

echo.
echo Test selesai!
echo.
echo Untuk melihat hasil:
echo 1. Buka website di browser
echo 2. Refresh halaman
echo 3. Lihat foto yang sudah terupload
echo.
pause
