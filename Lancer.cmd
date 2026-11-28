@echo off
setlocal
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Installer Python 3.11 ou plus recent avec l'option Add python.exe to PATH.
  echo Install Python 3.11 or later and select Add python.exe to PATH.
  pause
  exit /b 1
)
python -c "import astropy,numpy,PIL" >nul 2>nul
if errorlevel 1 (
  python -m pip install -r requirements.txt
  if errorlevel 1 goto error
)
python atlas.py %*
if not errorlevel 1 exit /b 0
:error
pause
exit /b 1
