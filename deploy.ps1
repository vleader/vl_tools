# Navigate to deployments directory
Set-Location -Path (Join-Path $PSScriptRoot "deployments")

# Install dependencies if node_modules doesn't exist
if (-Not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies..."
    npm install
}

# Run the CLI
node index.js

