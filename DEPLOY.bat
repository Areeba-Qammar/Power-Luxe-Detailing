@echo off
setlocal
cd /d "%~dp0"

echo ============================================
echo  PowerLuxe Detailing, deploy to Vercel
echo ============================================
echo.

echo [1/2] Clearing stale local build artifacts...
if exist node_modules (
  echo   - removing node_modules
  rmdir /s /q node_modules
)
if exist .next (
  echo   - removing .next
  rmdir /s /q .next
)
echo   done. Vercel builds in the cloud, local copies are not needed.
echo.

echo [2/2] Deploying production build to Vercel...
call npx vercel --prod --yes

echo.
echo Deploy finished. The production URL is printed above.
echo Tip: put that URL into SITE_URL in config\site.js and redeploy
echo so metadata, sitemap, and OpenGraph all point at the real domain.
echo.
pause
