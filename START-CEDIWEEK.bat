@echo off
cd /d "%~dp0"
where python >nul 2>&1
if errorlevel 1 (
  echo Python is not on PATH. Install Python or use a static web server.
  pause
  exit /b 1
)
echo CediWeek: open http://localhost:8000 in your browser.
python -m http.server 8000 --bind 127.0.0.1
pause
