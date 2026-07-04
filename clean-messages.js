const { execSync } = require('child_process');
const fs = require('fs');
const msgFile = process.argv[2];
const content = fs.readFileSync(msgFile, 'utf-8');
const cleaned = content.split('\n').filter(line => !line.includes('Co-Authored-By: Claude Fable 5')).join('\n');
fs.writeFileSync(msgFile, cleaned);
