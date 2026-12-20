@echo off
chcp 65001 >nul
setlocal

rem 用这台电脑上内置的 Node 跑 Astro，无需提前安装 Node
set "NODE_DIR=C:\Users\JJijing\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin"
set "NODE=%NODE_DIR%\node.exe"
set "PATH=%NODE_DIR%;%PATH%"

cd /d "%~dp0"

if not exist "node_modules\astro" (
  echo 正在安装依赖，请稍候...
  "%NODE%" "..\.tools\npm\bin\npm-cli.js" install --cache "..\.tools\npm-cache" --no-audit --no-fund
)

start "" "http://localhost:4321/"
"%NODE%" "node_modules\astro\astro.js" dev
endlocal
