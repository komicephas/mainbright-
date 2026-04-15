@echo off
title MAIN_BRIDGE
cd /d "%~dp0main-bridge-frontend"
start "" http://localhost:5173
call npm run dev
