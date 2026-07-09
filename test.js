import fs from 'fs';
const data = fs.readFileSync('src/store.ts', 'utf8');
console.log(data);
