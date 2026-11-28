@echo off
setlocal
where adb >nul 2>nul
if errorlevel 1 (
  echo Installer Android SDK Platform-Tools et ajouter son dossier au PATH.
  echo Install Android SDK Platform-Tools and add its folder to PATH.
  pause
  exit /b 1
)
adb reverse tcp:8765 tcp:8765
if errorlevel 1 (
  echo Verifier la connexion USB et autoriser le debogage dans le casque.
  echo Check the USB connection and allow debugging in the headset.
) else (
  echo Ouvrir http://localhost:8765 dans Meta Quest Browser, puis Mode VR.
  echo Open http://localhost:8765 in Meta Quest Browser and select VR mode.
)
pause
