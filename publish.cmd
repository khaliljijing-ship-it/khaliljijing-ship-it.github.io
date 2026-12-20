@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
set "GIT=C:\Users\JJijing\Coopanion\resources\app\mingit\cmd\git.exe"

"%GIT%" add -A
"%GIT%" diff --cached --quiet
if %errorlevel%==0 (
  echo 没有需要发布的改动。
  pause
  exit /b 0
)

"%GIT%" commit -m "update: %date% %time%"
if errorlevel 1 goto fail

echo.
echo 正在推送到 GitHub...
"%GIT%" push
if errorlevel 1 goto fail

echo.
echo 发布成功！大约 1 分钟后网站自动更新：
echo https://khaliljijing-ship-it.github.io
pause
exit /b 0

:fail
echo.
echo 发布失败，把上面的报错截图发给助手。
pause
exit /b 1
