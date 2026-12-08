import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
mkdirSync('dist', { recursive: true });
for (const name of ['index.html', 'style.css', 'app.js']) cpSync(name, `dist/${name}`);
mkdirSync('dist/assets', { recursive: true });
cpSync('assets/drinks.jpg', 'dist/assets/drinks.jpg');
writeFileSync('dist/.nojekyll', '');
console.log('Static Whale Tea site prepared in dist/.');
