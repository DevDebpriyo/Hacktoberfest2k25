// gitignore-check.js
const fs = require('fs');

const requiredFiles = ['.env', 'node_modules/'];
const gitignoreContent = fs.readFileSync('.gitignore', 'utf-8');

requiredFiles.forEach(file => {
  if (!gitignoreContent.includes(file)) {
    console.warn(`Warning: ${file} is missing from .gitignore`);
  }
});
