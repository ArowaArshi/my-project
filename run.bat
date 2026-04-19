@echo off
echo Starting ResQBD Backend...
start "ResQBD Backend" cmd /k "cd /d "%~dp0backend\backend" && npm start"

echo Starting ResQBD Frontend...
start "ResQBD Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo Both servers are starting. Please make sure MongoDB is running!
