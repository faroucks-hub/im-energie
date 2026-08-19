@echo off
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "IM Energie local server" /min py -m http.server 8080
) else (
  where python >nul 2>nul
  if not %errorlevel%==0 (
    echo Python est requis pour lancer le test local HTTP.
    pause
    exit /b 1
  )
  start "IM Energie local server" /min python -m http.server 8080
)
timeout /t 2 /nobreak >nul
start "" "http://localhost:8080/expertise.html"

