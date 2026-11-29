@echo off
cd /d "%~dp0"
if not exist venv python -m venv venv
call venv\Scripts\activate
pip install -q -r requirements.txt
:again
python app.py
echo Zakhira stopped. Restarting in 3 seconds. Close this window to stop it.
timeout /t 3 >nul
goto again
