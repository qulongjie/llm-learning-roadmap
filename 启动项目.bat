@echo off
setlocal enabledelayedexpansion
chcp 65001 >nul
title 🤖 研一下大模型学习路线 - 控制台

:: 颜色定义 (如果需要)
:: 检查是否已经安装依赖
echo.
echo  [1/2] 正在检查环境...
if not exist "node_modules" (
    echo.
    echo  [93m检测到首次运行，正在自动安装依赖...[0m
    call npm install
    if !errorlevel! neq 0 (
        echo.
        echo  [91m依赖安装失败！请检查网络连接或手动运行 npm install[0m
        pause
        exit /b %errorlevel%
    )
)

echo.
echo  [2/2] 🚀 启动开发服务器...
echo.
echo  [96m================================================[0m
echo  [96m      研一下大模型学习路线 - GitHub版           [0m
echo  [96m================================================[0m
echo.
echo  [92m服务即将就绪...[0m
echo  [90m按 Ctrl+C 可停止服务[0m
echo.

:: 使用我们在 package.json 中优化的 dev:open
call npm run dev:open

pause

