# Package SpecHello App for Deployment
# Creates a ZIP file with everything needed

Write-Host "SpecHello Circuit Learning App - Deployment Packager" -ForegroundColor Cyan
Write-Host "====================================================`n" -ForegroundColor Cyan

# Check if dist folder exists
if (-Not (Test-Path "dist")) {
    Write-Host "[!] 'dist' folder not found. Building the app first..." -ForegroundColor Yellow
    npm run build
    if ($LASTEXITCODE -ne 0) {
        Write-Host "[X] Build failed. Please fix errors and try again." -ForegroundColor Red
        exit 1
    }
}

# Create timestamp for unique filename
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$zipName = "SpecHello_Deploy_$timestamp.zip"

Write-Host "[*] Creating deployment package: $zipName`n" -ForegroundColor Green

# Option 1: Just the built files (simplest)
Write-Host "Creating SIMPLE package (dist folder only)..." -ForegroundColor Yellow
$simpleZipName = "SpecHello_BuiltOnly_$timestamp.zip"
Compress-Archive -Path "dist\*" -DestinationPath $simpleZipName -Force

Write-Host "[+] Simple package created: $simpleZipName" -ForegroundColor Green
Write-Host "   Size: $([math]::Round((Get-Item $simpleZipName).Length / 1KB, 2)) KB`n" -ForegroundColor Gray

# Option 2: Full source package (for rebuilding)
Write-Host "Creating FULL package (source + docs)..." -ForegroundColor Yellow

# Files and folders to include
$itemsToPackage = @(
    "dist",
    "src",
    "public",
    "tests",
    "package.json",
    "package-lock.json",
    "index.html",
    "README.md",
    "DEPLOYMENT.md",
    "PUNCHLIST.md",
    "PROGRESS.md",
    "FINAL_SUMMARY.md",
    "SESSION_SUMMARY.md",
    "speckit.constitution",
    "speckit.plan",
    "speckit.specify"
)

# Filter to only existing items
$existingItems = $itemsToPackage | Where-Object { Test-Path $_ }

Compress-Archive -Path $existingItems -DestinationPath $zipName -Force

Write-Host "[+] Full package created: $zipName" -ForegroundColor Green
Write-Host "   Size: $([math]::Round((Get-Item $zipName).Length / 1KB, 2)) KB`n" -ForegroundColor Gray

# Summary
Write-Host "`n==== Package Summary ====" -ForegroundColor Cyan
Write-Host "[+] $simpleZipName" -ForegroundColor White
Write-Host "   -> Use this to deploy on any web server" -ForegroundColor Gray
Write-Host "   -> Just extract and serve the contents" -ForegroundColor Gray
Write-Host "`n[+] $zipName" -ForegroundColor White
Write-Host "   -> Use this if you need to rebuild from source" -ForegroundColor Gray
Write-Host "   -> Extract, run 'npm install', then 'npm run build'" -ForegroundColor Gray

Write-Host "`n==== Next Steps ====" -ForegroundColor Cyan
Write-Host "1. Copy the ZIP file to your target computer" -ForegroundColor White
Write-Host "2. Extract the contents" -ForegroundColor White
Write-Host "3. See DEPLOYMENT.md for hosting instructions`n" -ForegroundColor White

Write-Host "[SUCCESS] Packaging complete!" -ForegroundColor Green

