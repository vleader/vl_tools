#!/usr/bin/env node

import inquirer from 'inquirer';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import { resolve } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load services configuration
const configPath = join(__dirname, 'services.json');
let config;

try {
  const configData = readFileSync(configPath, 'utf8');
  config = JSON.parse(configData);
} catch (error) {
  console.error('Error loading services.json:', error.message);
  process.exit(1);
}

async function main() {
  console.log('🚀 VL Deployment CLI\n');

  // Step 1: Select environment
  const { environment } = await inquirer.prompt([
    {
      type: 'list',
      name: 'environment',
      message: 'Select deployment environment:',
      choices: ['dev', 'prod']
    }
  ]);

  console.log(`\n📦 Environment: ${environment}\n`);

  // Step 2: Select service
  const { service } = await inquirer.prompt([
    {
      type: 'list',
      name: 'service',
      message: 'Select service to deploy:',
      choices: config.services.map(s => ({
        name: `${s.name} (${s.path})`,
        value: s
      }))
    }
  ]);

  console.log(`\n🔧 Selected: ${service.name}`);
  console.log(`📂 Path: ${service.path}\n`);

  // Step 3: Confirm deployment
  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: `Deploy ${service.name} to ${environment}?`,
      default: false
    }
  ]);

  if (!confirm) {
    console.log('\n❌ Deployment cancelled.');
    process.exit(0);
  }

  // Step 4: Run deployment
  const servicePath = resolve(__dirname, service.path);
  const deployCommand = `deploy-from-cli-${environment}`;

  console.log(`\n🚀 Running: npm run ${deployCommand}`);
  console.log(`📍 In directory: ${servicePath}\n`);
  console.log('─'.repeat(60));

  // Execute npm run command using exec with explicit PowerShell
  const command = `cd "${servicePath}" && npm run ${deployCommand}`;
  const shell = process.platform === 'win32' ? process.env.COMSPEC || 'pwsh.exe' : '/bin/sh';
  
  const npmProcess = exec(command, {
    shell: shell,
    maxBuffer: 1024 * 1024 * 10, // 10MB buffer
    env: process.env
  });

  // Pipe output to console
  npmProcess.stdout.pipe(process.stdout);
  npmProcess.stderr.pipe(process.stderr);

  npmProcess.on('error', (error) => {
    console.error(`\n❌ Error executing deployment: ${error.message}`);
    process.exit(1);
  });

  npmProcess.on('close', (code) => {
    console.log('─'.repeat(60));
    if (code === 0) {
      console.log('\n✅ Deployment completed successfully!');
    } else {
      console.log(`\n❌ Deployment failed with code ${code}`);
      process.exit(code);
    }
  });
}

main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});

