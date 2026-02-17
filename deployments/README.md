# VL Deployment CLI

A CLI tool for deploying services to different environments.

## Installation

```bash
cd deployments
npm install
```

## Configuration

Edit `services.json` to configure your services:

```json
{
  "services": [
    {
      "name": "Service Display Name",
      "path": "../relative/path/to/service"
    }
  ]
}
```

## Usage

Run the CLI:

```bash
npm start
```

Or if installed globally/linked:

```bash
vl-deploy
```

The CLI will:
1. Prompt you to select an environment (dev or prod)
2. Show a list of available services
3. Ask for confirmation
4. Navigate to the service directory
5. Run `npm run deploy-from-cli-dev` or `npm run deploy-from-cli-prod`

## Service Requirements

Each service must have the following npm scripts defined in its `package.json`:

```json
{
  "scripts": {
    "deploy-from-cli-dev": "your-dev-deployment-command",
    "deploy-from-cli-prod": "your-prod-deployment-command"
  }
}
```

## Example

```bash
$ npm start

🚀 VL Deployment CLI

? Select deployment environment: dev
📦 Environment: dev

? Select service to deploy: Example Service 1 (../example-service-1)

🔧 Selected: Example Service 1
📂 Path: ../example-service-1

? Deploy Example Service 1 to dev? Yes

🚀 Running: npm run deploy-from-cli-dev
📍 In directory: F:\vleader\_vl_tools\example-service-1

────────────────────────────────────────────────────────────
[deployment output]
────────────────────────────────────────────────────────────

✅ Deployment completed successfully!
```

