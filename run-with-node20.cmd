@echo off
echo Starting app with Node.js 20.19.0...
SET PATH=C:\Users\asdf\.config\herd\bin\nvm\v20.19.0;%PATH%
cd /d %~dp0
call pnpm dev