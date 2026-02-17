#!/bin/bash

# Navigate to deployments directory
cd "$(dirname "$0")/deployments"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

# Run the CLI
node index.js

