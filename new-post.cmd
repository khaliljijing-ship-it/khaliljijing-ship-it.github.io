@echo off
chcp 65001 >nul
setlocal
set "NODE_DIR=C:\Users\JJijing\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin"
cd /d "%~dp0"
"%NODE_DIR%\node.exe" "scripts\new-post.mjs"
echo.
pause
endlocal
