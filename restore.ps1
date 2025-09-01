# Personal Website Restore Script
# Run this script to restore your website to the working state

Write-Host "🔄 Restoring Personal Website to Working State..." -ForegroundColor Green

# Clean installation
Write-Host "📦 Cleaning node_modules and package-lock.json..." -ForegroundColor Yellow
if (Test-Path "node_modules") { Remove-Item -Recurse -Force "node_modules" }
if (Test-Path "package-lock.json") { Remove-Item -Force "package-lock.json" }

# Install dependencies
Write-Host "⬇️ Installing dependencies..." -ForegroundColor Yellow
npm install

# Verify key files exist
$keyFiles = @(
    "src/components/Hero.jsx",
    "src/components/Navbar.jsx", 
    "src/App.jsx",
    "index.html",
    "postcss.config.cjs",
    "tailwind.config.js"
)

Write-Host "✅ Verifying key files..." -ForegroundColor Yellow
foreach ($file in $keyFiles) {
    if (Test-Path $file) {
        Write-Host "  ✓ $file exists" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file missing!" -ForegroundColor Red
    }
}

Write-Host "🚀 Starting development server..." -ForegroundColor Green
Write-Host "Your website will be available at http://localhost:5173/ (or next available port)" -ForegroundColor Cyan

# Start the development server
npm run dev
