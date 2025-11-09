# EMLL App Launcher
# This script ensures the app runs with Node.js 20.19.0

# Check current version
Write-Host "Current Node.js version: $(node -v)"
Write-Host "Switching to Node.js 20.19.0..."

# Set path to include the correct Node.js version
$nodePath = "C:\Users\asdf\.config\herd\bin\nvm\v20.19.0"
$env:Path = "$nodePath;$env:Path"

# Verify Node.js version after path change
$newVersion = & "$nodePath\node.exe" -v
Write-Host "Node.js version after path update: $newVersion"

# Run the dev command
Write-Host "Starting dev server with Node.js 20.19.0..."
Write-Host "The app will be available at http://localhost:5174/"
$env:NODE_VERSION = "20.19.0"
& "$(Join-Path (Get-Location) "node_modules\.bin\vite.cmd")"