# Check current version
Write-Host "Current Node.js version: $(node -v)"

# Set path to include the correct Node.js version
$nodePath = "C:\Users\asdf\.config\herd\bin\nvm\v20.19.0"
$env:Path = "$nodePath;$env:Path"

# Verify Node.js version after path change
Write-Host "Node.js version after path update: $((& $nodePath\node.exe -v))"

# Run the dev command
Write-Host "Starting dev server with Node.js 20.19.0..."
& $nodePath\pnpm.cmd dev