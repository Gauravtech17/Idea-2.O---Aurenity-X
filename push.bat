@echo off
echo ===================================================
echo Union Bank Portal GitHub Upload Helper
echo ===================================================
echo.

:: Check if git is installed locally on user machine
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in your system PATH.
    echo Please install Git from https://git-scm.com and run this script again.
    echo.
    pause
    exit /b
)

echo [1/4] Initializing Git repository...
git init

echo [2/4] Staging and committing files...
git add .
git commit -m "Initial commit: Union Bank of India Management System (Vite+TS+Tailwind)"

echo [3/4] Setting main branch and remote origin...
git branch -M main
git remote remove origin >nul 2>nul
git remote add origin https://github.com/Gauravtech17/Idea-2.O---Aurenity-X.git

echo [4/4] Pushing code to GitHub...
echo Note: If prompted, please authenticate in the browser window or enter your Personal Access Token (PAT).
echo.
git push -u origin main --force

echo.
echo ===================================================
echo Push completed!
echo ===================================================
pause
